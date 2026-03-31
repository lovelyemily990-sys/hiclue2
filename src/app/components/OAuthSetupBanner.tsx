import { AlertCircle, ExternalLink, X } from 'lucide-react';
import { useState } from 'react';
import { Card } from './ui/card';

export function OAuthSetupBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 p-4 mb-6 relative">
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-semibold text-blue-900 mb-1">
            Social Login Setup Required
          </h3>
          <p className="text-sm text-blue-800 mb-3">
            To enable Google and Facebook login, you need to configure OAuth providers in your Supabase Dashboard.
          </p>

          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <div>
                <strong className="text-blue-900">Google OAuth:</strong>{' '}
                <a
                  href="https://supabase.com/docs/guides/auth/social-login/auth-google"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 underline inline-flex items-center gap-1"
                >
                  Setup Guide
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <div>
                <strong className="text-blue-900">Facebook OAuth:</strong>{' '}
                <a
                  href="https://supabase.com/docs/guides/auth/social-login/auth-facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 underline inline-flex items-center gap-1"
                >
                  Setup Guide
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5" />
              <div>
                <strong className="text-blue-900">Supabase Dashboard:</strong>{' '}
                <a
                  href="https://supabase.com/dashboard/project/toneivmstaqgphnyxnql/auth/providers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 underline inline-flex items-center gap-1"
                >
                  Configure Providers
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-blue-200">
            <p className="text-xs text-blue-700">
              <strong>Note:</strong> After configuring OAuth providers, social login buttons will work seamlessly.
              Without configuration, they will show a helpful error message.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
