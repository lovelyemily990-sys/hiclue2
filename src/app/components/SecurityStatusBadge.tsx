import { useAuth } from '../contexts/AuthContext';
import { Shield, Check, AlertCircle } from 'lucide-react';

export function SecurityStatusBadge() {
  const { user } = useAuth();

  if (!user) return null;

  // Calculate security score
  let score = 0;
  let maxScore = 3;

  if (user.emailVerified) score++;
  if (user.twoFactorEnabled) score++;
  if (user.biometricEnabled) score++;

  const percentage = Math.round((score / maxScore) * 100);

  let status: 'excellent' | 'good' | 'needs-improvement';
  let color: string;
  let bgColor: string;
  let textColor: string;
  let icon: any;

  if (percentage === 100) {
    status = 'excellent';
    color = 'green';
    bgColor = 'bg-green-100';
    textColor = 'text-green-700';
    icon = Check;
  } else if (percentage >= 66) {
    status = 'good';
    color = 'blue';
    bgColor = 'bg-blue-100';
    textColor = 'text-blue-700';
    icon = Shield;
  } else {
    status = 'needs-improvement';
    color = 'orange';
    bgColor = 'bg-orange-100';
    textColor = 'text-orange-700';
    icon = AlertCircle;
  }

  const Icon = icon;

  const getStatusText = () => {
    if (status === 'excellent') return 'Excellent Security';
    if (status === 'good') return 'Good Security';
    return 'Security Setup Needed';
  };

  const getRecommendation = () => {
    const missing = [];
    if (!user.emailVerified) missing.push('Verify email');
    if (!user.twoFactorEnabled) missing.push('Enable 2FA');
    if (!user.biometricEnabled) missing.push('Enable biometrics');

    if (missing.length === 0) {
      return 'Your account is fully secured!';
    }
    return `Enable: ${missing.join(', ')}`;
  };

  return (
    <div className={`${bgColor} rounded-lg p-4 border-2 border-${color}-200`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 ${bgColor} rounded-full`}>
          <Icon className={`w-5 h-5 ${textColor}`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className={`font-semibold ${textColor}`}>{getStatusText()}</h3>
            <span className={`text-sm font-medium ${textColor}`}>{percentage}%</span>
          </div>

          {/* Progress Bar */}
          <div className="h-2 bg-white rounded-full overflow-hidden mb-2">
            <div
              className={`h-full ${
                color === 'green'
                  ? 'bg-green-500'
                  : color === 'blue'
                  ? 'bg-blue-500'
                  : 'bg-orange-500'
              } transition-all duration-300`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className={`text-sm ${textColor}`}>{getRecommendation()}</p>

          {/* Security Features List */}
          <div className="mt-3 space-y-1">
            <div className="flex items-center gap-2 text-sm">
              {user.emailVerified ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-gray-400" />
              )}
              <span className={user.emailVerified ? 'text-green-700' : 'text-gray-600'}>
                Email Verified
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              {user.twoFactorEnabled ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-gray-400" />
              )}
              <span className={user.twoFactorEnabled ? 'text-green-700' : 'text-gray-600'}>
                Two-Factor Authentication
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              {user.biometricEnabled ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-gray-400" />
              )}
              <span className={user.biometricEnabled ? 'text-green-700' : 'text-gray-600'}>
                Biometric Authentication
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
