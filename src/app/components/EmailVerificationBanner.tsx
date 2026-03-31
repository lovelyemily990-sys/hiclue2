import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Mail, X, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';

export function EmailVerificationBanner() {
  const { user, verifyEmail, resendVerificationEmail } = useAuth();
  const [showInput, setShowInput] = useState(false);
  const [code, setCode] = useState('');
  const [dismissed, setDismissed] = useState(false);

  if (!user || user.emailVerified || dismissed) {
    return null;
  }

  const handleVerify = () => {
    if (verifyEmail(code)) {
      toast.success('Email verified successfully! 🎉');
      setShowInput(false);
      setCode('');
    } else {
      toast.error('Invalid verification code');
    }
  };

  const handleResend = () => {
    const newCode = resendVerificationEmail();
    toast.success('New verification code sent!');
    toast.info('Check console for the code');
    console.log('📧 Verification code:', newCode);
    setShowInput(true);
  };

  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-medium">Verify your email address</p>
              <p className="text-sm text-white/90">
                Please verify your email to unlock all features and ensure account security.
              </p>
            </div>
          </div>

          {!showInput ? (
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                onClick={handleResend}
                className="bg-white text-orange-600 hover:bg-orange-50"
              >
                <Mail className="w-4 h-4 mr-2" />
                Verify Now
              </Button>
              <button
                onClick={() => setDismissed(true)}
                className="p-1 hover:bg-white/20 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Input
                type="text"
                placeholder="Enter code"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                maxLength={6}
                className="w-32 h-9 bg-white text-gray-900"
              />
              <Button
                size="sm"
                onClick={handleVerify}
                className="bg-white text-orange-600 hover:bg-orange-50"
              >
                Verify
              </Button>
              <button
                onClick={() => {
                  setShowInput(false);
                  setCode('');
                }}
                className="p-1 hover:bg-white/20 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
