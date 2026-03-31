import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, XCircle, Loader, ExternalLink, Copy, Check } from 'lucide-react';
import { supabase } from '../utils/supabase-client';

interface OAuthTestPanelProps {
  onClose?: () => void;
}

export default function OAuthTestPanel({ onClose }: OAuthTestPanelProps) {
  const [testResults, setTestResults] = useState<{
    google?: 'pending' | 'success' | 'error';
    facebook?: 'pending' | 'success' | 'error';
  }>({});
  const [copied, setCopied] = useState<string | null>(null);

  const redirectUri = `https://toneivmstaqgphnyxnql.supabase.co/auth/v1/callback`;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const testProvider = async (provider: 'google' | 'facebook') => {
    setTestResults(prev => ({ ...prev, [provider]: 'pending' }));

    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: provider,
        options: {
          redirectTo: `${window.location.origin}/discover`,
          skipBrowserRedirect: true // Test without redirecting
        }
      });

      if (error) {
        setTestResults(prev => ({ ...prev, [provider]: 'error' }));
        console.error(`${provider} OAuth error:`, error);
      } else if (data.url) {
        setTestResults(prev => ({ ...prev, [provider]: 'success' }));
      }
    } catch (err) {
      setTestResults(prev => ({ ...prev, [provider]: 'error' }));
      console.error(`${provider} OAuth test failed:`, err);
    }
  };

  const getStatusIcon = (status?: 'pending' | 'success' | 'error') => {
    if (status === 'pending') return <Loader className="w-5 h-5 animate-spin text-blue-500" />;
    if (status === 'success') return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (status === 'error') return <XCircle className="w-5 h-5 text-red-500" />;
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl p-6 max-w-2xl mx-auto"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">OAuth Setup Helper</h2>
        {onClose && (
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        )}
      </div>

      {/* Redirect URI Section */}
      <div className="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-gray-900 mb-2">Required Redirect URI</h3>
        <p className="text-sm text-gray-600 mb-3">
          Use this exact URL in both Google Cloud Console and Facebook App Settings:
        </p>
        <div className="flex items-center gap-2 bg-white p-3 rounded-lg border border-gray-200">
          <code className="flex-1 text-sm text-gray-800 break-all">{redirectUri}</code>
          <button
            onClick={() => handleCopy(redirectUri, 'redirect')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {copied === 'redirect' ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4 text-gray-500" />
            )}
          </button>
        </div>
      </div>

      {/* Google Setup */}
      <div className="mb-6 p-4 border border-gray-200 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            Google OAuth
          </h3>
          {getStatusIcon(testResults.google)}
        </div>

        <div className="space-y-3 mb-4">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">1. Get Credentials</p>
            <a
              href="https://console.cloud.google.com/apis/credentials"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              Google Cloud Console <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">2. Add to Supabase</p>
            <a
              href="https://supabase.com/dashboard/project/toneivmstaqgphnyxnql/auth/providers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              Supabase Auth Providers <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <button
          onClick={() => testProvider('google')}
          disabled={testResults.google === 'pending'}
          className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          {testResults.google === 'pending' ? 'Testing...' : 'Test Google OAuth'}
        </button>
      </div>

      {/* Facebook Setup */}
      <div className="mb-6 p-4 border border-gray-200 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <img src="https://www.facebook.com/favicon.ico" alt="Facebook" className="w-5 h-5" />
            Facebook OAuth
          </h3>
          {getStatusIcon(testResults.facebook)}
        </div>

        <div className="space-y-3 mb-4">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">1. Get Credentials</p>
            <a
              href="https://developers.facebook.com/apps/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              Facebook Developers <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">2. Add to Supabase</p>
            <a
              href="https://supabase.com/dashboard/project/toneivmstaqgphnyxnql/auth/providers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              Supabase Auth Providers <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <button
          onClick={() => testProvider('facebook')}
          disabled={testResults.facebook === 'pending'}
          className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          {testResults.facebook === 'pending' ? 'Testing...' : 'Test Facebook OAuth'}
        </button>
      </div>

      {/* Setup Instructions */}
      <div className="p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-900 mb-2">Quick Setup Steps:</h4>
        <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
          <li>Copy the redirect URI above</li>
          <li>Click the Google/Facebook links to get your credentials</li>
          <li>Add the redirect URI to both providers</li>
          <li>Copy your Client ID and Secret from each provider</li>
          <li>Open Supabase Auth Providers and enable both</li>
          <li>Paste credentials and save</li>
          <li>Click "Test" buttons to verify setup</li>
        </ol>
      </div>
    </motion.div>
  );
}
