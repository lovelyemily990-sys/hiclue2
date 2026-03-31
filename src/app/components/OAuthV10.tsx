import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Link as LinkIcon,
  Unlink,
  CheckCircle,
  XCircle,
  RefreshCw,
  Download,
  Upload,
  AlertCircle,
  Sparkles,
  Github,
  Linkedin,
  Twitter
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { apiCall } from '../utils/supabase-client';
import { supabase } from '../utils/supabase-client';
import { toast } from 'sonner';

interface ConnectedAccount {
  provider: string;
  email: string;
  username?: string;
  profilePicture?: string;
  connectedAt: string;
  lastSync?: string;
  dataImported: boolean;
}

interface SyncableData {
  profilePicture: boolean;
  bio: boolean;
  location: boolean;
  interests: boolean;
}

const PROVIDERS = [
  {
    id: 'google',
    name: 'Google',
    icon: '🔍',
    color: 'bg-red-500',
    available: true
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: '📘',
    color: 'bg-blue-600',
    available: true
  },
  {
    id: 'apple',
    name: 'Apple',
    icon: '🍎',
    color: 'bg-gray-900',
    available: true
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: '💼',
    color: 'bg-blue-700',
    available: true
  },
  {
    id: 'twitter',
    name: 'Twitter/X',
    icon: '𝕏',
    color: 'bg-black',
    available: true
  },
  {
    id: 'github',
    name: 'GitHub',
    icon: '🐙',
    color: 'bg-gray-800',
    available: true
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    icon: '🪟',
    color: 'bg-blue-500',
    available: true
  }
];

export function OAuthV10() {
  const [connectedAccounts, setConnectedAccounts] = useState<ConnectedAccount[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [syncSettings, setSyncSettings] = useState<Record<string, SyncableData>>({});
  const [autoSync, setAutoSync] = useState(true);

  useEffect(() => {
    loadConnectedAccounts();
  }, []);

  const loadConnectedAccounts = async () => {
    try {
      const response = await apiCall('/oauth/v10/connected-accounts');
      if (response.success) {
        setConnectedAccounts(response.accounts || []);
        setSyncSettings(response.syncSettings || {});
      }
    } catch (error) {
      console.error('Failed to load connected accounts:', error);
      // Use mock data for demo if backend not available
      const mockAccounts: ConnectedAccount[] = [
        {
          provider: 'google',
          email: 'user@gmail.com',
          username: 'John Doe',
          connectedAt: new Date().toISOString(),
          lastSync: new Date().toISOString(),
          dataImported: true,
        }
      ];
      setConnectedAccounts(mockAccounts);
    }
  };

  const connectAccount = async (provider: string) => {
    setIsLoading(true);
    try {
      // Use Supabase OAuth for supported providers
      if (['google', 'facebook', 'apple'].includes(provider)) {
        const { data, error } = await supabase.auth.signInWithOAuth({
          provider: provider as 'google' | 'facebook' | 'apple',
          options: {
            redirectTo: `${window.location.origin}/settings?oauth_link=success`,
            queryParams: {
              access_type: 'offline',
              prompt: 'consent',
            },
            scopes: 'email profile'
          }
        });

        if (error) {
          toast.error(`Failed to connect ${provider}`);
        } else {
          toast.success(`Connecting to ${provider}...`);
        }
      } else {
        // For other providers, use backend API
        const response = await apiCall(`/oauth/v10/connect/${provider}`, {
          method: 'POST'
        });

        if (response.success && response.authUrl) {
          window.location.href = response.authUrl;
        } else {
          toast.error(`Failed to connect ${provider}`);
        }
      }
    } catch (error) {
      toast.error('Connection failed');
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectAccount = async (provider: string) => {
    try {
      const response = await apiCall(`/oauth/v10/disconnect/${provider}`, {
        method: 'POST'
      });

      if (response.success) {
        setConnectedAccounts(prev => prev.filter(acc => acc.provider !== provider));
        toast.success(`Disconnected from ${provider}`);
      }
    } catch (error) {
      toast.error('Failed to disconnect account');
    }
  };

  const syncProfileData = async (provider: string) => {
    try {
      const response = await apiCall(`/oauth/v10/sync/${provider}`, {
        method: 'POST',
        body: JSON.stringify({
          settings: syncSettings[provider] || {}
        })
      });

      if (response.success) {
        toast.success(`Profile synced from ${provider}!`);
        loadConnectedAccounts();
      }
    } catch (error) {
      toast.error('Sync failed');
    }
  };

  const importAllData = async (provider: string) => {
    try {
      const response = await apiCall(`/oauth/v10/import-all/${provider}`, {
        method: 'POST'
      });

      if (response.success) {
        toast.success(`All data imported from ${provider}!`, {
          description: `${response.imported?.profilePicture ? '✓ Profile Picture ' : ''}${response.imported?.bio ? '✓ Bio ' : ''}${response.imported?.location ? '✓ Location' : ''}`
        });
        loadConnectedAccounts();
      }
    } catch (error) {
      toast.error('Import failed');
    }
  };

  const updateSyncSettings = (provider: string, setting: keyof SyncableData, value: boolean) => {
    setSyncSettings(prev => ({
      ...prev,
      [provider]: {
        ...(prev[provider] || {
          profilePicture: false,
          bio: false,
          location: false,
          interests: false
        }),
        [setting]: value
      }
    }));
  };

  const isConnected = (providerId: string) => {
    return connectedAccounts.some(acc => acc.provider === providerId);
  };

  const getAccountInfo = (providerId: string) => {
    return connectedAccounts.find(acc => acc.provider === providerId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-pink-600" />
            OAuth V10 - Advanced Social Integration
          </h2>
          <p className="text-gray-600 mt-1">
            Connect multiple social accounts and sync your profile data seamlessly
          </p>
        </div>
        <Badge className="bg-purple-100 text-purple-700 border-purple-300">
          Version 10
        </Badge>
      </div>

      {/* Auto-Sync Toggle */}
      <Card className="p-4 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <RefreshCw className="w-5 h-5 text-purple-600" />
            <div>
              <p className="font-semibold text-gray-900">Auto-Sync Profile Data</p>
              <p className="text-sm text-gray-600">Automatically sync data from connected accounts</p>
            </div>
          </div>
          <Switch checked={autoSync} onCheckedChange={setAutoSync} />
        </div>
      </Card>

      {/* Connected Accounts Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-600">{connectedAccounts.length}</div>
            <div className="text-sm text-gray-600">Connected Accounts</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">
              {connectedAccounts.filter(acc => acc.dataImported).length}
            </div>
            <div className="text-sm text-gray-600">Data Synced</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{PROVIDERS.length}</div>
            <div className="text-sm text-gray-600">Available Providers</div>
          </div>
        </Card>
      </div>

      {/* Social Providers */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Social Media Accounts</h3>

        <AnimatePresence>
          {PROVIDERS.map((provider) => {
            const connected = isConnected(provider.id);
            const accountInfo = getAccountInfo(provider.id);

            return (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${provider.color} rounded-full flex items-center justify-center text-2xl`}>
                        {provider.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                          {provider.name}
                          {connected && (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          )}
                        </h4>
                        {connected && accountInfo ? (
                          <div className="text-sm text-gray-600">
                            <p>{accountInfo.email}</p>
                            {accountInfo.lastSync && (
                              <p className="text-xs text-gray-500">
                                Last synced: {new Date(accountInfo.lastSync).toLocaleString()}
                              </p>
                            )}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500">Not connected</p>
                        )}
                      </div>
                    </div>

                    {connected ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => disconnectAccount(provider.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Unlink className="w-4 h-4 mr-2" />
                        Disconnect
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => connectAccount(provider.id)}
                        disabled={isLoading}
                        className="bg-pink-600 hover:bg-pink-700"
                      >
                        <LinkIcon className="w-4 h-4 mr-2" />
                        Connect
                      </Button>
                    )}
                  </div>

                  {connected && accountInfo && (
                    <>
                      <Separator className="my-4" />

                      {/* Sync Settings */}
                      <div className="space-y-3">
                        <h5 className="font-medium text-sm text-gray-900">Sync Settings</h5>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="text-sm text-gray-700">Profile Picture</span>
                            <Switch
                              checked={syncSettings[provider.id]?.profilePicture || false}
                              onCheckedChange={(checked) =>
                                updateSyncSettings(provider.id, 'profilePicture', checked)
                              }
                            />
                          </div>

                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="text-sm text-gray-700">Bio</span>
                            <Switch
                              checked={syncSettings[provider.id]?.bio || false}
                              onCheckedChange={(checked) =>
                                updateSyncSettings(provider.id, 'bio', checked)
                              }
                            />
                          </div>

                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="text-sm text-gray-700">Location</span>
                            <Switch
                              checked={syncSettings[provider.id]?.location || false}
                              onCheckedChange={(checked) =>
                                updateSyncSettings(provider.id, 'location', checked)
                              }
                            />
                          </div>

                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="text-sm text-gray-700">Interests</span>
                            <Switch
                              checked={syncSettings[provider.id]?.interests || false}
                              onCheckedChange={(checked) =>
                                updateSyncSettings(provider.id, 'interests', checked)
                              }
                            />
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 mt-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => syncProfileData(provider.id)}
                          className="flex-1"
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Sync Selected
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => importAllData(provider.id)}
                          className="flex-1 bg-green-600 hover:bg-green-700"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Import All
                        </Button>
                      </div>
                    </>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Info Banner */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-gray-700">
            <p className="font-semibold mb-1">About OAuth V10</p>
            <p>
              Connect multiple social media accounts to enrich your dating profile.
              Choose which data to sync and keep your profile up-to-date automatically.
              Your data is encrypted and you can disconnect any account at any time.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}