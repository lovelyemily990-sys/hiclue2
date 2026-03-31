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
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { toast } from 'sonner';

export function SecuritySettings() {
  const { user, enable2FA, disable2FA, enableBiometric, disableBiometric, verifyEmail, resendVerificationEmail } = useAuth();
  const [show2FASetup, setShow2FASetup] = useState(false);
  const [backupCode, setBackupCode] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [showEmailVerification, setShowEmailVerification] = useState(false);
  const [loginHistory, setLoginHistory] = useState(security.getLoginHistory());
  const [activeSessions, setActiveSessions] = useState(security.getActiveSessions());
  const [biometricAvailable] = useState(security.isBiometricAvailable());

  useEffect(() => {
    // Refresh data
    setLoginHistory(security.getLoginHistory());
    setActiveSessions(security.getActiveSessions());
  }, []);

  const handle2FAEnable = () => {
    const code = enable2FA();
    setBackupCode(code);
    setShow2FASetup(true);
    toast.success('Two-factor authentication enabled!');
  };

  const handle2FADisable = () => {
    disable2FA();
    setShow2FASetup(false);
    toast.success('Two-factor authentication disabled');
  };

  const handleBiometricEnable = () => {
    if (!user?.emailVerified) {
      toast.error('Please verify your email first');
      return;
    }
    enableBiometric();
    toast.success('Biometric authentication enabled!');
  };

  const handleBiometricDisable = () => {
    disableBiometric();
    toast.success('Biometric authentication disabled');
  };

  const handleVerifyEmail = () => {
    if (verifyEmail(verificationCode)) {
      toast.success('Email verified successfully!');
      setShowEmailVerification(false);
      setVerificationCode('');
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

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Shield className="w-8 h-8 text-pink-500" />
        <div>
          <h1 className="text-2xl font-bold">Security Settings</h1>
          <p className="text-gray-600">Manage your account security and authentication</p>
        </div>
      </div>

      {/* Email Verification */}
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
                Add an extra layer of security to your account with 2FA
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
                  Use fingerprint or face recognition to sign in quickly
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
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                          Current
                        </span>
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

      {/* Security Tips */}
      <Card className="p-6 bg-gradient-to-br from-pink-50 to-purple-50 border-pink-200">
        <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
          <Shield className="w-5 h-5 text-pink-600" />
          Security Tips
        </h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-pink-500 mt-0.5">•</span>
            <span>
              Enable two-factor authentication for maximum account protection
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-pink-500 mt-0.5">•</span>
            <span>Use a strong, unique password that you don't use elsewhere</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-pink-500 mt-0.5">•</span>
            <span>
              Regularly review your active sessions and remove any you don't recognize
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-pink-500 mt-0.5">•</span>
            <span>Never share your password or 2FA codes with anyone</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
