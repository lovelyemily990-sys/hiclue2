import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Building2,
  Key,
  RefreshCw,
  Clock,
  Zap,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Settings,
  Lock,
  Unlock,
  Globe,
  Database,
  FileKey,
  Fingerprint,
  QrCode,
  Smartphone
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { Progress } from './ui/progress';
import { apiCall } from '../utils/supabase-client';
import { toast } from 'sonner';

interface OAuthToken {
  provider: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt: string;
  scopes: string[];
  status: 'active' | 'expired' | 'revoked';
}

interface SSOConfig {
  enabled: boolean;
  provider: string;
  domain: string;
  entityId?: string;
  ssoUrl?: string;
  certificate?: string;
}

interface MFAMethod {
  id: string;
  type: 'totp' | 'sms' | 'email' | 'oauth' | 'hardware';
  provider?: string;
  enabled: boolean;
  isPrimary: boolean;
  lastUsed?: string;
}

interface PermissionScope {
  id: string;
  name: string;
  description: string;
  granted: boolean;
  required: boolean;
}

export function OAuthV11() {
  const [tokens, setTokens] = useState<OAuthToken[]>([]);
  const [ssoConfig, setSsoConfig] = useState<SSOConfig | null>(null);
  const [mfaMethods, setMfaMethods] = useState<MFAMethod[]>([]);
  const [permissionScopes, setPermissionScopes] = useState<PermissionScope[]>([]);
  const [autoRefreshTokens, setAutoRefreshTokens] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSection, setActiveSection] = useState<'tokens' | 'sso' | 'mfa' | 'permissions'>('tokens');

  useEffect(() => {
    loadOAuthV11Data();
  }, []);

  const loadOAuthV11Data = async () => {
    setIsLoading(true);
    try {
      const response = await apiCall('/oauth/v11/data');
      if (response.success) {
        setTokens(response.tokens || []);
        setSsoConfig(response.ssoConfig || null);
        setMfaMethods(response.mfaMethods || []);
        setPermissionScopes(response.permissionScopes || []);
      }
    } catch (error) {
      console.error('Failed to load OAuth V11 data:', error);
      // Use mock data for demo if backend not available
      const mockTokens: OAuthToken[] = [
        {
          provider: 'google',
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          scopes: ['email', 'profile', 'openid'],
          status: 'active',
        }
      ];
      const mockMFA: MFAMethod[] = [
        {
          id: '1',
          type: 'totp',
          enabled: true,
          isPrimary: true,
          lastUsed: new Date().toISOString(),
        }
      ];
      const mockPermissions: PermissionScope[] = [
        {
          id: '1',
          name: 'Profile Data',
          description: 'Access to basic profile information',
          granted: true,
          required: true,
        },
        {
          id: '2',
          name: 'Email Address',
          description: 'Access to your email address',
          granted: true,
          required: true,
        },
        {
          id: '3',
          name: 'Friends List',
          description: 'Access to your friends and connections',
          granted: false,
          required: false,
        },
      ];
      setTokens(mockTokens);
      setMfaMethods(mockMFA);
      setPermissionScopes(mockPermissions);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshToken = async (provider: string) => {
    try {
      const response = await apiCall(`/oauth/v11/refresh-token/${provider}`, {
        method: 'POST'
      });

      if (response.success) {
        toast.success(`Token refreshed for ${provider}`);
        loadOAuthV11Data();
      }
    } catch (error) {
      toast.error('Token refresh failed');
    }
  };

  const revokeToken = async (provider: string) => {
    try {
      const response = await apiCall(`/oauth/v11/revoke-token/${provider}`, {
        method: 'POST'
      });

      if (response.success) {
        toast.success(`Token revoked for ${provider}`);
        loadOAuthV11Data();
      }
    } catch (error) {
      toast.error('Token revocation failed');
    }
  };

  const enableSSO = async (provider: string, domain: string) => {
    try {
      const response = await apiCall('/oauth/v11/sso/enable', {
        method: 'POST',
        body: JSON.stringify({ provider, domain })
      });

      if (response.success) {
        toast.success('SSO enabled successfully');
        setSsoConfig(response.config);
      }
    } catch (error) {
      toast.error('Failed to enable SSO');
    }
  };

  const configureSAML = async (config: Partial<SSOConfig>) => {
    try {
      const response = await apiCall('/oauth/v11/sso/saml/configure', {
        method: 'POST',
        body: JSON.stringify(config)
      });

      if (response.success) {
        toast.success('SAML configuration saved');
        setSsoConfig(response.config);
      }
    } catch (error) {
      toast.error('SAML configuration failed');
    }
  };

  const addMFAMethod = async (type: MFAMethod['type'], provider?: string) => {
    try {
      const response = await apiCall('/oauth/v11/mfa/add', {
        method: 'POST',
        body: JSON.stringify({ type, provider })
      });

      if (response.success) {
        toast.success(`${type.toUpperCase()} MFA method added`);
        loadOAuthV11Data();
      }
    } catch (error) {
      toast.error('Failed to add MFA method');
    }
  };

  const toggleMFAMethod = async (methodId: string, enabled: boolean) => {
    try {
      const response = await apiCall(`/oauth/v11/mfa/toggle/${methodId}`, {
        method: 'POST',
        body: JSON.stringify({ enabled })
      });

      if (response.success) {
        toast.success(`MFA method ${enabled ? 'enabled' : 'disabled'}`);
        loadOAuthV11Data();
      }
    } catch (error) {
      toast.error('Failed to toggle MFA method');
    }
  };

  const updatePermissionScope = async (scopeId: string, granted: boolean) => {
    try {
      const response = await apiCall(`/oauth/v11/permissions/update/${scopeId}`, {
        method: 'POST',
        body: JSON.stringify({ granted })
      });

      if (response.success) {
        toast.success('Permission updated');
        loadOAuthV11Data();
      }
    } catch (error) {
      toast.error('Failed to update permission');
    }
  };

  const getTokenStatus = (token: OAuthToken) => {
    const expiresAt = new Date(token.expiresAt);
    const now = new Date();
    const hoursUntilExpiry = (expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60);

    if (token.status === 'revoked') {
      return { color: 'text-red-600', bg: 'bg-red-100', label: 'Revoked', icon: XCircle };
    }
    if (token.status === 'expired' || hoursUntilExpiry <= 0) {
      return { color: 'text-orange-600', bg: 'bg-orange-100', label: 'Expired', icon: AlertTriangle };
    }
    if (hoursUntilExpiry <= 24) {
      return { color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Expiring Soon', icon: Clock };
    }
    return { color: 'text-green-600', bg: 'bg-green-100', label: 'Active', icon: CheckCircle2 };
  };

  const calculateSecurityScore = () => {
    let score = 0;

    // Token management (25 points)
    const activeTokens = tokens.filter(t => t.status === 'active').length;
    score += Math.min(activeTokens * 5, 25);

    // SSO configuration (25 points)
    if (ssoConfig?.enabled) score += 25;

    // MFA methods (30 points)
    const enabledMFA = mfaMethods.filter(m => m.enabled).length;
    score += Math.min(enabledMFA * 10, 30);

    // Permission management (20 points)
    const grantedScopes = permissionScopes.filter(s => s.granted).length;
    score += Math.min(grantedScopes * 4, 20);

    return Math.min(score, 100);
  };

  const securityScore = calculateSecurityScore();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-purple-600" />
            OAuth V11 - Enterprise Security
          </h2>
          <p className="text-gray-600 mt-1">
            Advanced authentication with SSO, token management, and enterprise-grade security
          </p>
        </div>
        <Badge className="bg-indigo-100 text-indigo-700 border-indigo-300">
          Version 11
        </Badge>
      </div>

      {/* Security Score */}
      <Card className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Enterprise Security Score</h3>
            <p className="text-sm text-gray-600">Overall security and compliance rating</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-indigo-600">{securityScore}</div>
            <div className="text-sm text-gray-500">/ 100</div>
          </div>
        </div>
        <Progress value={securityScore} className="h-3" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{tokens.filter(t => t.status === 'active').length}</div>
            <div className="text-xs text-gray-600">Active Tokens</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{ssoConfig?.enabled ? '✓' : '✗'}</div>
            <div className="text-xs text-gray-600">SSO Enabled</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{mfaMethods.filter(m => m.enabled).length}</div>
            <div className="text-xs text-gray-600">MFA Methods</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-pink-600">{permissionScopes.filter(s => s.granted).length}</div>
            <div className="text-xs text-gray-600">Permissions</div>
          </div>
        </div>
      </Card>

      {/* Navigation Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Button
          variant={activeSection === 'tokens' ? 'default' : 'outline'}
          onClick={() => setActiveSection('tokens')}
          className="whitespace-nowrap"
        >
          <Key className="w-4 h-4 mr-2" />
          Token Management
        </Button>
        <Button
          variant={activeSection === 'sso' ? 'default' : 'outline'}
          onClick={() => setActiveSection('sso')}
          className="whitespace-nowrap"
        >
          <Building2 className="w-4 h-4 mr-2" />
          SSO / SAML
        </Button>
        <Button
          variant={activeSection === 'mfa' ? 'default' : 'outline'}
          onClick={() => setActiveSection('mfa')}
          className="whitespace-nowrap"
        >
          <Fingerprint className="w-4 h-4 mr-2" />
          Multi-Factor Auth
        </Button>
        <Button
          variant={activeSection === 'permissions' ? 'default' : 'outline'}
          onClick={() => setActiveSection('permissions')}
          className="whitespace-nowrap"
        >
          <Shield className="w-4 h-4 mr-2" />
          Permissions
        </Button>
      </div>

      {/* Token Management Section */}
      {activeSection === 'tokens' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">OAuth Token Management</h3>
            <div className="flex items-center gap-2">
              <Switch checked={autoRefreshTokens} onCheckedChange={setAutoRefreshTokens} />
              <span className="text-sm text-gray-600">Auto-refresh</span>
            </div>
          </div>

          {tokens.length === 0 ? (
            <Card className="p-8 text-center">
              <Key className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No OAuth tokens found</p>
              <p className="text-sm text-gray-500 mt-1">Connect social accounts to manage tokens</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {tokens.map((token, index) => {
                const status = getTokenStatus(token);
                const StatusIcon = status.icon;

                return (
                  <Card key={index} className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 ${status.bg} rounded-lg`}>
                          <StatusIcon className={`w-5 h-5 ${status.color}`} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 capitalize">{token.provider}</h4>
                          <p className="text-sm text-gray-600">
                            Expires: {new Date(token.expiresAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <Badge className={status.bg + ' ' + status.color}>{status.label}</Badge>
                    </div>

                    <div className="mb-3">
                      <p className="text-xs font-medium text-gray-700 mb-1">Scopes:</p>
                      <div className="flex flex-wrap gap-1">
                        {token.scopes.map((scope, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {scope}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => refreshToken(token.provider)}
                        disabled={token.status === 'revoked'}
                        className="flex-1"
                      >
                        <RefreshCw className="w-3 h-3 mr-1" />
                        Refresh
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => revokeToken(token.provider)}
                        disabled={token.status === 'revoked'}
                        className="flex-1 text-red-600 hover:text-red-700"
                      >
                        <XCircle className="w-3 h-3 mr-1" />
                        Revoke
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SSO/SAML Section */}
      {activeSection === 'sso' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Single Sign-On Configuration</h3>

          <Card className="p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-indigo-100 rounded-lg">
                <Globe className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">Enterprise SSO</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Enable Single Sign-On for your organization using SAML 2.0 or OAuth 2.0
                </p>

                {ssoConfig?.enabled ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <span className="font-semibold text-green-900">SSO Enabled</span>
                      </div>
                      <div className="text-sm text-gray-700 space-y-1">
                        <p><span className="font-medium">Provider:</span> {ssoConfig.provider}</p>
                        <p><span className="font-medium">Domain:</span> {ssoConfig.domain}</p>
                        {ssoConfig.entityId && (
                          <p><span className="font-medium">Entity ID:</span> {ssoConfig.entityId}</p>
                        )}
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      <Settings className="w-4 h-4 mr-2" />
                      Configure SSO Settings
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
                      <Building2 className="w-4 h-4 mr-2" />
                      Enable Enterprise SSO
                    </Button>
                    <p className="text-xs text-gray-500 text-center">
                      Contact your IT administrator for SSO configuration
                    </p>
                  </div>
                )}
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h5 className="font-semibold text-gray-900">SAML Configuration</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Entity ID</label>
                  <input
                    type="text"
                    placeholder="https://your-domain.com/saml"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    value={ssoConfig?.entityId || ''}
                    readOnly
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">SSO URL</label>
                  <input
                    type="text"
                    placeholder="https://idp.example.com/sso"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    value={ssoConfig?.ssoUrl || ''}
                    readOnly
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* MFA Section */}
      {activeSection === 'mfa' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Multi-Factor Authentication</h3>
            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
              <Zap className="w-4 h-4 mr-2" />
              Add MFA Method
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* TOTP */}
            <Card className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <QrCode className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Authenticator App</h4>
                    <p className="text-xs text-gray-600">TOTP (Google/Microsoft Authenticator)</p>
                  </div>
                </div>
                <Switch
                  checked={mfaMethods.some(m => m.type === 'totp' && m.enabled)}
                  onCheckedChange={(checked) => {
                    const method = mfaMethods.find(m => m.type === 'totp');
                    if (method) toggleMFAMethod(method.id, checked);
                    else addMFAMethod('totp');
                  }}
                />
              </div>
            </Card>

            {/* SMS */}
            <Card className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Smartphone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">SMS Verification</h4>
                    <p className="text-xs text-gray-600">Text message codes</p>
                  </div>
                </div>
                <Switch
                  checked={mfaMethods.some(m => m.type === 'sms' && m.enabled)}
                  onCheckedChange={(checked) => {
                    const method = mfaMethods.find(m => m.type === 'sms');
                    if (method) toggleMFAMethod(method.id, checked);
                    else addMFAMethod('sms');
                  }}
                />
              </div>
            </Card>

            {/* OAuth MFA */}
            <Card className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Key className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">OAuth MFA</h4>
                    <p className="text-xs text-gray-600">Social account verification</p>
                  </div>
                </div>
                <Switch
                  checked={mfaMethods.some(m => m.type === 'oauth' && m.enabled)}
                  onCheckedChange={(checked) => {
                    const method = mfaMethods.find(m => m.type === 'oauth');
                    if (method) toggleMFAMethod(method.id, checked);
                    else addMFAMethod('oauth', 'google');
                  }}
                />
              </div>
            </Card>

            {/* Hardware Key */}
            <Card className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <FileKey className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Hardware Key</h4>
                    <p className="text-xs text-gray-600">YubiKey, FIDO2</p>
                  </div>
                </div>
                <Switch
                  checked={mfaMethods.some(m => m.type === 'hardware' && m.enabled)}
                  onCheckedChange={(checked) => {
                    const method = mfaMethods.find(m => m.type === 'hardware');
                    if (method) toggleMFAMethod(method.id, checked);
                    else addMFAMethod('hardware');
                  }}
                />
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Permissions Section */}
      {activeSection === 'permissions' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">OAuth Permission Scopes</h3>

          {permissionScopes.length === 0 ? (
            <Card className="p-8 text-center">
              <Shield className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No permissions configured</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {permissionScopes.map((scope) => (
                <Card key={scope.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900">{scope.name}</h4>
                        {scope.required && (
                          <Badge variant="outline" className="text-xs bg-red-50 text-red-700 border-red-200">
                            Required
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{scope.description}</p>
                    </div>
                    <Switch
                      checked={scope.granted}
                      onCheckedChange={(checked) => updatePermissionScope(scope.id, checked)}
                      disabled={scope.required}
                    />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Enterprise Features Banner */}
      <Card className="p-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <div className="flex items-start gap-3">
          <Building2 className="w-6 h-6 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold mb-1">Enterprise-Grade Security</h4>
            <p className="text-sm text-white/90">
              OAuth V11 provides enterprise-level authentication with SSO, SAML, advanced MFA,
              token lifecycle management, and granular permission controls. Perfect for organizations
              requiring compliance with security standards.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}