import React from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle,
  ArrowRight,
  Shield,
  Sparkles,
  Building2,
  Key,
  Zap,
  Lock,
  Globe,
  Users,
  Activity,
  GitCompare,
  Heart
} from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

interface OAuthWelcomeGuideProps {
  onNavigate: (tab: string) => void;
}

export function OAuthWelcomeGuide({ onNavigate }: OAuthWelcomeGuideProps) {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="p-8 bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 text-white border-0">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">🎉 OAuth Providers V10 & V11 Ready!</h1>
            <p className="text-xl text-white/90 mb-6">
              Your dating app now includes enterprise-grade OAuth authentication with
              advanced social integration and security features.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => onNavigate('oauth-compare')}
                className="bg-white text-purple-600 hover:bg-gray-100"
              >
                <GitCompare className="w-4 h-4 mr-2" />
                Compare Versions
              </Button>
              <Button
                onClick={() => onNavigate('oauth-demo')}
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Activity className="w-4 h-4 mr-2" />
                Test Features
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="p-4 bg-purple-50 border-purple-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-900">V10</div>
                <div className="text-xs text-purple-700">Social Integration</div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="p-4 bg-indigo-50 border-indigo-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <Building2 className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-indigo-900">V11</div>
                <div className="text-xs text-indigo-700">Enterprise Security</div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="p-4 bg-green-50 border-green-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-green-900">7+</div>
                <div className="text-xs text-green-700">OAuth Providers</div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-900">100%</div>
                <div className="text-xs text-blue-700">Encrypted</div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* What's New */}
      <Card className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Zap className="w-6 h-6 text-yellow-500" />
          What's New in OAuth V10 & V11
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* OAuth V10 Features */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-lg text-gray-900">OAuth V10 Features</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Multi-Provider Integration</p>
                  <p className="text-sm text-gray-600">Google, Facebook, Apple, LinkedIn, Twitter, GitHub, Microsoft</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Profile Data Syncing</p>
                  <p className="text-sm text-gray-600">Auto-sync bio, location, interests, and profile pictures</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Smart Import</p>
                  <p className="text-sm text-gray-600">Selective or bulk data import from social accounts</p>
                </div>
              </li>
            </ul>
          </div>

          {/* OAuth V11 Features */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-600" />
              <h3 className="font-semibold text-lg text-gray-900">OAuth V11 Features</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Enterprise SSO/SAML</p>
                  <p className="text-sm text-gray-600">Single Sign-On with SAML 2.0 support</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Token Lifecycle Management</p>
                  <p className="text-sm text-gray-600">Auto-refresh, revocation, and expiry monitoring</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Advanced MFA & Permissions</p>
                  <p className="text-sm text-gray-600">OAuth-based MFA and granular permission scopes</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('oauth-v10')}>
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Configure OAuth V10</h3>
            <p className="text-sm text-gray-600">Set up social media integrations</p>
            <Button className="w-full bg-purple-600 hover:bg-purple-700">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('oauth-v11')}>
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
              <Building2 className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Configure OAuth V11</h3>
            <p className="text-sm text-gray-600">Enterprise security & SSO</p>
            <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('oauth-demo')}>
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Test OAuth Features</h3>
            <p className="text-sm text-gray-600">Run integration tests</p>
            <Button className="w-full bg-red-600 hover:bg-red-700">
              Try Demo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>
      </div>

      {/* Security Notice */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <div className="flex items-start gap-4">
          <Lock className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-green-900 mb-2">🔒 Security & Privacy Guaranteed</h3>
            <p className="text-sm text-gray-700 mb-3">
              All OAuth implementations include:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-600" />
                <span>End-to-end encryption</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-green-600" />
                <span>Secure token storage</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-green-600" />
                <span>GDPR compliance</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-600" />
                <span>Real-time monitoring</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Integration Status */}
      <Card className="p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Integration Status</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-gray-700">OAuth V10 Components</span>
            </div>
            <Badge className="bg-green-100 text-green-700">Installed</Badge>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-gray-700">OAuth V11 Components</span>
            </div>
            <Badge className="bg-green-100 text-green-700">Installed</Badge>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-gray-700">Security Encryption</span>
            </div>
            <Badge className="bg-green-100 text-green-700">Active</Badge>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-gray-700">Supabase Backend</span>
            </div>
            <Badge className="bg-green-100 text-green-700">Connected</Badge>
          </div>
        </div>
      </Card>

      {/* Documentation Link */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <Key className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">Need Help Getting Started?</h4>
            <p className="text-sm text-gray-700 mb-3">
              Check out the OAuth Setup Helper to configure your providers in Supabase Dashboard.
            </p>
            <Button
              onClick={() => onNavigate('oauth-setup')}
              variant="outline"
              className="border-blue-300 text-blue-700 hover:bg-blue-100"
            >
              Open Setup Helper
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
