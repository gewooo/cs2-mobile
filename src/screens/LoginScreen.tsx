import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/shadcn/button';
import { Input } from '../components/shadcn/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/shadcn/card';
import { Label } from '../components/shadcn/label';
import { Mail, Lock, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react';

interface LoginScreenProps {
  onForgotPassword?: () => void;
  onSignup?: () => void;
  onBackPress?: () => void;
}

const DEV_BYPASS_VALIDATION = true;

export default function LoginScreen({ onForgotPassword, onSignup, onBackPress }: LoginScreenProps) {
  const { login, loginWithGoogle, isLoading, error, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateEmail = (value: string) => {
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!value) {
      setEmailError('Email is required');
      return false;
    }
    if (!emailRegex.test(value)) {
      setEmailError('Please enter a valid email');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validatePassword = (value: string) => {
    if (!value) {
      setPasswordError('Password is required');
      return false;
    }
    if (value.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    clearError();
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    clearError();
  };

  const handleLogin = async () => {
    if (!DEV_BYPASS_VALIDATION && (!validateEmail(email) || !validatePassword(password))) {
      return;
    }
    try {
      await login(email, password);
    } catch {
      // Error is already set in context
    }
  };

  const handleSocialLogin = async (provider: 'google') => {
    clearError();
    try {
      if (provider === 'google') {
        await loginWithGoogle();
      }
    } catch {
      // Error is already handled in the auth context
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'hsl(var(--background))' }}
    >
      <div className="w-full max-w-md">
        {/* Back Button */}
        {onBackPress && (
          <button
            onClick={onBackPress}
            className="mb-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            ← Back
          </button>
        )}

        <Card
          className="shadow-lg border-0"
          style={{ background: 'hsl(var(--card))', color: 'hsl(var(--card-foreground))' }}
        >
          <CardHeader className="space-y-2 pb-4">
            <div
              className="flex items-center justify-center w-12 h-12 rounded-lg mx-auto mb-2"
              style={{ background: 'hsl(var(--primary) / 0.1)' }}
            >
              <Lock className="w-6 h-6" style={{ color: 'hsl(var(--primary))' }} />
            </div>
            <CardTitle className="text-center text-2xl">Welcome Back</CardTitle>
            <CardDescription className="text-center">
              Login to your CitiSense account
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Error Message */}
            {error && (
              <div
                className="flex items-center gap-3 p-3 border rounded-lg"
                style={{
                  background: 'hsl(var(--destructive) / 0.1)',
                  borderColor: 'hsl(var(--destructive) / 0.3)',
                  color: 'hsl(var(--destructive))',
                }}
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  onBlur={() => validateEmail(email)}
                  className="pl-10 h-11"
                  disabled={isLoading}
                />
              </div>
              {emailError && (
                <p className="text-xs font-medium text-destructive flex items-center gap-1">
                  ✗ {emailError}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  onBlur={() => validatePassword(password)}
                  className="pl-10 pr-10 h-11"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {passwordError && (
                <p className="text-xs font-medium text-destructive flex items-center gap-1">
                  ✗ {passwordError}
                </p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-input"
                />
                <span className="text-sm text-muted-foreground">Remember me</span>
              </label>
              <button
                onClick={onForgotPassword}
                className="text-sm font-medium text-primary hover:underline transition-colors"
              >
                Forgot password?
              </button>
            </div>

            {/* Login Button */}
            <Button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full h-11 font-semibold"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Logging in...
                </>
              ) : (
                'Login'
              )}
            </Button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-1 gap-3">
              <Button
                variant="outline"
                disabled={isLoading}
                className="h-11"
                onClick={() => handleSocialLogin('google')}
              >
                <span className="text-xl mr-2">G</span>
                Google
              </Button>
            </div>

            {/* Sign Up Link */}
            <div className="text-center pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <button
                  onClick={onSignup}
                  className="font-semibold text-primary hover:underline transition-colors"
                >
                  Sign up
                </button>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer Text */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
