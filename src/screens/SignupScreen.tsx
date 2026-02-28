import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/shadcn/button';
import { Input } from '../components/shadcn/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/shadcn/card';
import { Label } from '../components/shadcn/label';
import { Mail, Lock, User, AlertCircle, Loader2, Check, X } from 'lucide-react';

interface SignupScreenProps {
  onLogin?: () => void;
  onBackPress?: () => void;
}

const DEV_BYPASS_VALIDATION = true;

export default function SignupScreen({ onLogin, onBackPress }: SignupScreenProps) {
  const { signup, isLoading, error, clearError } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const isPasswordStrong = (password: string) => {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /\d/.test(password) &&
      /[!@#$%^&*]/.test(password)
    );
  };

  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*]/.test(password)) strength++;
    return strength;
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      errors.fullName = 'Full name is required';
    } else if (formData.fullName.length < 2) {
      errors.fullName = 'Name must be at least 2 characters';
    }

    if (!formData.username.trim()) {
      errors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      errors.username = 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      errors.username = 'Username can only contain letters, numbers, and underscores';
    }

    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (!isPasswordStrong(formData.password)) {
      errors.password = 'Password does not meet requirements';
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (!agreedToTerms) {
      errors.terms = 'You must agree to the terms';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFieldChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    clearError();
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSignup = async () => {
    if (!DEV_BYPASS_VALIDATION && !validateForm()) {
      return;
    }
    try {
      await signup(formData.email, formData.password, formData.fullName, formData.username);
    } catch (err) {
      console.error('Signup error:', err);
    }
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthColor =
    passwordStrength === 0
      ? 'bg-gray-200'
      : passwordStrength <= 2
      ? 'bg-destructive/50'
      : passwordStrength === 3
      ? 'bg-yellow-500'
      : 'bg-emerald-500';

  const requirements = [
    { label: '8+ characters', met: formData.password.length >= 8 },
    { label: 'Uppercase letter (A-Z)', met: /[A-Z]/.test(formData.password) },
    { label: 'Lowercase letter (a-z)', met: /[a-z]/.test(formData.password) },
    { label: 'Number (0-9)', met: /\d/.test(formData.password) },
    { label: 'Special character (!@#$%^&*)', met: /[!@#$%^&*]/.test(formData.password) },
  ];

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
                <User className="w-6 h-6" style={{ color: 'hsl(var(--primary))' }} />
              </div>
            <CardTitle className="text-center text-2xl">Create Account</CardTitle>
            <CardDescription className="text-center">
              Join CitiSense and make a difference
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6 max-h-[80vh] overflow-y-auto">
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

            {/* Full Name Field */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-medium">
                Full Name
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="fullName"
                  type="text"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  className="pl-10 h-11"
                  disabled={isLoading}
                />
              </div>
              {formErrors.fullName && (
                <p className="text-xs font-medium text-destructive flex items-center gap-1">
                  ✗ {formErrors.fullName}
                </p>
              )}
            </div>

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
                  value={formData.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  className="pl-10 h-11"
                  disabled={isLoading}
                />
              </div>
              {formErrors.email && (
                <p className="text-xs font-medium text-destructive flex items-center gap-1">
                  ✗ {formErrors.email}
                </p>
              )}
            </div>

            {/* Username Field */}
            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm font-medium">
                Username
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">@</span>
                <Input
                  id="username"
                  type="text"
                  placeholder="john_doe"
                  value={formData.username}
                  onChange={(e) => handleFieldChange('username', e.target.value)}
                  className="pl-7 h-11"
                  disabled={isLoading}
                />
              </div>
              {formErrors.username && (
                <p className="text-xs font-medium text-destructive flex items-center gap-1">
                  ✗ {formErrors.username}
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
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => handleFieldChange('password', e.target.value)}
                  className="pl-10 h-11"
                  disabled={isLoading}
                />
              </div>
              {formData.password && (
                <div className="space-y-2 mt-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
                      <div
                        className={`h-full ${strengthColor} transition-all duration-300`}
                        style={{ width: `${(passwordStrength / 5) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">
                      {passwordStrength}/5
                    </span>
                  </div>
                  <div className="space-y-1">
                    {requirements.map((req) => (
                      <div key={req.label} className="flex items-center gap-2 text-xs">
                        {req.met ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        ) : (
                          <X className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
                        )}
                        <span className={req.met ? 'text-emerald-600' : 'text-muted-foreground'}>
                          {req.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {formErrors.password && (
                <p className="text-xs font-medium text-destructive flex items-center gap-1 mt-2">
                  ✗ {formErrors.password}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-medium">
                Confirm Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => handleFieldChange('confirmPassword', e.target.value)}
                  className="pl-10 h-11"
                  disabled={isLoading}
                />
              </div>
              {formErrors.confirmPassword && (
                <p className="text-xs font-medium text-destructive flex items-center gap-1">
                  ✗ {formErrors.confirmPassword}
                </p>
              )}
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                checked={agreedToTerms}
                onChange={(e) => {
                  setAgreedToTerms(e.target.checked);
                  if (formErrors.terms) {
                    setFormErrors((prev) => {
                      const updated = { ...prev };
                      delete updated.terms;
                      return updated;
                    });
                  }
                }}
                className="w-4 h-4 rounded border-input mt-1 flex-shrink-0"
              />
              <label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                I agree to the{' '}
                <a href="#" className="font-semibold text-primary hover:underline">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="font-semibold text-primary hover:underline">
                  Privacy Policy
                </a>
              </label>
            </div>
            {formErrors.terms && (
              <p className="text-xs font-medium text-destructive flex items-center gap-1">
                ✗ {formErrors.terms}
              </p>
            )}

            {/* Sign Up Button */}
            <Button
              onClick={handleSignup}
              disabled={isLoading}
              className="w-full h-11 font-semibold"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>

            {/* Login Link */}
            <div className="text-center pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Already have an account?{' '}
                <button
                  onClick={onLogin}
                  className="font-semibold text-primary hover:underline transition-colors"
                >
                  Login
                </button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
