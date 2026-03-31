import { useState } from 'react';
import { Bell, Lock, Globe, Heart, UserX, HelpCircle, Shield, ArrowRight, Activity, Key, Sparkles, Building2, GitCompare } from 'lucide-react';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { SecuritySettings } from './SecuritySettings';
import { SecuritySettingsEnhanced } from './SecuritySettingsEnhanced';
import { SecurityDashboard } from './SecurityDashboard';
import OAuthTestPanel from './OAuthTestPanel';
import { OAuthV10 } from './OAuthV10';
import { OAuthV11 } from './OAuthV11';
import { OAuthVersionComparison } from './OAuthVersionComparison';
import { OAuthDemoPanel } from './OAuthDemoPanel';
import { OAuthWelcomeGuide } from './OAuthWelcomeGuide';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

type SettingsTab = 'general' | 'security' | 'security-enhanced' | 'security-dashboard' | 'oauth-setup' | 'oauth-v10' | 'oauth-v11' | 'oauth-compare' | 'oauth-demo';

export function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('oauth-compare');

  return (
    <div className="min-h-full bg-gray-50 md:ml-64">
      <div className="max-w-3xl mx-auto p-4 md:p-6">
        <h1 className="text-3xl font-bold mb-6">Settings</h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b overflow-x-auto">
          <button
            onClick={() => setActiveTab('oauth-compare')}
            className={`px-4 py-2 font-medium transition-colors relative flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'oauth-compare'
                ? 'text-pink-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <GitCompare className="w-4 h-4" />
            OAuth Comparison
            <Badge className="ml-1 bg-blue-100 text-blue-700 text-xs">Start Here</Badge>
            {activeTab === 'oauth-compare' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('general')}
            className={`px-4 py-2 font-medium transition-colors relative whitespace-nowrap ${
              activeTab === 'general'
                ? 'text-pink-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            General
            {activeTab === 'general' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2 font-medium transition-colors relative flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'security'
                ? 'text-pink-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Shield className="w-4 h-4" />
            Security V4
            {activeTab === 'security' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('security-enhanced')}
            className={`px-4 py-2 font-medium transition-colors relative flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'security-enhanced'
                ? 'text-pink-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Shield className="w-4 h-4" />
            Security V5-7
            <Badge className="ml-1 bg-pink-100 text-pink-700 text-xs">New</Badge>
            {activeTab === 'security-enhanced' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('security-dashboard')}
            className={`px-4 py-2 font-medium transition-colors relative flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'security-dashboard'
                ? 'text-pink-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Activity className="w-4 h-4" />
            Real-Time Dashboard
            <Badge className="ml-1 bg-green-100 text-green-700 text-xs">Live</Badge>
            {activeTab === 'security-dashboard' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('oauth-setup')}
            className={`px-4 py-2 font-medium transition-colors relative flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'oauth-setup'
                ? 'text-pink-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Key className="w-4 h-4" />
            OAuth Setup
            <Badge className="ml-1 bg-yellow-100 text-yellow-700 text-xs">Helper</Badge>
            {activeTab === 'oauth-setup' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('oauth-v10')}
            className={`px-4 py-2 font-medium transition-colors relative flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'oauth-v10'
                ? 'text-pink-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            OAuth V10
            <Badge className="ml-1 bg-purple-100 text-purple-700 text-xs">Social</Badge>
            {activeTab === 'oauth-v10' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('oauth-v11')}
            className={`px-4 py-2 font-medium transition-colors relative flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'oauth-v11'
                ? 'text-pink-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Building2 className="w-4 h-4" />
            OAuth V11
            <Badge className="ml-1 bg-indigo-100 text-indigo-700 text-xs">Enterprise</Badge>
            {activeTab === 'oauth-v11' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('oauth-demo')}
            className={`px-4 py-2 font-medium transition-colors relative flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'oauth-demo'
                ? 'text-pink-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Heart className="w-4 h-4" />
            OAuth Demo
            <Badge className="ml-1 bg-red-100 text-red-700 text-xs">Try It</Badge>
            {activeTab === 'oauth-demo' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600" />
            )}
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'oauth-compare' ? (
          <OAuthVersionComparison onSelectVersion={(version) => setActiveTab(version as SettingsTab)} />
        ) : activeTab === 'oauth-demo' ? (
          <OAuthDemoPanel />
        ) : activeTab === 'oauth-v11' ? (
          <OAuthV11 />
        ) : activeTab === 'oauth-v10' ? (
          <OAuthV10 />
        ) : activeTab === 'oauth-setup' ? (
          <OAuthTestPanel />
        ) : activeTab === 'security-dashboard' ? (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Real-Time Security Dashboard</h2>
              <p className="text-gray-600">
                Monitor your account security with live data from the Supabase backend. All data is stored securely and encrypted.
              </p>
            </div>
            <SecurityDashboard />
          </div>
        ) : activeTab === 'security-enhanced' ? (
          <SecuritySettingsEnhanced />
        ) : activeTab === 'security' ? (
          <div>
            <SecuritySettings />
            
            {/* Upgrade Banner */}
            <Card className="mt-6 p-6 bg-gradient-to-r from-pink-500 to-purple-600 border-0">
              <div className="flex items-start justify-between text-white">
                <div>
                  <h3 className="text-xl font-bold mb-2">🚀 New Security Features Available!</h3>
                  <p className="text-white/90 mb-4">
                    Explore Authentication Features V5-7 with advanced capabilities:
                  </p>
                  <ul className="space-y-1 text-sm text-white/90 mb-4">
                    <li>• Social Login (Google, Facebook, Apple)</li>
                    <li>• Trusted Devices & Security Notifications</li>
                    <li>• Privacy Controls & Activity Monitoring</li>
                    <li>• Passkeys & Hardware Security Keys</li>
                    <li>• GDPR Compliance (Data Export & Account Deletion)</li>
                  </ul>
                  <Button
                    onClick={() => setActiveTab('security-enhanced')}
                    className="bg-white text-pink-600 hover:bg-gray-100"
                  >
                    View Enhanced Security
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          <div>

        {/* Notifications */}
        <div className="bg-white rounded-lg p-6 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-gray-700" />
            <h2 className="text-xl font-semibold">Notifications</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">New matches</p>
                <p className="text-sm text-gray-500">Get notified when someone likes you back</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Messages</p>
                <p className="text-sm text-gray-500">Get notified about new messages</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Likes</p>
                <p className="text-sm text-gray-500">Get notified when someone likes you</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-lg p-6 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-5 h-5 text-gray-700" />
            <h2 className="text-xl font-semibold">Privacy</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Show me on ConnectHeart</p>
                <p className="text-sm text-gray-500">Control your profile visibility</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Show distance</p>
                <p className="text-sm text-gray-500">Let others see how far away you are</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Show age</p>
                <p className="text-sm text-gray-500">Display your age on your profile</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </div>

        {/* Discovery */}
        <div className="bg-white rounded-lg p-6 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-5 h-5 text-gray-700" />
            <h2 className="text-xl font-semibold">Discovery Settings</h2>
          </div>
          <div className="space-y-4">
            <div>
              <p className="font-medium mb-2">Maximum Distance</p>
              <input
                type="range"
                min="1"
                max="100"
                defaultValue="25"
                className="w-full"
              />
              <p className="text-sm text-gray-500 mt-1">25 miles</p>
            </div>
            <Separator />
            <div>
              <p className="font-medium mb-2">Age Range</p>
              <div className="flex gap-4 items-center">
                <input
                  type="number"
                  defaultValue="18"
                  min="18"
                  max="99"
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg"
                />
                <span>to</span>
                <input
                  type="number"
                  defaultValue="35"
                  min="18"
                  max="99"
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Account Actions */}
        <div className="bg-white rounded-lg p-6 mb-4">
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <HelpCircle className="w-5 h-5 mr-3" />
              Help & Support
            </Button>
            <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
              <UserX className="w-5 h-5 mr-3" />
              Delete Account
            </Button>
          </div>
        </div>
        </div>
        )}
      </div>
    </div>
  );
}