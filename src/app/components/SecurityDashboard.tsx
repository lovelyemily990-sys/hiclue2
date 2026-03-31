import { useEffect, useState } from 'react';
import { Shield, Key, Smartphone, Activity, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { apiCall } from '../utils/supabase-client';

interface SecurityData {
  trustedDevices: any[];
  loginHistory: any[];
  activeSessions: any[];
  passkeys: any[];
  securityKeys: any[];
  backupCodes: any[];
  auditLog: any[];
  privacySettings: any;
}

export function SecurityDashboard() {
  const [securityData, setSecurityData] = useState<SecurityData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [securityScore, setSecurityScore] = useState(0);

  useEffect(() => {
    loadSecurityData();
  }, []);

  const loadSecurityData = async () => {
    try {
      const response = await apiCall('/security/data');

      if (response.success) {
        setSecurityData(response.data);
        calculateSecurityScore(response.data);
      }
    } catch (error) {
      console.error('Failed to load security data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const calculateSecurityScore = (data: SecurityData) => {
    let score = 50; // Base score

    // Add points for security features
    if (data.passkeys?.length > 0) score += 15;
    if (data.securityKeys?.length > 0) score += 15;
    if (data.trustedDevices?.length > 0) score += 10;
    if (data.backupCodes?.length > 0) score += 10;

    setSecurityScore(Math.min(score, 100));
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-8 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </Card>
    );
  }

  if (!securityData) {
    return (
      <Card className="p-6 text-center text-gray-500">
        Failed to load security data
      </Card>
    );
  }

  const getScoreColor = () => {
    if (securityScore >= 80) return 'text-green-600';
    if (securityScore >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = () => {
    if (securityScore >= 80) return 'Excellent';
    if (securityScore >= 60) return 'Good';
    return 'Needs Improvement';
  };

  return (
    <div className="space-y-6">
      {/* Security Score */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Security Score</h3>
          <Badge variant={securityScore >= 80 ? 'default' : 'secondary'}>
            {getScoreBadge()}
          </Badge>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  securityScore >= 80
                    ? 'bg-green-500'
                    : securityScore >= 60
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${securityScore}%` }}
              />
            </div>
          </div>
          <span className={`text-3xl font-bold ${getScoreColor()}`}>
            {securityScore}
          </span>
        </div>

        <p className="mt-4 text-sm text-gray-600">
          Your account security is {getScoreBadge().toLowerCase()}.
          {securityScore < 80 && ' Add more security features to improve your score.'}
        </p>
      </Card>

      {/* Security Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <Key className="w-5 h-5 text-blue-600" />
            <h4 className="font-semibold">Passkeys</h4>
          </div>
          <p className="text-2xl font-bold">{securityData.passkeys?.length || 0}</p>
          <p className="text-xs text-gray-500 mt-1">
            {securityData.passkeys?.length > 0 ? 'Active' : 'Not configured'}
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-5 h-5 text-green-600" />
            <h4 className="font-semibold">Security Keys</h4>
          </div>
          <p className="text-2xl font-bold">{securityData.securityKeys?.length || 0}</p>
          <p className="text-xs text-gray-500 mt-1">
            {securityData.securityKeys?.length > 0 ? 'Active' : 'Not configured'}
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <Smartphone className="w-5 h-5 text-purple-600" />
            <h4 className="font-semibold">Trusted Devices</h4>
          </div>
          <p className="text-2xl font-bold">{securityData.trustedDevices?.length || 0}</p>
          <p className="text-xs text-gray-500 mt-1">
            {securityData.trustedDevices?.length > 0 ? 'Configured' : 'None added'}
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-5 h-5 text-orange-600" />
            <h4 className="font-semibold">Active Sessions</h4>
          </div>
          <p className="text-2xl font-bold">{securityData.activeSessions?.length || 1}</p>
          <p className="text-xs text-gray-500 mt-1">Current devices</p>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Recent Login Activity
        </h3>

        {securityData.loginHistory?.length > 0 ? (
          <div className="space-y-3">
            {securityData.loginHistory.slice(0, 5).map((login: any, index: number) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
              >
                {login.success ? (
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">
                    {login.success ? 'Successful login' : 'Failed login attempt'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(login.timestamp).toLocaleString()} • {login.ipAddress}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center py-8">
            No recent login activity
          </p>
        )}
      </Card>

      {/* Audit Log */}
      {securityData.auditLog?.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Security Audit Log
          </h3>

          <div className="space-y-2">
            {securityData.auditLog.slice(0, 10).map((log: any) => (
              <div
                key={log.id}
                className="flex items-start gap-3 p-3 border-l-2 border-blue-500 bg-blue-50"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium">{log.details}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(log.timestamp).toLocaleString()} • {log.ipAddress}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
