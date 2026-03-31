import { useState } from 'react';
import { Link } from 'react-router';
import { Heart, Mail, ArrowLeft, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { security } from '../utils/security';
import { toast } from 'sonner';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState<'email' | 'code' | 'password' | 'success'>('email');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(security.calculatePasswordStrength(''));

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      // Generate reset code
      const code = security.generate2FACode();
      setGeneratedCode(code);
      console.log('🔑 Password reset code:', code);
      toast.success('Reset code sent to your email!');
      toast.info('Check console for the reset code');
      setStep('code');
      setIsLoading(false);
    }, 1000);
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();

    if (resetCode === generatedCode) {
      toast.success('Code verified!');
      setStep('password');
    } else {
      toast.error('Invalid reset code');
    }
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (passwordStrength.score < 60) {
      toast.error('Password is too weak');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      toast.success('Password reset successfully!');
      setStep('success');
      setIsLoading(false);
    }, 1000);
  };

  const handlePasswordChange = (value: string) => {
    setNewPassword(value);
    setPasswordStrength(security.calculatePasswordStrength(value));
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Heart className="w-7 h-7 text-white fill-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              ConnectHeart
            </span>
          </div>

          {step !== 'success' && (
            <Link
              to="/login"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to login
            </Link>
          )}

          {/* Email Step */}
          {step === 'email' && (
            <>
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">Forgot Password?</h1>
                <p className="text-gray-600">
                  Enter your email and we'll send you a reset code
                </p>
              </div>

              <form onSubmit={handleSendCode} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      className="pl-10"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                  disabled={isLoading}
                >
                  {isLoading ? 'Sending...' : 'Send Reset Code'}
                </Button>
              </form>
            </>
          )}

          {/* Code Verification Step */}
          {step === 'code' && (
            <>
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">Enter Reset Code</h1>
                <p className="text-gray-600">
                  We sent a 6-digit code to {email}
                </p>
              </div>

              <form onSubmit={handleVerifyCode} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="code">Reset Code</Label>
                  <Input
                    id="code"
                    type="text"
                    placeholder="000000"
                    className="text-center text-2xl tracking-widest"
                    maxLength={6}
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value.replace(/\D/g, ''))}
                    required
                  />
                  <p className="text-sm text-gray-500 text-center">
                    Check your console for the reset code
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                >
                  Verify Code
                </Button>

                <button
                  type="button"
                  onClick={handleSendCode}
                  className="w-full text-sm text-pink-500 hover:text-pink-600"
                >
                  Resend code
                </button>
              </form>
            </>
          )}

          {/* New Password Step */}
          {step === 'password' && (
            <>
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">Create New Password</h1>
                <p className="text-gray-600">
                  Choose a strong password for your account
                </p>
              </div>

              <form onSubmit={handleResetPassword} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    required
                  />

                  {/* Password Strength Indicator */}
                  {newPassword && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Password strength:</span>
                        <span
                          className={`font-semibold ${
                            passwordStrength.color === 'green'
                              ? 'text-green-600'
                              : passwordStrength.color === 'blue'
                              ? 'text-blue-600'
                              : passwordStrength.color === 'yellow'
                              ? 'text-yellow-600'
                              : passwordStrength.color === 'orange'
                              ? 'text-orange-600'
                              : 'text-red-600'
                          }`}
                        >
                          {passwordStrength.label}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            passwordStrength.color === 'green'
                              ? 'bg-green-500'
                              : passwordStrength.color === 'blue'
                              ? 'bg-blue-500'
                              : passwordStrength.color === 'yellow'
                              ? 'bg-yellow-500'
                              : passwordStrength.color === 'orange'
                              ? 'bg-orange-500'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${passwordStrength.score}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                  disabled={isLoading}
                >
                  {isLoading ? 'Resetting...' : 'Reset Password'}
                </Button>
              </form>
            </>
          )}

          {/* Success Step */}
          {step === 'success' && (
            <>
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-10 h-10 text-green-600" />
                </div>
                <h1 className="text-3xl font-bold mb-2">Password Reset!</h1>
                <p className="text-gray-600">
                  Your password has been successfully reset
                </p>
              </div>

              <Link to="/login">
                <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                  Back to Login
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Right Side - Branding */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-pink-500 via-purple-600 to-blue-600 p-12 items-center justify-center">
        <div className="max-w-md text-white">
          <h2 className="text-4xl font-bold mb-6">Secure Account Recovery</h2>
          <p className="text-xl text-white/90 mb-8">
            We take your security seriously. Our password reset process ensures your
            account stays protected.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">Email Verification</h3>
                <p className="text-sm text-white/80">
                  Verify your identity via email
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">Secure Process</h3>
                <p className="text-sm text-white/80">
                  Your data is encrypted and protected
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
