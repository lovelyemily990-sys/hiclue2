import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { supabase, apiCall, getAuthHeaders } from '../utils/supabase-client';
import { encryption } from '../utils/encryption';
import { security } from '../utils/security';

interface User {
  id: string;
  userId: string;
  email: string;
  profile: {
    fullname: string;
    avatar: string;
    bio: string;
    age: number;
    location: string;
    interests: string[];
    photos: string[];
    emailVerified?: boolean;
    twoFactorEnabled?: boolean;
    biometricEnabled?: boolean;
  };
  publicKey?: string;
  emailVerified: boolean;
  twoFactorEnabled: boolean;
  biometricEnabled: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; requires2FA?: boolean; error?: string }>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  verify2FA: (code: string) => boolean;
  enable2FA: () => string;
  disable2FA: () => void;
  enableBiometric: () => void;
  disableBiometric: () => void;
  verifyEmail: (code: string) => boolean;
  resendVerificationEmail: () => string;
  // Version 5 methods
  socialLogin: (provider: 'google' | 'facebook' | 'apple') => Promise<{ success: boolean; error?: string }>;
  addTrustedDevice: (name: string) => Promise<void>;
  removeTrustedDevice: (deviceId: string) => Promise<void>;
  // Version 7 methods
  addPasskey: (name: string) => Promise<{ success: boolean; error?: string }>;
  removePasskey: (passkeyId: string) => Promise<void>;
  addSecurityKey: (name: string, type: 'yubikey' | 'fido2' | 'other') => Promise<{ success: boolean; error?: string }>;
  removeSecurityKey: (keyId: string) => Promise<void>;
  exportData: () => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Store for pending 2FA verification
let pending2FACode: string | null = null;
let pendingLoginEmail: string | null = null;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (session?.access_token) {
          localStorage.setItem('connectheart_access_token', session.access_token);

          // Get user profile from backend
          const response = await apiCall('/auth/session');

          if (response.success && response.user) {
            const userData: User = {
              id: response.user.id,
              userId: response.user.id,
              email: response.user.email,
              profile: response.user.profile || {
                fullname: 'User',
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${response.user.email}`,
                bio: '',
                age: 0,
                location: '',
                interests: [],
                photos: [],
              },
              publicKey: encryption.getPublicKey(),
              emailVerified: response.user.profile?.emailVerified ?? true,
              twoFactorEnabled: response.user.profile?.twoFactorEnabled ?? false,
              biometricEnabled: response.user.profile?.biometricEnabled ?? false,
            };
            setUser(userData);
            console.log('🔐 Session restored with E2E encryption enabled');
          }
        }
      } catch (error) {
        console.error('Session check error:', error);
        localStorage.removeItem('connectheart_access_token');
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('🔐 Auth state changed:', event);

      if (event === 'SIGNED_IN' && session?.access_token) {
        localStorage.setItem('connectheart_access_token', session.access_token);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        localStorage.removeItem('connectheart_access_token');
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; requires2FA?: boolean; error?: string }> => {
    try {
      const response = await apiCall('/auth/signin', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      if (response.success && response.session) {
        localStorage.setItem('connectheart_access_token', response.session.access_token);

        const userData: User = {
          id: response.user.id,
          userId: response.user.id,
          email: response.user.email,
          profile: response.user.profile || {
            fullname: 'User',
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${response.user.email}`,
            bio: '',
            age: 0,
            location: '',
            interests: [],
            photos: [],
          },
          publicKey: encryption.getPublicKey(),
          emailVerified: response.user.profile?.emailVerified ?? true,
          twoFactorEnabled: response.user.profile?.twoFactorEnabled ?? false,
          biometricEnabled: response.user.profile?.biometricEnabled ?? false,
        };

        setUser(userData);
        console.log('🔐 User authenticated with E2E encryption enabled');
        return { success: true };
      }

      return { success: false, error: response.error || 'Login failed' };
    } catch (error: any) {
      console.error('Login error:', error);
      return { success: false, error: error.message || 'Login failed' };
    }
  };

  const verify2FA = (code: string): boolean => {
    // 2FA verification - currently using local verification
    // TODO: Implement backend 2FA verification
    if (security.verify2FACode(code, pending2FACode || '')) {
      pending2FACode = null;
      pendingLoginEmail = null;
      return true;
    }
    return false;
  };

  const enable2FA = (): string => {
    if (user) {
      const code = security.generate2FACode();
      localStorage.setItem(`2fa_enabled_${user.email}`, 'true');
      setUser({ ...user, twoFactorEnabled: true });
      console.log('🔐 2FA Enabled. Backup code:', code);
      return code;
    }
    return '';
  };

  const disable2FA = (): void => {
    if (user) {
      localStorage.removeItem(`2fa_enabled_${user.email}`);
      setUser({ ...user, twoFactorEnabled: false });
      console.log('🔓 2FA Disabled');
    }
  };

  const enableBiometric = (): void => {
    if (user) {
      security.enableBiometric(user.email);
      setUser({ ...user, biometricEnabled: true });
      console.log('👆 Biometric authentication enabled');
    }
  };

  const disableBiometric = (): void => {
    if (user) {
      localStorage.removeItem(`biometric_enabled_${user.email}`);
      setUser({ ...user, biometricEnabled: false });
      console.log('👆 Biometric authentication disabled');
    }
  };

  const verifyEmail = (code: string): boolean => {
    if (user) {
      const savedCode = localStorage.getItem(`verification_code_${user.email}`);
      if (savedCode === code) {
        security.markEmailVerified(user.email);
        setUser({ ...user, emailVerified: true });
        localStorage.removeItem(`verification_code_${user.email}`);
        return true;
      }
    }
    return false;
  };

  const resendVerificationEmail = (): string => {
    if (user) {
      const code = security.generateVerificationCode();
      localStorage.setItem(`verification_code_${user.email}`, code);
      console.log('📧 Verification code:', code);
      return code;
    }
    return '';
  };

  // ===== VERSION 5: Social Login & Trusted Devices =====

  const socialLogin = async (provider: 'google' | 'facebook' | 'apple'): Promise<{ success: boolean; error?: string }> => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: provider as 'google' | 'facebook' | 'apple',
        options: {
          redirectTo: `${window.location.origin}/discover`,
        },
      });

      if (error) {
        console.error(`${provider} OAuth error:`, error);
        return {
          success: false,
          error: `${provider} login failed. Please ensure ${provider} OAuth is configured in Supabase Dashboard: https://supabase.com/docs/guides/auth/social-login/auth-${provider}`,
        };
      }

      // OAuth will redirect, so this is successful initiation
      console.log(`🔐 Redirecting to ${provider} login...`);
      return { success: true };
    } catch (error: any) {
      console.error('Social login error:', error);
      return { success: false, error: error.message || 'Social login failed' };
    }
  };

  const addTrustedDevice = async (name: string): Promise<void> => {
    try {
      const { device, browser } = security.getDeviceInfo();
      const fingerprint = security.generateDeviceFingerprint();

      await apiCall('/security/trusted-devices', {
        method: 'POST',
        body: JSON.stringify({
          name,
          deviceType: device,
          browser,
          fingerprint,
        }),
      });

      console.log('✅ Trusted device added:', name);
    } catch (error) {
      console.error('Add trusted device error:', error);
      throw error;
    }
  };

  const removeTrustedDevice = async (deviceId: string): Promise<void> => {
    try {
      await apiCall(`/security/trusted-devices/${deviceId}`, {
        method: 'DELETE',
      });

      console.log('🗑️ Trusted device removed');
    } catch (error) {
      console.error('Remove trusted device error:', error);
      throw error;
    }
  };

  // ===== VERSION 7: Passkeys & Advanced Security =====

  const addPasskey = async (name: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // In a real implementation, this would use WebAuthn API
      // For now, we'll simulate the credential creation
      const credential = btoa(JSON.stringify({
        id: crypto.randomUUID(),
        publicKey: 'simulated-public-key',
        algorithm: 'ES256',
      }));

      const response = await apiCall('/security/passkeys', {
        method: 'POST',
        body: JSON.stringify({ name, credential }),
      });

      if (response.success) {
        console.log('🔑 Passkey added:', name);
        return { success: true };
      }

      return { success: false, error: response.error };
    } catch (error: any) {
      console.error('Add passkey error:', error);
      return { success: false, error: error.message || 'Failed to add passkey' };
    }
  };

  const removePasskey = async (passkeyId: string): Promise<void> => {
    try {
      await apiCall(`/security/passkeys/${passkeyId}`, {
        method: 'DELETE',
      });

      console.log('🗑️ Passkey removed');
    } catch (error) {
      console.error('Remove passkey error:', error);
      throw error;
    }
  };

  const addSecurityKey = async (name: string, type: 'yubikey' | 'fido2' | 'other'): Promise<{ success: boolean; error?: string }> => {
    try {
      // In a real implementation, this would use WebAuthn API with CTAP2
      const credential = btoa(JSON.stringify({
        id: crypto.randomUUID(),
        publicKey: 'simulated-hardware-key',
        algorithm: 'ES256',
        type,
      }));

      const response = await apiCall('/security/security-keys', {
        method: 'POST',
        body: JSON.stringify({ name, type, credential }),
      });

      if (response.success) {
        console.log('🔐 Security key added:', name);
        return { success: true };
      }

      return { success: false, error: response.error };
    } catch (error: any) {
      console.error('Add security key error:', error);
      return { success: false, error: error.message || 'Failed to add security key' };
    }
  };

  const removeSecurityKey = async (keyId: string): Promise<void> => {
    try {
      await apiCall(`/security/security-keys/${keyId}`, {
        method: 'DELETE',
      });

      console.log('🗑️ Security key removed');
    } catch (error) {
      console.error('Remove security key error:', error);
      throw error;
    }
  };

  const exportData = async (): Promise<void> => {
    try {
      const response = await apiCall('/security/export');

      const dataStr = JSON.stringify(response, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `connectheart-data-${new Date().toISOString()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      console.log('📦 User data exported (GDPR compliant)');
    } catch (error) {
      console.error('Export data error:', error);
      throw error;
    }
  };

  const deleteAccount = async (): Promise<void> => {
    try {
      await apiCall('/security/account', {
        method: 'DELETE',
      });

      await supabase.auth.signOut();
      setUser(null);
      localStorage.removeItem('connectheart_access_token');

      console.log('🗑️ Account permanently deleted');
    } catch (error) {
      console.error('Delete account error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await apiCall('/auth/signout', {
        method: 'POST',
      });

      await supabase.auth.signOut();
      setUser(null);
      localStorage.removeItem('connectheart_access_token');
      console.log('🔒 User logged out');
    } catch (error) {
      console.error('Logout error:', error);
      // Still log out locally even if backend fails
      setUser(null);
      localStorage.removeItem('connectheart_access_token');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        verify2FA,
        enable2FA,
        disable2FA,
        enableBiometric,
        disableBiometric,
        verifyEmail,
        resendVerificationEmail,
        socialLogin,
        addTrustedDevice,
        removeTrustedDevice,
        addPasskey,
        removePasskey,
        addSecurityKey,
        removeSecurityKey,
        exportData,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}