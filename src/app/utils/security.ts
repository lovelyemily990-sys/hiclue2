// Security utilities for authentication v4

export interface LoginAttempt {
  timestamp: number;
  success: boolean;
  ipAddress: string;
  device: string;
  location: string;
}

export interface Session {
  id: string;
  device: string;
  browser: string;
  location: string;
  ipAddress: string;
  lastActive: number;
  isCurrent: boolean;
}

// Version 5 interfaces
export interface TrustedDevice {
  id: string;
  name: string;
  deviceType: string;
  browser: string;
  addedDate: number;
  lastUsed: number;
  fingerprint: string;
}

export interface LoginNotification {
  id: string;
  type: 'new_login' | 'suspicious_login' | 'password_change' | 'security_alert';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
  severity: 'info' | 'warning' | 'critical';
}

export interface RecoveryOption {
  type: 'email' | 'phone' | 'security_question';
  value: string;
  verified: boolean;
}

// Version 6 interfaces
export interface ActivityLog {
  id: string;
  action: string;
  details: string;
  timestamp: number;
  ipAddress: string;
  location: string;
  suspicious: boolean;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'private' | 'matches_only';
  showOnlineStatus: boolean;
  showLastSeen: boolean;
  allowMessages: 'everyone' | 'matches_only' | 'no_one';
  showLocation: boolean;
  showAge: boolean;
}

export interface SuspiciousActivity {
  id: string;
  type: string;
  description: string;
  timestamp: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  resolved: boolean;
}

// Version 7 interfaces
export interface Passkey {
  id: string;
  name: string;
  createdAt: number;
  lastUsed: number;
  credentialId: string;
}

export interface SecurityKey {
  id: string;
  name: string;
  type: 'yubikey' | 'fido2' | 'other';
  addedDate: number;
  lastUsed: number;
}

export interface BackupCode {
  code: string;
  used: boolean;
  usedAt?: number;
}

export interface AuditLog {
  id: string;
  action: string;
  details: string;
  timestamp: number;
  userAgent: string;
  ipAddress: string;
}

export const security = {
  // Password strength calculation
  calculatePasswordStrength: (password: string): {
    score: number;
    label: string;
    color: string;
    requirements: {
      length: boolean;
      uppercase: boolean;
      lowercase: boolean;
      number: boolean;
      special: boolean;
    };
  } => {
    const requirements = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[^A-Za-z0-9]/.test(password),
    };

    const metCount = Object.values(requirements).filter(Boolean).length;
    let score = 0;
    let label = 'Weak';
    let color = 'red';

    if (metCount >= 5) {
      score = 100;
      label = 'Very Strong';
      color = 'green';
    } else if (metCount >= 4) {
      score = 80;
      label = 'Strong';
      color = 'blue';
    } else if (metCount >= 3) {
      score = 60;
      label = 'Medium';
      color = 'yellow';
    } else if (metCount >= 2) {
      score = 40;
      label = 'Weak';
      color = 'orange';
    } else {
      score = 20;
      label = 'Very Weak';
      color = 'red';
    }

    return { score, label, color, requirements };
  },

  // Generate 2FA code
  generate2FACode: (): string => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  },

  // Verify 2FA code (mock)
  verify2FACode: (code: string, expectedCode: string): boolean => {
    return code === expectedCode;
  },

  // Rate limiting for login attempts
  checkRateLimit: (email: string): { allowed: boolean; remainingAttempts: number; lockoutTime?: number } => {
    const key = `login_attempts_${email}`;
    const attemptsData = localStorage.getItem(key);

    if (!attemptsData) {
      return { allowed: true, remainingAttempts: 5 };
    }

    const { attempts, lastAttempt, lockedUntil } = JSON.parse(attemptsData);
    const now = Date.now();

    // Check if account is locked
    if (lockedUntil && now < lockedUntil) {
      return {
        allowed: false,
        remainingAttempts: 0,
        lockoutTime: lockedUntil - now
      };
    }

    // Reset if last attempt was more than 15 minutes ago
    if (now - lastAttempt > 15 * 60 * 1000) {
      localStorage.removeItem(key);
      return { allowed: true, remainingAttempts: 5 };
    }

    const remaining = Math.max(0, 5 - attempts);
    return {
      allowed: remaining > 0,
      remainingAttempts: remaining
    };
  },

  // Record login attempt
  recordLoginAttempt: (email: string, success: boolean): void => {
    const key = `login_attempts_${email}`;
    const attemptsData = localStorage.getItem(key);
    const now = Date.now();

    if (success) {
      // Clear attempts on successful login
      localStorage.removeItem(key);
      return;
    }

    let attempts = 1;
    if (attemptsData) {
      const data = JSON.parse(attemptsData);
      attempts = data.attempts + 1;
    }

    const lockoutTime = attempts >= 5 ? now + 15 * 60 * 1000 : undefined;

    localStorage.setItem(key, JSON.stringify({
      attempts,
      lastAttempt: now,
      lockedUntil: lockoutTime
    }));
  },

  // Get login history
  getLoginHistory: (): LoginAttempt[] => {
    const history = localStorage.getItem('login_history');
    return history ? JSON.parse(history) : [];
  },

  // Add login history entry
  addLoginHistory: (attempt: Omit<LoginAttempt, 'timestamp'>): void => {
    const history = security.getLoginHistory();
    history.unshift({
      ...attempt,
      timestamp: Date.now(),
    });
    // Keep only last 20 entries
    localStorage.setItem('login_history', JSON.stringify(history.slice(0, 20)));
  },

  // Get active sessions
  getActiveSessions: (): Session[] => {
    const sessions = localStorage.getItem('active_sessions');
    return sessions ? JSON.parse(sessions) : [];
  },

  // Add new session
  addSession: (session: Omit<Session, 'id' | 'lastActive'>): void => {
    const sessions = security.getActiveSessions();
    const newSession: Session = {
      ...session,
      id: Math.random().toString(36).substring(7),
      lastActive: Date.now(),
    };
    sessions.unshift(newSession);
    localStorage.setItem('active_sessions', JSON.stringify(sessions));
    localStorage.setItem('current_session_id', newSession.id);
  },

  // Remove session
  removeSession: (sessionId: string): void => {
    const sessions = security.getActiveSessions();
    const filtered = sessions.filter(s => s.id !== sessionId);
    localStorage.setItem('active_sessions', JSON.stringify(filtered));
  },

  // Get device info
  getDeviceInfo: (): { device: string; browser: string } => {
    const ua = navigator.userAgent;
    let device = 'Desktop';
    let browser = 'Unknown';

    if (/mobile/i.test(ua)) device = 'Mobile';
    else if (/tablet/i.test(ua)) device = 'Tablet';

    if (ua.includes('Chrome')) browser = 'Chrome';
    else if (ua.includes('Firefox')) browser = 'Firefox';
    else if (ua.includes('Safari')) browser = 'Safari';
    else if (ua.includes('Edge')) browser = 'Edge';

    return { device, browser };
  },

  // Mock IP and location (in production, get from API)
  getMockLocation: (): { ipAddress: string; location: string } => {
    return {
      ipAddress: '192.168.' + Math.floor(Math.random() * 255) + '.' + Math.floor(Math.random() * 255),
      location: 'New York, USA',
    };
  },

  // Email verification code
  generateVerificationCode: (): string => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  },

  // Check if email is verified
  isEmailVerified: (email: string): boolean => {
    const verified = localStorage.getItem(`email_verified_${email}`);
    return verified === 'true';
  },

  // Mark email as verified
  markEmailVerified: (email: string): void => {
    localStorage.setItem(`email_verified_${email}`, 'true');
  },

  // Biometric availability check
  isBiometricAvailable: (): boolean => {
    // Check if PublicKeyCredential API is available
    return window.PublicKeyCredential !== undefined;
  },

  // Save biometric preference
  enableBiometric: (email: string): void => {
    localStorage.setItem(`biometric_enabled_${email}`, 'true');
  },

  // Check if biometric is enabled
  isBiometricEnabled: (email: string): boolean => {
    return localStorage.getItem(`biometric_enabled_${email}`) === 'true';
  },

  // ===== VERSION 5: Social Login & Trusted Devices =====

  // Social login providers
  socialLogin: (provider: 'google' | 'facebook' | 'apple', email: string): { success: boolean; error?: string } => {
    // Mock social login
    console.log(`🔐 Social login with ${provider} for ${email}`);
    return { success: true };
  },

  // Device fingerprinting
  generateDeviceFingerprint: (): string => {
    const ua = navigator.userAgent;
    const screen = `${window.screen.width}x${window.screen.height}`;
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const platform = navigator.platform;
    const fingerprint = btoa(`${ua}-${screen}-${timezone}-${platform}`);
    return fingerprint;
  },

  // Get trusted devices
  getTrustedDevices: (): TrustedDevice[] => {
    const devices = localStorage.getItem('trusted_devices');
    return devices ? JSON.parse(devices) : [];
  },

  // Add trusted device
  addTrustedDevice: (device: Omit<TrustedDevice, 'id' | 'addedDate' | 'lastUsed'>): void => {
    const devices = security.getTrustedDevices();
    const newDevice: TrustedDevice = {
      ...device,
      id: Math.random().toString(36).substring(7),
      addedDate: Date.now(),
      lastUsed: Date.now(),
    };
    devices.push(newDevice);
    localStorage.setItem('trusted_devices', JSON.stringify(devices));
  },

  // Remove trusted device
  removeTrustedDevice: (deviceId: string): void => {
    const devices = security.getTrustedDevices();
    const filtered = devices.filter(d => d.id !== deviceId);
    localStorage.setItem('trusted_devices', JSON.stringify(filtered));
  },

  // Check if device is trusted
  isDeviceTrusted: (fingerprint: string): boolean => {
    const devices = security.getTrustedDevices();
    return devices.some(d => d.fingerprint === fingerprint);
  },

  // Get login notifications
  getLoginNotifications: (): LoginNotification[] => {
    const notifications = localStorage.getItem('login_notifications');
    return notifications ? JSON.parse(notifications) : [];
  },

  // Add login notification
  addLoginNotification: (notification: Omit<LoginNotification, 'id' | 'timestamp' | 'read'>): void => {
    const notifications = security.getLoginNotifications();
    const newNotification: LoginNotification = {
      ...notification,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
      read: false,
    };
    notifications.unshift(newNotification);
    // Keep only last 50 notifications
    localStorage.setItem('login_notifications', JSON.stringify(notifications.slice(0, 50)));
  },

  // Mark notification as read
  markNotificationRead: (notificationId: string): void => {
    const notifications = security.getLoginNotifications();
    const updated = notifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    localStorage.setItem('login_notifications', JSON.stringify(updated));
  },

  // Clear all notifications
  clearAllNotifications: (): void => {
    localStorage.setItem('login_notifications', JSON.stringify([]));
  },

  // Get recovery options
  getRecoveryOptions: (): RecoveryOption[] => {
    const options = localStorage.getItem('recovery_options');
    return options ? JSON.parse(options) : [];
  },

  // Add recovery option
  addRecoveryOption: (option: RecoveryOption): void => {
    const options = security.getRecoveryOptions();
    options.push(option);
    localStorage.setItem('recovery_options', JSON.stringify(options));
  },

  // Remove recovery option
  removeRecoveryOption: (type: string): void => {
    const options = security.getRecoveryOptions();
    const filtered = options.filter(o => o.type !== type);
    localStorage.setItem('recovery_options', JSON.stringify(filtered));
  },

  // ===== VERSION 6: Privacy & Activity Monitoring =====

  // Get privacy settings
  getPrivacySettings: (): PrivacySettings => {
    const settings = localStorage.getItem('privacy_settings');
    return settings ? JSON.parse(settings) : {
      profileVisibility: 'public',
      showOnlineStatus: true,
      showLastSeen: true,
      allowMessages: 'everyone',
      showLocation: true,
      showAge: true,
    };
  },

  // Update privacy settings
  updatePrivacySettings: (settings: Partial<PrivacySettings>): void => {
    const currentSettings = security.getPrivacySettings();
    const updated = { ...currentSettings, ...settings };
    localStorage.setItem('privacy_settings', JSON.stringify(updated));
  },

  // Get activity log
  getActivityLog: (): ActivityLog[] => {
    const log = localStorage.getItem('activity_log');
    return log ? JSON.parse(log) : [];
  },

  // Add activity log entry
  addActivityLog: (activity: Omit<ActivityLog, 'id' | 'timestamp'>): void => {
    const log = security.getActivityLog();
    const newActivity: ActivityLog = {
      ...activity,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
    };
    log.unshift(newActivity);
    // Keep only last 100 entries
    localStorage.setItem('activity_log', JSON.stringify(log.slice(0, 100)));
  },

  // Get suspicious activities
  getSuspiciousActivities: (): SuspiciousActivity[] => {
    const activities = localStorage.getItem('suspicious_activities');
    return activities ? JSON.parse(activities) : [];
  },

  // Detect suspicious activity
  detectSuspiciousActivity: (activity: Omit<ActivityLog, 'id' | 'timestamp' | 'suspicious'>): boolean => {
    // Simple heuristics for suspicious activity detection
    const log = security.getActivityLog();
    const recentActivities = log.filter(a => Date.now() - a.timestamp < 3600000); // Last hour
    
    let suspicious = false;
    let reason = '';
    let riskLevel: 'low' | 'medium' | 'high' | 'critical' = 'low';

    // Check for rapid login attempts from different locations
    if (activity.action === 'login') {
      const recentLogins = recentActivities.filter(a => a.action === 'login');
      if (recentLogins.length > 3) {
        const uniqueLocations = new Set(recentLogins.map(a => a.location));
        if (uniqueLocations.size > 2) {
          suspicious = true;
          reason = 'Multiple login attempts from different locations';
          riskLevel = 'high';
        }
      }
    }

    // Check for unusual IP address
    const knownIPs = new Set(log.map(a => a.ipAddress));
    if (!knownIPs.has(activity.ipAddress) && log.length > 10) {
      suspicious = true;
      reason = reason || 'Login from new IP address';
      riskLevel = 'medium';
    }

    // Check for account changes from new location
    if (['password_change', 'email_change', 'privacy_update'].includes(activity.action)) {
      const recentLocationChanges = recentActivities.filter(a => a.location !== activity.location);
      if (recentLocationChanges.length > 0) {
        suspicious = true;
        reason = reason || 'Security settings changed from unusual location';
        riskLevel = 'critical';
      }
    }

    if (suspicious) {
      const suspiciousActivity: SuspiciousActivity = {
        id: Math.random().toString(36).substring(7),
        type: activity.action,
        description: reason,
        timestamp: Date.now(),
        riskLevel,
        resolved: false,
      };

      const activities = security.getSuspiciousActivities();
      activities.unshift(suspiciousActivity);
      localStorage.setItem('suspicious_activities', JSON.stringify(activities.slice(0, 20)));

      // Add notification
      security.addLoginNotification({
        type: 'suspicious_login',
        title: 'Suspicious Activity Detected',
        message: reason,
        severity: riskLevel === 'critical' ? 'critical' : 'warning',
      });
    }

    return suspicious;
  },

  // Resolve suspicious activity
  resolveSuspiciousActivity: (activityId: string): void => {
    const activities = security.getSuspiciousActivities();
    const updated = activities.map(a => 
      a.id === activityId ? { ...a, resolved: true } : a
    );
    localStorage.setItem('suspicious_activities', JSON.stringify(updated));
  },

  // Get security score
  getSecurityScore: (): { score: number; recommendations: string[] } => {
    const user = localStorage.getItem('connectheart_user');
    if (!user) return { score: 0, recommendations: [] };

    const userData = JSON.parse(user);
    const recommendations: string[] = [];
    let score = 50; // Base score

    // Check 2FA
    if (userData.twoFactorEnabled) {
      score += 15;
    } else {
      recommendations.push('Enable two-factor authentication');
    }

    // Check biometric
    if (userData.biometricEnabled) {
      score += 10;
    } else if (security.isBiometricAvailable()) {
      recommendations.push('Enable biometric authentication');
    }

    // Check email verification
    if (userData.emailVerified) {
      score += 10;
    } else {
      recommendations.push('Verify your email address');
    }

    // Check recovery options
    const recoveryOptions = security.getRecoveryOptions();
    if (recoveryOptions.length > 0) {
      score += 10;
    } else {
      recommendations.push('Add recovery options');
    }

    // Check trusted devices
    const trustedDevices = security.getTrustedDevices();
    if (trustedDevices.length > 0) {
      score += 5;
    } else {
      recommendations.push('Add trusted devices');
    }

    return { score: Math.min(score, 100), recommendations };
  },

  // ===== VERSION 7: Passkeys & Advanced Security =====

  // Get passkeys
  getPasskeys: (): Passkey[] => {
    const passkeys = localStorage.getItem('passkeys');
    return passkeys ? JSON.parse(passkeys) : [];
  },

  // Add passkey (mock WebAuthn)
  addPasskey: async (name: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // In production, this would use navigator.credentials.create()
      // Mock implementation
      const passkeys = security.getPasskeys();
      const newPasskey: Passkey = {
        id: Math.random().toString(36).substring(7),
        name,
        createdAt: Date.now(),
        lastUsed: Date.now(),
        credentialId: btoa(Math.random().toString()),
      };
      passkeys.push(newPasskey);
      localStorage.setItem('passkeys', JSON.stringify(passkeys));
      
      security.addActivityLog({
        action: 'passkey_added',
        details: `Passkey "${name}" added`,
        ipAddress: security.getMockLocation().ipAddress,
        location: security.getMockLocation().location,
        suspicious: false,
      });

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to create passkey' };
    }
  },

  // Remove passkey
  removePasskey: (passkeyId: string): void => {
    const passkeys = security.getPasskeys();
    const filtered = passkeys.filter(p => p.id !== passkeyId);
    localStorage.setItem('passkeys', JSON.stringify(filtered));
  },

  // Get security keys
  getSecurityKeys: (): SecurityKey[] => {
    const keys = localStorage.getItem('security_keys');
    return keys ? JSON.parse(keys) : [];
  },

  // Add security key
  addSecurityKey: async (name: string, type: 'yubikey' | 'fido2' | 'other'): Promise<{ success: boolean; error?: string }> => {
    try {
      const keys = security.getSecurityKeys();
      const newKey: SecurityKey = {
        id: Math.random().toString(36).substring(7),
        name,
        type,
        addedDate: Date.now(),
        lastUsed: Date.now(),
      };
      keys.push(newKey);
      localStorage.setItem('security_keys', JSON.stringify(keys));

      security.addActivityLog({
        action: 'security_key_added',
        details: `Security key "${name}" (${type}) added`,
        ipAddress: security.getMockLocation().ipAddress,
        location: security.getMockLocation().location,
        suspicious: false,
      });

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to add security key' };
    }
  },

  // Remove security key
  removeSecurityKey: (keyId: string): void => {
    const keys = security.getSecurityKeys();
    const filtered = keys.filter(k => k.id !== keyId);
    localStorage.setItem('security_keys', JSON.stringify(filtered));
  },

  // Generate backup codes
  generateBackupCodes: (): BackupCode[] => {
    const codes: BackupCode[] = [];
    for (let i = 0; i < 10; i++) {
      const code = Math.random().toString(36).substring(2, 10).toUpperCase();
      codes.push({ code, used: false });
    }
    localStorage.setItem('backup_codes', JSON.stringify(codes));
    
    security.addActivityLog({
      action: 'backup_codes_generated',
      details: 'New backup codes generated',
      ipAddress: security.getMockLocation().ipAddress,
      location: security.getMockLocation().location,
      suspicious: false,
    });

    return codes;
  },

  // Get backup codes
  getBackupCodes: (): BackupCode[] => {
    const codes = localStorage.getItem('backup_codes');
    return codes ? JSON.parse(codes) : [];
  },

  // Use backup code
  useBackupCode: (code: string): boolean => {
    const codes = security.getBackupCodes();
    const codeIndex = codes.findIndex(c => c.code === code && !c.used);
    
    if (codeIndex !== -1) {
      codes[codeIndex].used = true;
      codes[codeIndex].usedAt = Date.now();
      localStorage.setItem('backup_codes', JSON.stringify(codes));
      return true;
    }
    return false;
  },

  // Get audit log
  getAuditLog: (): AuditLog[] => {
    const log = localStorage.getItem('audit_log');
    return log ? JSON.parse(log) : [];
  },

  // Add audit log entry
  addAuditLog: (action: string, details: string): void => {
    const log = security.getAuditLog();
    const newEntry: AuditLog = {
      id: Math.random().toString(36).substring(7),
      action,
      details,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
      ipAddress: security.getMockLocation().ipAddress,
    };
    log.unshift(newEntry);
    // Keep only last 200 entries
    localStorage.setItem('audit_log', JSON.stringify(log.slice(0, 200)));
  },

  // Export user data (GDPR compliance)
  exportUserData: (): string => {
    const data = {
      user: localStorage.getItem('connectheart_user'),
      loginHistory: localStorage.getItem('login_history'),
      activeSessions: localStorage.getItem('active_sessions'),
      trustedDevices: localStorage.getItem('trusted_devices'),
      privacySettings: localStorage.getItem('privacy_settings'),
      activityLog: localStorage.getItem('activity_log'),
      auditLog: localStorage.getItem('audit_log'),
      exportDate: new Date().toISOString(),
    };
    
    return JSON.stringify(data, null, 2);
  },

  // Delete account data
  deleteAccountData: (): void => {
    const keysToRemove = [
      'connectheart_user',
      'login_history',
      'active_sessions',
      'trusted_devices',
      'login_notifications',
      'recovery_options',
      'privacy_settings',
      'activity_log',
      'suspicious_activities',
      'passkeys',
      'security_keys',
      'backup_codes',
      'audit_log',
    ];

    keysToRemove.forEach(key => localStorage.removeItem(key));
    
    // Remove all email-specific data
    const allKeys = Object.keys(localStorage);
    allKeys.forEach(key => {
      if (key.includes('_email') || key.includes('2fa_') || key.includes('biometric_') || 
          key.includes('login_attempts_') || key.includes('email_verified_')) {
        localStorage.removeItem(key);
      }
    });
  },
};