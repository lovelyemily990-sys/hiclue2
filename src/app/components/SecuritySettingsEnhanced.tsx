import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { security } from '../utils/security';
import {
  Shield,
  Smartphone,
  Fingerprint,
  Mail,
  Clock,
  MapPin,
  Monitor,
  Check,
  X,
  Key,
  AlertCircle,
  History,
  Bell,
  Eye,
  EyeOff,
  Globe,
  Lock,
  UserX,
  Download,
  AlertTriangle,
  Trash2,
  Plus,
  ExternalLink,
  Activity,
  Scan,
  ShieldCheck,
  ShieldAlert,
  Copy,
  RefreshCw,
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { toast } from 'sonner';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function SecuritySettingsEnhanced() {
  const { 
    user, 
    enable2FA, 
    disable2FA, 
    enableBiometric, 
    disableBiometric, 
    verifyEmail, 
    resendVerificationEmail,
    addTrustedDevice,
    removeTrustedDevice,
    addPasskey,
    removePasskey,
    addSecurityKey,
    removeSecurityKey,
    exportData,
    deleteAccount,
  } = useAuth();

  // V4 States
  const [show2FASetup, setShow2FASetup] = useState(false);
  const [backupCode, setBackupCode] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [showEmailVerification, setShowEmailVerification] = useState(false);
  const [loginHistory, setLoginHistory] = useState(security.getLoginHistory());
  const [activeSessions, setActiveSessions] = useState(security.getActiveSessions());
  const [biometricAvailable] = useState(security.isBiometricAvailable());

  // V5 States
  const [trustedDevices, setTrustedDevices] = useState(security.getTrustedDevices());
  const [notifications, setNotifications] = useState(security.getLoginNotifications());
  const [recoveryOptions, setRecoveryOptions] = useState(security.getRecoveryOptions());
  const [newDeviceName, setNewDeviceName] = useState('');
  const [newRecoveryEmail, setNewRecoveryEmail] = useState('');
  const [showAddDevice, setShowAddDevice] = useState(false);

  // V6 States
  const [privacySettings, setPrivacySettings] = useState(security.getPrivacySettings());
  const [activityLog, setActivityLog] = useState(security.getActivityLog());
  const [suspiciousActivities, setSuspiciousActivities] = useState(security.getSuspiciousActivities());
  const [securityScore, setSecurityScore] = useState(security.getSecurityScore());

  // V7 States
  const [passkeys, setPasskeys] = useState(security.getPasskeys());
  const [securityKeys, setSecurityKeys] = useState(security.getSecurityKeys());
  const [backupCodes, setBackupCodes] = useState(security.getBackupCodes());
  const [auditLog, setAuditLog] = useState(security.getAuditLog());
  const [newPasskeyName, setNewPasskeyName] = useState('');
  const [newSecurityKeyName, setNewSecurityKeyName] = useState('');
  const [securityKeyType, setSecurityKeyType] = useState<'yubikey' | 'fido2' | 'other'>('fido2');
  const [showBackupCodes, setShowBackupCodes] = useState(false);

  useEffect(() => {
    refreshAllData();
  }, []);

  const refreshAllData = () => {
    setLoginHistory(security.getLoginHistory());
    setActiveSessions(security.getActiveSessions());
    setTrustedDevices(security.getTrustedDevices());
    setNotifications(security.getLoginNotifications());
    setRecoveryOptions(security.getRecoveryOptions());
    setPrivacySettings(security.getPrivacySettings());
    setActivityLog(security.getActivityLog());
    setSuspiciousActivities(security.getSuspiciousActivities());
    setSecurityScore(security.getSecurityScore());
    setPasskeys(security.getPasskeys());
    setSecurityKeys(security.getSecurityKeys());
    setBackupCodes(security.getBackupCodes());
    setAuditLog(security.getAuditLog());
  };

  // V4 Handlers
  const handle2FAEnable = () => {
    const code = enable2FA();
    setBackupCode(code);
    setShow2FASetup(true);
    toast.success('Two-factor authentication enabled!');
    refreshAllData();
  };

  const handle2FADisable = () => {
    disable2FA();
    setShow2FASetup(false);
    toast.success('Two-factor authentication disabled');
    refreshAllData();
  };

  const handleBiometricEnable = () => {
    if (!user?.emailVerified) {
      toast.error('Please verify your email first');
      return;
    }
    enableBiometric();
    toast.success('Biometric authentication enabled!');
    refreshAllData();
  };

  const handleBiometricDisable = () => {
    disableBiometric();
    toast.success('Biometric authentication disabled');
    refreshAllData();
  };

  const handleVerifyEmail = () => {
    if (verifyEmail(verificationCode)) {
      toast.success('Email verified successfully!');
      setShowEmailVerification(false);
      setVerificationCode('');
      refreshAllData();
    } else {
      toast.error('Invalid verification code');
    }
  };

  const handleResendVerification = () => {
    const code = resendVerificationEmail();
    toast.success('Verification code sent! Check console.');
    console.log('📧 New verification code:', code);
  };

  const handleRemoveSession = (sessionId: string) => {
    security.removeSession(sessionId);
    setActiveSessions(security.getActiveSessions());
    toast.success('Session removed');
  };

  // V5 Handlers
  const handleAddTrustedDevice = () => {
    if (!newDeviceName.trim()) {
      toast.error('Please enter a device name');
      return;
    }
    addTrustedDevice(newDeviceName);
    setNewDeviceName('');
    setShowAddDevice(false);
    setTrustedDevices(security.getTrustedDevices());
    toast.success('Trusted device added!');
  };

  const handleRemoveTrustedDevice = (deviceId: string) => {
    removeTrustedDevice(deviceId);
    setTrustedDevices(security.getTrustedDevices());
    toast.success('Trusted device removed');
  };

  const handleMarkNotificationRead = (notificationId: string) => {
    security.markNotificationRead(notificationId);
    setNotifications(security.getLoginNotifications());
  };

  const handleClearNotifications = () => {
    security.clearAllNotifications();
    setNotifications([]);
    toast.success('All notifications cleared');
  };

  const handleAddRecoveryEmail = () => {
    if (!newRecoveryEmail.trim()) {
      toast.error('Please enter an email');
      return;
    }
    security.addRecoveryOption({
      type: 'email',
      value: newRecoveryEmail,
      verified: false,
    });
    setNewRecoveryEmail('');
    setRecoveryOptions(security.getRecoveryOptions());
    toast.success('Recovery email added!');
  };

  // V6 Handlers
  const handlePrivacyUpdate = (key: keyof typeof privacySettings, value: any) => {
    const updated = { ...privacySettings, [key]: value };
    setPrivacySettings(updated);
    security.updatePrivacySettings(updated);
    
    security.addActivityLog({
      action: 'privacy_update',
      details: `Changed ${key} to ${value}`,
      ipAddress: security.getMockLocation().ipAddress,
      location: security.getMockLocation().location,
      suspicious: false,
    });
    
    toast.success('Privacy settings updated');
    refreshAllData();
  };

  const handleResolveSuspicious = (activityId: string) => {
    security.resolveSuspiciousActivity(activityId);
    setSuspiciousActivities(security.getSuspiciousActivities());
    toast.success('Activity marked as resolved');
  };

  // V7 Handlers
  const handleAddPasskey = async () => {
    if (!newPasskeyName.trim()) {
      toast.error('Please enter a passkey name');
      return;
    }
    
    const result = await addPasskey(newPasskeyName);
    if (result.success) {
      setNewPasskeyName('');
      setPasskeys(security.getPasskeys());
      toast.success('Passkey added successfully!');
      refreshAllData();
    } else {
      toast.error(result.error || 'Failed to add passkey');
    }
  };

  const handleRemovePasskey = (passkeyId: string) => {
    removePasskey(passkeyId);
    setPasskeys(security.getPasskeys());
    toast.success('Passkey removed');
    refreshAllData();
  };

  const handleAddSecurityKey = async () => {
    if (!newSecurityKeyName.trim()) {
      toast.error('Please enter a security key name');
      return;
    }
    
    const result = await addSecurityKey(newSecurityKeyName, securityKeyType);
    if (result.success) {
      setNewSecurityKeyName('');
      setSecurityKeys(security.getSecurityKeys());
      toast.success('Security key added successfully!');
      refreshAllData();
    } else {
      toast.error(result.error || 'Failed to add security key');
    }
  };

  const handleRemoveSecurityKey = (keyId: string) => {
    removeSecurityKey(keyId);
    setSecurityKeys(security.getSecurityKeys());
    toast.success('Security key removed');
    refreshAllData();
  };

  const handleGenerateBackupCodes = () => {
    const codes = security.generateBackupCodes();
    setBackupCodes(codes);
    setShowBackupCodes(true);
    toast.success('New backup codes generated!');
    refreshAllData();
  };

  const handleCopyBackupCodes = () => {
    const codesText = backupCodes.map(c => c.code).join('\n');
    navigator.clipboard.writeText(codesText);
    toast.success('Backup codes copied to clipboard!');
  };

  const handleExportData = () => {
    exportData();
    toast.success('Your data has been exported!');
    refreshAllData();
  };

  const handleDeleteAccount = () => {
    deleteAccount();
    toast.success('Account deleted successfully');
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'warning': return 'text-orange-600 bg-orange-100';
      case 'info': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  if (!user) return null;

  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header with Security Score */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-pink-500" />
          <div>
            <h1 className="text-2xl font-bold">Security Dashboard</h1>
            <p className="text-gray-600">Comprehensive security & privacy controls</p>
          </div>
        </div>

        {/* Security Score Card */}
        <Card className="p-4 max-w-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Security Score</span>
            <span className={`text-2xl font-bold ${
              securityScore.score >= 80 ? 'text-green-600' :
              securityScore.score >= 60 ? 'text-yellow-600' :
              'text-red-600'
            }`}>
              {securityScore.score}/100
            </span>
          </div>
          <Progress value={securityScore.score} className="h-2 mb-2" />
          {securityScore.recommendations.length > 0 && (
            <p className="text-xs text-gray-600">
              {securityScore.recommendations.length} recommendations
            </p>
          )}
        </Card>
      </div>

      {/* Email Verification Banner */}
      {!user.emailVerified && (
        <Card className="p-6 border-2 border-orange-200 bg-orange-50">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-orange-900 mb-1">
                Email Verification Required
              </h3>
              <p className="text-sm text-orange-700 mb-4">
                Please verify your email address to enable advanced security features.
              </p>

              {!showEmailVerification ? (
                <Button
                  size="sm"
                  onClick={() => {
                    handleResendVerification();
                    setShowEmailVerification(true);
                  }}
                  className="bg-orange-600 hover:bg-orange-700"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Verify Email
                </Button>
              ) : (
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      placeholder="Enter verification code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value.toUpperCase())}
                      maxLength={6}
                      className="max-w-xs"
                    />
                    <Button onClick={handleVerifyEmail} size="sm">
                      Verify
                    </Button>
                  </div>
                  <button
                    onClick={handleResendVerification}
                    className="text-sm text-orange-700 hover:text-orange-800 underline"
                  >
                    Resend code
                  </button>
                </div>
              )}
            </div>
          </div>
        </Card>
      )}

      {/* Security Recommendations */}
      {securityScore.recommendations.length > 0 && (
        <Card className="p-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold mb-2">Security Recommendations</h3>
              <ul className="space-y-2">
                {securityScore.recommendations.map((rec, idx) => (
                  <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* Suspicious Activity Alerts */}
      {suspiciousActivities.filter(a => !a.resolved).length > 0 && (
        <Card className="p-6 border-2 border-red-200 bg-red-50">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-red-900 mb-3">
                Suspicious Activity Detected
              </h3>
              <div className="space-y-2">
                {suspiciousActivities.filter(a => !a.resolved).slice(0, 3).map((activity) => (
                  <div key={activity.id} className="flex items-start justify-between bg-white p-3 rounded border border-red-200">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={getRiskLevelColor(activity.riskLevel) + ' text-white'}>
                          {activity.riskLevel.toUpperCase()}
                        </Badge>
                        <span className="text-sm font-medium">{activity.type}</span>
                      </div>
                      <p className="text-sm text-gray-700">{activity.description}</p>
                      <p className="text-xs text-gray-500 mt-1">{formatTimestamp(activity.timestamp)}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleResolveSuspicious(activity.id)}
                    >
                      Mark Resolved
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Main Tabs */}
      <Tabs defaultValue="authentication" className="space-y-6">
        <TabsList className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-6 gap-2">
          <TabsTrigger value="authentication">Authentication</TabsTrigger>
          <TabsTrigger value="devices">
            Devices {trustedDevices.length > 0 && `(${trustedDevices.length})`}
          </TabsTrigger>
          <TabsTrigger value="notifications">
            Notifications {unreadNotifications > 0 && `(${unreadNotifications})`}
          </TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        {/* Authentication Tab */}
        <TabsContent value="authentication" className="space-y-6">
          {/* Two-Factor Authentication */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-pink-100 rounded-lg">
                  <Smartphone className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Two-Factor Authentication</h3>
                  <p className="text-sm text-gray-600">
                    Add an extra layer of security with 2FA verification codes
                  </p>
                  {user.twoFactorEnabled && (
                    <div className="flex items-center gap-2 mt-2">
                      <Check className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-600 font-medium">Enabled</span>
                    </div>
                  )}
                </div>
              </div>
              <Button
                variant={user.twoFactorEnabled ? 'outline' : 'default'}
                onClick={user.twoFactorEnabled ? handle2FADisable : handle2FAEnable}
                className={!user.twoFactorEnabled ? 'bg-pink-500 hover:bg-pink-600' : ''}
              >
                {user.twoFactorEnabled ? 'Disable' : 'Enable'}
              </Button>
            </div>

            {show2FASetup && backupCode && (
              <div className="mt-4 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Key className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-yellow-900 mb-1">
                      Save Your Backup Code
                    </h4>
                    <p className="text-sm text-yellow-700 mb-3">
                      Store this backup code in a safe place. You'll need it to access your
                      account if you lose your authenticator device.
                    </p>
                    <div className="font-mono text-lg bg-white p-3 rounded border border-yellow-300 text-center">
                      {backupCode}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Biometric Authentication */}
          {biometricAvailable && (
            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Fingerprint className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Biometric Authentication</h3>
                    <p className="text-sm text-gray-600">
                      Use fingerprint or face recognition to sign in quickly and securely
                    </p>
                    {user.biometricEnabled && (
                      <div className="flex items-center gap-2 mt-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-600 font-medium">Enabled</span>
                      </div>
                    )}
                    {!user.emailVerified && (
                      <p className="text-xs text-orange-600 mt-2">
                        Email verification required
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  variant={user.biometricEnabled ? 'outline' : 'default'}
                  onClick={user.biometricEnabled ? handleBiometricDisable : handleBiometricEnable}
                  disabled={!user.emailVerified}
                  className={!user.biometricEnabled && user.emailVerified ? 'bg-blue-500 hover:bg-blue-600' : ''}
                >
                  {user.biometricEnabled ? 'Disable' : 'Enable'}
                </Button>
              </div>
            </Card>
          )}

          {/* Passkeys (V7) */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Key className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Passkeys (WebAuthn)</h3>
                  <p className="text-sm text-gray-600">
                    Passwordless authentication using biometrics or security keys
                  </p>
                  <Badge className="mt-2 bg-purple-100 text-purple-700 border-purple-200">
                    Version 7
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              {passkeys.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No passkeys configured
                </p>
              ) : (
                passkeys.map((passkey) => (
                  <div key={passkey.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{passkey.name}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span>Created {formatTimestamp(passkey.createdAt)}</span>
                        <span>•</span>
                        <span>Last used {formatTimestamp(passkey.lastUsed)}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemovePasskey(passkey.id)}
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Passkey name (e.g., My MacBook)"
                value={newPasskeyName}
                onChange={(e) => setNewPasskeyName(e.target.value)}
              />
              <Button onClick={handleAddPasskey} className="bg-purple-500 hover:bg-purple-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Passkey
              </Button>
            </div>
          </Card>

          {/* Security Keys (V7) */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Scan className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Hardware Security Keys</h3>
                  <p className="text-sm text-gray-600">
                    Use physical security keys like YubiKey for authentication
                  </p>
                  <Badge className="mt-2 bg-green-100 text-green-700 border-green-200">
                    Version 7
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              {securityKeys.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No security keys registered
                </p>
              ) : (
                securityKeys.map((key) => (
                  <div key={key.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{key.name}</p>
                        <Badge variant="outline" className="text-xs">
                          {key.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span>Added {formatTimestamp(key.addedDate)}</span>
                        <span>•</span>
                        <span>Last used {formatTimestamp(key.lastUsed)}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveSecurityKey(key.id)}
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <Input
                placeholder="Security key name"
                value={newSecurityKeyName}
                onChange={(e) => setNewSecurityKeyName(e.target.value)}
                className="md:col-span-1"
              />
              <Select value={securityKeyType} onValueChange={(v: any) => setSecurityKeyType(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yubikey">YubiKey</SelectItem>
                  <SelectItem value="fido2">FIDO2</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleAddSecurityKey} className="bg-green-500 hover:bg-green-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Key
              </Button>
            </div>
          </Card>

          {/* Active Sessions */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Monitor className="w-6 h-6 text-gray-700" />
              <div>
                <h3 className="font-semibold text-lg">Active Sessions</h3>
                <p className="text-sm text-gray-600">
                  Manage devices where you're currently signed in
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {activeSessions.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No active sessions found
                </p>
              ) : (
                activeSessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-start justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-gray-100 rounded">
                        <Monitor className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">
                            {session.browser} on {session.device}
                          </h4>
                          {session.isCurrent && (
                            <Badge className="bg-green-100 text-green-700">
                              Current
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {session.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatTimestamp(session.lastActive)}
                          </div>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">IP: {session.ipAddress}</p>
                      </div>
                    </div>
                    {!session.isCurrent && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRemoveSession(session.id)}
                        className="text-red-600 hover:bg-red-50"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Login History */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <History className="w-6 h-6 text-gray-700" />
              <div>
                <h3 className="font-semibold text-lg">Login History</h3>
                <p className="text-sm text-gray-600">Recent account access activity</p>
              </div>
            </div>

            <div className="space-y-2">
              {loginHistory.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No login history available
                </p>
              ) : (
                loginHistory.slice(0, 10).map((attempt, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded ${
                          attempt.success
                            ? 'bg-green-100 text-green-600'
                            : 'bg-red-100 text-red-600'
                        }`}
                      >
                        {attempt.success ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <X className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium">
                          {attempt.success ? 'Successful login' : 'Failed login attempt'}
                        </p>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                          <span>{attempt.device}</span>
                          <span>•</span>
                          <span>{attempt.location}</span>
                          <span>•</span>
                          <span>{attempt.ipAddress}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">
                      {formatTimestamp(attempt.timestamp)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </Card>
        </TabsContent>

        {/* Devices Tab (V5) */}
        <TabsContent value="devices" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-100 rounded-lg">
                  <ShieldCheck className="w-6 h-6 text-cyan-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Trusted Devices</h3>
                  <p className="text-sm text-gray-600">
                    Devices that you trust for quick authentication
                  </p>
                  <Badge className="mt-2 bg-cyan-100 text-cyan-700 border-cyan-200">
                    Version 5
                  </Badge>
                </div>
              </div>
              <Dialog open={showAddDevice} onOpenChange={setShowAddDevice}>
                <DialogTrigger asChild>
                  <Button className="bg-cyan-500 hover:bg-cyan-600">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Device
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Trusted Device</DialogTitle>
                    <DialogDescription>
                      Add this device to your trusted devices for faster authentication.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="deviceName">Device Name</Label>
                      <Input
                        id="deviceName"
                        placeholder="e.g., My MacBook Pro"
                        value={newDeviceName}
                        onChange={(e) => setNewDeviceName(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-2 justify-end">
                      <Button variant="outline" onClick={() => setShowAddDevice(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddTrustedDevice} className="bg-cyan-500 hover:bg-cyan-600">
                        Add Device
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3">
              {trustedDevices.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No trusted devices configured
                </p>
              ) : (
                trustedDevices.map((device) => (
                  <div key={device.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-cyan-100 rounded">
                        <Monitor className="w-5 h-5 text-cyan-600" />
                      </div>
                      <div>
                        <p className="font-medium">{device.name}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                          <span>{device.deviceType}</span>
                          <span>•</span>
                          <span>{device.browser}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                          <span>Added {formatTimestamp(device.addedDate)}</span>
                          <span>•</span>
                          <span>Last used {formatTimestamp(device.lastUsed)}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveTrustedDevice(device.id)}
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Recovery Options (V5) */}
          <Card className="p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <Mail className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Account Recovery</h3>
                <p className="text-sm text-gray-600">
                  Add backup methods to recover your account if you lose access
                </p>
                <Badge className="mt-2 bg-amber-100 text-amber-700 border-amber-200">
                  Version 5
                </Badge>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              {recoveryOptions.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No recovery options configured
                </p>
              ) : (
                recoveryOptions.map((option, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium">{option.value}</p>
                        <p className="text-xs text-gray-500">{option.type}</p>
                      </div>
                      {option.verified && (
                        <Badge className="bg-green-100 text-green-700">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        security.removeRecoveryOption(option.type);
                        setRecoveryOptions(security.getRecoveryOptions());
                        toast.success('Recovery option removed');
                      }}
                      className="text-red-600 hover:bg-red-50"
                    >
                      Remove
                    </Button>
                  </div>
                ))
              )}
            </div>

            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Recovery email address"
                value={newRecoveryEmail}
                onChange={(e) => setNewRecoveryEmail(e.target.value)}
              />
              <Button onClick={handleAddRecoveryEmail} className="bg-amber-500 hover:bg-amber-600">
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Notifications Tab (V5) */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <Bell className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Security Notifications</h3>
                  <p className="text-sm text-gray-600">
                    Alerts about important security events on your account
                  </p>
                  <Badge className="mt-2 bg-indigo-100 text-indigo-700 border-indigo-200">
                    Version 5
                  </Badge>
                </div>
              </div>
              {notifications.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClearNotifications}
                >
                  Clear All
                </Button>
              )}
            </div>

            <div className="space-y-2">
              {notifications.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No notifications
                </p>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      !notification.read ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => handleMarkNotificationRead(notification.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={getSeverityColor(notification.severity)}>
                            {notification.severity}
                          </Badge>
                          <span className="font-medium">{notification.title}</span>
                          {!notification.read && (
                            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                          )}
                        </div>
                        <p className="text-sm text-gray-700">{notification.message}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatTimestamp(notification.timestamp)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </TabsContent>

        {/* Privacy Tab (V6) */}
        <TabsContent value="privacy" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-violet-100 rounded-lg">
                <Eye className="w-6 h-6 text-violet-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Privacy Settings</h3>
                <p className="text-sm text-gray-600">
                  Control who can see your information and activity
                </p>
                <Badge className="mt-2 bg-violet-100 text-violet-700 border-violet-200">
                  Version 6
                </Badge>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Profile Visibility</h4>
                  <p className="text-sm text-gray-600">Who can view your profile</p>
                </div>
                <Select
                  value={privacySettings.profileVisibility}
                  onValueChange={(v) => handlePrivacyUpdate('profileVisibility', v)}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="matches_only">Matches Only</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Show Online Status</h4>
                  <p className="text-sm text-gray-600">Let others see when you're online</p>
                </div>
                <Switch
                  checked={privacySettings.showOnlineStatus}
                  onCheckedChange={(v) => handlePrivacyUpdate('showOnlineStatus', v)}
                />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Show Last Seen</h4>
                  <p className="text-sm text-gray-600">Display when you were last active</p>
                </div>
                <Switch
                  checked={privacySettings.showLastSeen}
                  onCheckedChange={(v) => handlePrivacyUpdate('showLastSeen', v)}
                />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Allow Messages From</h4>
                  <p className="text-sm text-gray-600">Who can send you messages</p>
                </div>
                <Select
                  value={privacySettings.allowMessages}
                  onValueChange={(v) => handlePrivacyUpdate('allowMessages', v)}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="everyone">Everyone</SelectItem>
                    <SelectItem value="matches_only">Matches Only</SelectItem>
                    <SelectItem value="no_one">No One</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Show Location</h4>
                  <p className="text-sm text-gray-600">Display your location on your profile</p>
                </div>
                <Switch
                  checked={privacySettings.showLocation}
                  onCheckedChange={(v) => handlePrivacyUpdate('showLocation', v)}
                />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Show Age</h4>
                  <p className="text-sm text-gray-600">Display your age on your profile</p>
                </div>
                <Switch
                  checked={privacySettings.showAge}
                  onCheckedChange={(v) => handlePrivacyUpdate('showAge', v)}
                />
              </div>
            </div>
          </Card>

          {/* Suspicious Activity (V6) */}
          <Card className="p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-red-100 rounded-lg">
                <ShieldAlert className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Suspicious Activity Monitor</h3>
                <p className="text-sm text-gray-600">
                  AI-powered detection of unusual account activity
                </p>
                <Badge className="mt-2 bg-red-100 text-red-700 border-red-200">
                  Version 6
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              {suspiciousActivities.length === 0 ? (
                <div className="text-center py-8">
                  <ShieldCheck className="w-12 h-12 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">No suspicious activity detected</p>
                </div>
              ) : (
                suspiciousActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className={`p-4 border rounded-lg ${
                      !activity.resolved ? 'border-red-200 bg-red-50' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={getRiskLevelColor(activity.riskLevel) + ' text-white'}>
                            {activity.riskLevel.toUpperCase()}
                          </Badge>
                          <span className="font-medium">{activity.type}</span>
                          {activity.resolved && (
                            <Badge className="bg-gray-200 text-gray-700">
                              Resolved
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-700">{activity.description}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatTimestamp(activity.timestamp)}
                        </p>
                      </div>
                      {!activity.resolved && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleResolveSuspicious(activity.id)}
                        >
                          Mark Resolved
                        </Button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </TabsContent>

        {/* Advanced Tab (V7) */}
        <TabsContent value="advanced" className="space-y-6">
          {/* Backup Codes */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <Key className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Backup Codes</h3>
                  <p className="text-sm text-gray-600">
                    One-time codes for account recovery when you lose access to 2FA
                  </p>
                  <Badge className="mt-2 bg-orange-100 text-orange-700 border-orange-200">
                    Version 7
                  </Badge>
                </div>
              </div>
              <Button onClick={handleGenerateBackupCodes} className="bg-orange-500 hover:bg-orange-600">
                <RefreshCw className="w-4 h-4 mr-2" />
                Generate New
              </Button>
            </div>

            {backupCodes.length > 0 && showBackupCodes && (
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-3 mb-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-900 mb-1">
                        Save Your Backup Codes
                      </h4>
                      <p className="text-sm text-yellow-700">
                        Each code can only be used once. Store them in a safe place.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {backupCodes.map((codeObj, idx) => (
                      <div
                        key={idx}
                        className={`font-mono text-sm p-2 rounded text-center ${
                          codeObj.used
                            ? 'bg-gray-200 text-gray-500 line-through'
                            : 'bg-white border border-yellow-300'
                        }`}
                      >
                        {codeObj.code}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCopyBackupCodes}
                      className="flex-1"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy All Codes
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const codesText = backupCodes.map(c => c.code).join('\n');
                        const blob = new Blob([codesText], { type: 'text/plain' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'connectheart-backup-codes.txt';
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                        toast.success('Backup codes downloaded!');
                      }}
                      className="flex-1"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>

                <p className="text-xs text-gray-500">
                  {backupCodes.filter(c => !c.used).length} of {backupCodes.length} codes remaining
                </p>
              </div>
            )}

            {backupCodes.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">
                No backup codes generated yet
              </p>
            )}
          </Card>

          {/* Data Export (V7) */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Download className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Export Your Data</h3>
                  <p className="text-sm text-gray-600">
                    Download a copy of all your account data (GDPR compliant)
                  </p>
                  <Badge className="mt-2 bg-blue-100 text-blue-700 border-blue-200">
                    Version 7
                  </Badge>
                </div>
              </div>
              <Button onClick={handleExportData} variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-sm mb-2">What's included:</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  Profile information and photos
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  Login history and security logs
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  Privacy settings and preferences
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  Activity timeline
                </li>
              </ul>
            </div>
          </Card>

          {/* Account Deletion (V7) */}
          <Card className="p-6 border-2 border-red-200">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-100 rounded-lg">
                <UserX className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1 text-red-900">Delete Account</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Permanently delete your account and all associated data. This action cannot be undone.
                </p>
                <Badge className="mb-4 bg-red-100 text-red-700 border-red-200">
                  Version 7
                </Badge>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete My Account
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your
                        account and remove all your data from our servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handleDeleteAccount}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        Yes, Delete My Account
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Activity Tab (V6) */}
        <TabsContent value="activity" className="space-y-6">
          {/* Activity Log */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Activity className="w-6 h-6 text-gray-700" />
              <div>
                <h3 className="font-semibold text-lg">Activity Timeline</h3>
                <p className="text-sm text-gray-600">
                  Complete history of actions performed on your account
                </p>
                <Badge className="mt-2 bg-gray-200 text-gray-700">
                  Version 6
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              {activityLog.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No activity recorded yet
                </p>
              ) : (
                activityLog.slice(0, 20).map((activity) => (
                  <div
                    key={activity.id}
                    className={`flex items-start justify-between p-3 border rounded-lg ${
                      activity.suspicious ? 'border-red-200 bg-red-50' : ''
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{activity.action}</span>
                        {activity.suspicious && (
                          <Badge className="bg-red-100 text-red-700">
                            Suspicious
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-700">{activity.details}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                        <span>{activity.location}</span>
                        <span>•</span>
                        <span>{activity.ipAddress}</span>
                        <span>•</span>
                        <span>{formatTimestamp(activity.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Audit Log (V7) */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <History className="w-6 h-6 text-gray-700" />
              <div>
                <h3 className="font-semibold text-lg">Security Audit Log</h3>
                <p className="text-sm text-gray-600">
                  Detailed security events and configuration changes
                </p>
                <Badge className="mt-2 bg-gray-200 text-gray-700">
                  Version 7
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              {auditLog.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No audit entries found
                </p>
              ) : (
                auditLog.slice(0, 15).map((entry) => (
                  <div
                    key={entry.id}
                    className="p-3 border rounded-lg"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="font-medium text-sm">{entry.action}</span>
                        <p className="text-sm text-gray-700 mt-0.5">{entry.details}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                          <span>{entry.ipAddress}</span>
                          <span>•</span>
                          <span>{formatTimestamp(entry.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Security Tips */}
      <Card className="p-6 bg-gradient-to-br from-pink-50 to-purple-50 border-pink-200">
        <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
          <Shield className="w-5 h-5 text-pink-600" />
          Security Best Practices
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex items-start gap-2">
              <span className="text-pink-500 mt-0.5">✓</span>
              <span>Enable two-factor authentication for maximum protection</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-pink-500 mt-0.5">✓</span>
              <span>Use passkeys for passwordless authentication</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-pink-500 mt-0.5">✓</span>
              <span>Add trusted devices for quick access</span>
            </div>
          </div>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex items-start gap-2">
              <span className="text-pink-500 mt-0.5">✓</span>
              <span>Review your activity log regularly</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-pink-500 mt-0.5">✓</span>
              <span>Keep backup codes in a secure location</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-pink-500 mt-0.5">✓</span>
              <span>Set up recovery options in case you lose access</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
