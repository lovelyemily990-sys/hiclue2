import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, XCircle, Sparkles, Building2, Shield, Key } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface Feature {
  name: string;
  basic: boolean;
  v10: boolean;
  v11: boolean;
}

export function OAuthVersionComparison({ onSelectVersion }: { onSelectVersion: (version: string) => void }) {
  const features: Feature[] = [
    { name: 'Google OAuth', basic: true, v10: true, v11: true },
    { name: 'Facebook OAuth', basic: true, v10: true, v11: true },
    { name: 'Apple OAuth', basic: true, v10: true, v11: true },
    { name: 'LinkedIn Integration', basic: false, v10: true, v11: true },
    { name: 'Twitter/X Integration', basic: false, v10: true, v11: true },
    { name: 'GitHub Integration', basic: false, v10: true, v11: true },
    { name: 'Microsoft Integration', basic: false, v10: true, v11: true },
    { name: 'Profile Data Syncing', basic: false, v10: true, v11: true },
    { name: 'Auto-Import Social Data', basic: false, v10: true, v11: true },
    { name: 'Multiple Account Linking', basic: false, v10: true, v11: true },
    { name: 'Token Management', basic: false, v10: false, v11: true },
    { name: 'Token Auto-Refresh', basic: false, v10: false, v11: true },
    { name: 'SSO / SAML Support', basic: false, v10: false, v11: true },
    { name: 'OAuth MFA', basic: false, v10: false, v11: true },
    { name: 'Permission Scopes', basic: false, v10: false, v11: true },
    { name: 'Enterprise Security', basic: false, v10: false, v11: true },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">OAuth Feature Comparison</h2>
        <p className="text-gray-600">Choose the authentication level that fits your needs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Basic OAuth */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
        >
          <Card className="p-6 h-full flex flex-col">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Key className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Basic OAuth</h3>
              <p className="text-gray-600 text-sm mb-4">Essential social login</p>
              <Badge className="bg-blue-100 text-blue-700">Version 8-9</Badge>
            </div>

            <div className="space-y-3 mb-6 flex-1">
              {features.slice(0, 3).map((feature) => (
                <div key={feature.name} className="flex items-center gap-2">
                  {feature.basic ? (
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-gray-300 flex-shrink-0" />
                  )}
                  <span className="text-sm text-gray-700">{feature.name}</span>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              onClick={() => onSelectVersion('oauth-setup')}
              className="w-full"
            >
              Configure Basic
            </Button>
          </Card>
        </motion.div>

        {/* OAuth V10 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 h-full flex flex-col border-2 border-purple-200 shadow-lg relative">
            <div className="absolute -top-3 right-4">
              <Badge className="bg-purple-600 text-white">Popular</Badge>
            </div>

            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">OAuth V10</h3>
              <p className="text-gray-600 text-sm mb-4">Advanced social integration</p>
              <Badge className="bg-purple-100 text-purple-700">Version 10</Badge>
            </div>

            <div className="space-y-3 mb-6 flex-1">
              {features.slice(0, 10).map((feature) => (
                <div key={feature.name} className="flex items-center gap-2">
                  {feature.v10 ? (
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-gray-300 flex-shrink-0" />
                  )}
                  <span className="text-sm text-gray-700">{feature.name}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={() => onSelectVersion('oauth-v10')}
              className="w-full bg-purple-600 hover:bg-purple-700"
            >
              Use OAuth V10
            </Button>
          </Card>
        </motion.div>

        {/* OAuth V11 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 h-full flex flex-col bg-gradient-to-br from-indigo-50 to-purple-50">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">OAuth V11</h3>
              <p className="text-gray-600 text-sm mb-4">Enterprise-grade security</p>
              <Badge className="bg-indigo-100 text-indigo-700">Version 11</Badge>
            </div>

            <div className="space-y-3 mb-6 flex-1">
              {features.map((feature) => (
                <div key={feature.name} className="flex items-center gap-2">
                  {feature.v11 ? (
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-gray-300 flex-shrink-0" />
                  )}
                  <span className="text-sm text-gray-700">{feature.name}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={() => onSelectVersion('oauth-v11')}
              className="w-full bg-indigo-600 hover:bg-indigo-700"
            >
              Use OAuth V11
            </Button>
          </Card>
        </motion.div>
      </div>

      {/* Feature Summary */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-start gap-4">
          <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">All versions include:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• End-to-end encryption for all authentication data</li>
              <li>• Secure token storage and management</li>
              <li>• GDPR compliance and data privacy controls</li>
              <li>• Real-time security monitoring</li>
              <li>• Account recovery and backup options</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
