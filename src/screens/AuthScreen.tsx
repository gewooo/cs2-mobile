import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/shadcn/button';
import { Input } from '../components/shadcn/input';
import { Label } from '../components/shadcn/label';
import { AlertCircle, Loader2, Eye, EyeOff, Check, User, Building2, Home, Heart, Shield, Megaphone, Lightbulb } from 'lucide-react';
import Logo from '../components/Logo';

// Background images
import bg1 from '../assets/bg1.svg';
import bg2 from '../assets/bg2.svg';
import bg3 from '../assets/bg3.svg';

const backgroundImages = [bg1, bg2, bg3];

type AuthView = 'login' | 'signup_step1' | 'signup_step2' | 'signup_step3' | 'forgot_step1' | 'forgot_step2' | 'forgot_step3' | 'admin';

export default function AuthScreen() {
  const { login, signup, loginWithGoogle, loginWithFacebook, loginAsAdmin, isLoading, error, clearError } = useAuth();
  const [view, setView] = useState<AuthView>('login');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Background image carousel
  // Background image carousel - ensure index stays within bounds
  const safeImageIndex = currentImageIndex % backgroundImages.length;
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000); // 5 seconds per image
    return () => clearInterval(interval);
  }, []);

  // Login state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Admin login state
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showAdminPassword, setShowAdminPassword] = useState(false);

  // Signup state
  const generateCitiId = () => Math.floor(10000000 + Math.random() * 90000000).toString();
  const [signupEmail, setSignupEmail] = useState('');
  const [signupProvider, setSignupProvider] = useState<'email' | 'google' | 'facebook' | null>(null);
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [signupProfile, setSignupProfile] = useState(() => ({
    selectedIcon: 0,
    username: '',
    password: '',
    confirmPassword: '',
    citiId: Math.floor(10000000 + Math.random() * 90000000).toString(),
  }));
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirmPassword, setShowSignupConfirmPassword] = useState(false);
  const [showIconPicker, setShowIconPicker] = useState(false);
  const verificationInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Forgot password state
  const [forgotIdentifier, setForgotIdentifier] = useState(''); // email or username entered
  const [forgotEmail, setForgotEmail] = useState(''); // actual email to send code to
  const [forgotVerificationCode, setForgotVerificationCode] = useState(['', '', '', '', '', '']);
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState('');
  const [showForgotNewPassword, setShowForgotNewPassword] = useState(false);
  const [showForgotConfirmPassword, setShowForgotConfirmPassword] = useState(false);
  const [isSocialOnlyAccount, setIsSocialOnlyAccount] = useState(false);
  const forgotVerificationInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Profile icon options with gradients (null icon = CS initials)
  const profileIcons: { icon: typeof User | null, gradient: string }[] = [
    { icon: null, gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' }, // CS initials - blue
    { icon: User, gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { icon: Building2, gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { icon: Home, gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
    { icon: Heart, gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { icon: Shield, gradient: 'linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)' },
    { icon: Megaphone, gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' },
    { icon: Lightbulb, gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)' },
  ];

  const DEV_BYPASS_VALIDATION = true;

  const handleLogin = async () => {
    if (!DEV_BYPASS_VALIDATION && (!username || !password)) return;
    await login(username, password);
  };

  // Social login for existing users
  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    clearError();
    try {
      if (provider === 'google') await loginWithGoogle();
      else await loginWithFacebook();
    } catch (err) {
      console.error(err);
    }
  };

  // Signup Step 1 handlers
  const handleEmailSignup = () => {
    if (!DEV_BYPASS_VALIDATION && !signupEmail) return;
    setSignupProvider('email');
    setView('signup_step2');
  };

  const handleSocialSignup = async (provider: 'google' | 'facebook') => {
    clearError();
    setSignupProvider(provider);
    setView('signup_step2');
    try {
      if (provider === 'google') await loginWithGoogle();
      else await loginWithFacebook();
      // OAuth completed, proceed to step 3
      setView('signup_step3');
    } catch (err) {
      console.error(err);
    }
  };

  // Signup Step 2 handler
  const handleVerificationCodeChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    if (!/^\d*$/.test(value)) return;
    
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
    
    // Auto-focus next input
    if (value && index < 5) {
      verificationInputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerificationKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
      verificationInputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyCode = () => {
    const code = verificationCode.join('');
    if (!DEV_BYPASS_VALIDATION && code.length !== 6) return;
    // TODO: Verify code with backend
    setView('signup_step3');
  };

  const handleCompleteSignup = async () => {
    if (!DEV_BYPASS_VALIDATION && (!signupProfile.username || !signupProfile.password || signupProfile.password !== signupProfile.confirmPassword)) return;
    await signup(signupEmail || 'social@example.com', signupProfile.password, signupProfile.username, signupProfile.username);
  };

  const handleAdminLogin = async () => {
    await loginAsAdmin(adminPassword);
  };

  const resetSignupState = () => {
    setSignupEmail('');
    setSignupProvider(null);
    setVerificationCode(['', '', '', '', '', '']);
    setSignupProfile({ selectedIcon: 0, username: '', password: '', confirmPassword: '', citiId: generateCitiId() });
  };

  // Forgot Password handlers
  const handleForgotStep1 = () => {
    if (!DEV_BYPASS_VALIDATION && !forgotIdentifier) return;
    // TODO: Check if this is a social-only account (Facebook/Google only)
    // For now, simulate: if identifier contains 'social', treat as social-only
    if (forgotIdentifier.toLowerCase().includes('social')) {
      setIsSocialOnlyAccount(true);
      return;
    }
    setIsSocialOnlyAccount(false);
    // Simulate getting the email from backend (even if username was entered)
    const email = forgotIdentifier.includes('@') ? forgotIdentifier : `${forgotIdentifier}@example.com`;
    setForgotEmail(email);
    setView('forgot_step2');
  };

  const handleForgotVerificationCodeChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    if (!/^\d*$/.test(value)) return;
    
    const newCode = [...forgotVerificationCode];
    newCode[index] = value;
    setForgotVerificationCode(newCode);
    
    if (value && index < 5) {
      forgotVerificationInputRefs.current[index + 1]?.focus();
    }
  };

  const handleForgotVerificationKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !forgotVerificationCode[index] && index > 0) {
      forgotVerificationInputRefs.current[index - 1]?.focus();
    }
  };

  const handleForgotVerifyCode = () => {
    const code = forgotVerificationCode.join('');
    if (!DEV_BYPASS_VALIDATION && code.length !== 6) return;
    setView('forgot_step3');
  };

  const handleResetPassword = async () => {
    if (!DEV_BYPASS_VALIDATION && (!forgotNewPassword || forgotNewPassword !== forgotConfirmPassword)) return;
    // TODO: Call backend to reset password
    clearError();
    resetForgotState();
    setView('login');
  };

  const resetForgotState = () => {
    setForgotIdentifier('');
    setForgotEmail('');
    setForgotVerificationCode(['', '', '', '', '', '']);
    setForgotNewPassword('');
    setForgotConfirmPassword('');
    setIsSocialOnlyAccount(false);
  };

  const getSignupStep = () => {
    if (view === 'signup_step1') return 1;
    if (view === 'signup_step2') return 2;
    if (view === 'signup_step3') return 3;
    return 0;
  };

  const getForgotStep = () => {
    if (view === 'forgot_step1') return 1;
    if (view === 'forgot_step2') return 2;
    if (view === 'forgot_step3') return 3;
    return 0;
  };

  return (
    <div className="h-screen flex overflow-hidden" style={{ background: 'hsl(var(--background))' }}>
      {/* Left Branded Panel */}
      <div
        className="hidden lg:flex relative flex-col justify-between p-10 overflow-hidden transition-all duration-700 ease-in-out"
        style={{ 
          width: (view === 'signup_step3' || view === 'admin') ? '0%' : '45%',
          opacity: (view === 'signup_step3' || view === 'admin') ? 0 : 1,
          padding: (view === 'signup_step3' || view === 'admin') ? 0 : undefined,
        }}
      >
        {/* Background Image Carousel */}
        {backgroundImages.map((img, index) => (
          <div
            key={index}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{
              opacity: safeImageIndex === index ? 1 : 0,
              zIndex: 0,
            }}
          >
            <img
              src={img}
              alt=""
              className="h-full w-auto min-w-full object-cover object-center"
              style={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            />
          </div>
        ))}

        {/* Top gradient overlay - full width */}
        <div 
          className="absolute top-0 left-0 right-0 h-28 z-[1]"
          style={{
            background: 'linear-gradient(to bottom, rgba(15, 50, 100, 0.85) 0%, rgba(20, 60, 120, 0.6) 60%, transparent 100%)',
          }}
        />
        
        {/* Bottom gradient overlay - full width */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-56 z-[1]"
          style={{
            background: 'linear-gradient(to top, rgba(15, 50, 100, 0.9) 0%, rgba(20, 60, 120, 0.7) 60%, transparent 100%)',
          }}
        />

        {/* Logo / Brand */}
        <div className="flex items-center gap-4 relative z-[2]">
          <Logo variant="icon" color="white-outline" size={34} />
          <span className="text-3xl font-semibold" style={{ color: 'hsl(var(--background))' }}>
            CitiSense
          </span>
        </div>

        {/* Hero Text + Quote */}
        <div className="max-w-lg relative z-[2]">
          <h2
            className="text-3xl font-bold leading-tight mb-6"
            style={{ color: 'hsl(var(--background))' }}
          >
            Contribute. Discover. Transform.
          </h2>
          <p className="text-sm leading-relaxed opacity-80" style={{ color: 'hsl(var(--background))' }}>
            "CitiSense has transformed how our community engages with local government. Submitting feedback and tracking improvements has never been easier."
          </p>
          <p className="mt-2 text-sm opacity-60" style={{ color: 'hsl(var(--background))' }}>
            — M. Santos | Urdaneta City, Pangasinan
          </p>
        </div>
      </div>

      {/* Right Auth Panel */}
      <div
        className="w-full lg:w-auto flex flex-col h-full relative transition-all duration-700 ease-in-out"
        style={{
          ...(view === 'admin'
            ? {
                background:
                  'radial-gradient(circle at top, hsl(var(--primary) / 0.28), transparent 55%), linear-gradient(to bottom right, hsl(var(--background)), hsl(var(--background) / 0.96))',
              }
            : {
                background: 'hsl(var(--background))',
              }),
          flex: (view === 'signup_step3' || view === 'admin') ? '1 1 100%' : '1 1 55%',
        }}
      >
        {/* Top bar */}
        <div className="flex justify-start items-center p-6 shrink-0 h-20">
          {view === 'login' ? (
            <button
              onClick={() => { setView('admin'); clearError(); }}
              className="text-sm font-medium px-4 py-2 rounded-md transition-colors hover:opacity-80 cursor-pointer"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              Log in as Admin
            </button>
          ) : view === 'signup_step1' ? (
            <button
              onClick={() => { setView('login'); clearError(); resetSignupState(); }}
              className="text-sm font-medium px-4 py-2 rounded-md transition-colors hover:opacity-80 cursor-pointer"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              Back to Log in
            </button>
          ) : view === 'forgot_step1' ? (
            <button
              onClick={() => { setView('login'); clearError(); resetForgotState(); }}
              className="text-sm font-medium px-4 py-2 rounded-md transition-colors hover:opacity-80 cursor-pointer"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              Back to Log in
            </button>
          ) : view === 'admin' ? (
            <button
              onClick={() => { setView('login'); clearError(); }}
              className="text-sm font-medium px-4 py-2 rounded-md transition-colors hover:opacity-80 cursor-pointer"
              style={{ color: 'hsl(var(--primary))' }}
            >
              Back to Log in
            </button>
          ) : null}
        </div>

        {/* Progress indicator for signup */}
        {(view.startsWith('signup_') || view.startsWith('forgot_')) && (
          <div className="flex justify-center items-center gap-2 px-6 pb-4">
            {[1, 2, 3].map((step) => {
              const currentStep = view.startsWith('signup_') ? getSignupStep() : getForgotStep();
              return (
                <div key={step} className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all"
                    style={{
                      background: currentStep >= step ? 'hsl(var(--primary))' : 'hsl(var(--muted))',
                      color: currentStep >= step ? 'hsl(var(--primary-foreground))' : 'hsl(var(--muted-foreground))',
                    }}
                  >
                    {currentStep > step ? <Check className="w-4 h-4" /> : step}
                  </div>
                  {step < 3 && (
                    <div
                      className="w-12 h-0.5 transition-all"
                      style={{
                        background: currentStep > step ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Centered Form */}
        <div className="flex-1 flex items-center justify-center px-6 pb-6 overflow-y-auto transition-all duration-700 ease-out">
          <div className="w-full max-w-sm space-y-5 transition-all duration-700 ease-out">
            {/* Heading */}
            <div className="space-y-1 text-center">
              <h1
                className="text-2xl font-bold tracking-tight"
                style={
                  view === 'admin'
                    ? { color: 'hsl(var(--primary))' }
                    : { color: 'hsl(var(--foreground))' }
                }
              >
                {view === 'login' && 'Welcome back'}
                {view === 'signup_step1' && 'Create an account'}
                {view === 'signup_step2' && 'Verify your identity'}
                {view === 'signup_step3' && 'Set up your profile'}
                {view === 'forgot_step1' && 'Forgot password'}
                {view === 'forgot_step2' && 'Check your email'}
                {view === 'forgot_step3' && 'Reset password'}
                {view === 'admin' && 'Admin Log in'}
              </h1>
              <p
                className="text-sm"
                style={{
                  color: 'hsl(var(--muted-foreground))',
                }}
              >
                {view === 'login' && 'Enter your details to log in'}
                {view === 'signup_step1' && 'Choose how you want to sign up'}
                {view === 'signup_step2' && (signupProvider === 'email' ? 'Enter the code we sent you' : 'Complete sign-in to continue')}
                {view === 'signup_step3' && 'Complete your profile to get started'}
                {view === 'forgot_step1' && 'Enter your email or username'}
                {view === 'forgot_step2' && 'Enter the code we sent you'}
                {view === 'forgot_step3' && 'Create your new password'}
                {view === 'admin' && 'Enter your admin password'}
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                className="flex items-center gap-3 p-3 border rounded-lg text-sm"
                style={{
                  background: 'hsl(var(--destructive) / 0.1)',
                  borderColor: 'hsl(var(--destructive) / 0.3)',
                  color: 'hsl(var(--destructive))',
                }}
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <p className="font-medium">{error}</p>
              </div>
            )}

            {/* Forms */}
            {view === 'login' && (
              <>
                <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleLogin(); }}>
                  <div className="space-y-1.5">
                    <Label htmlFor="username" className="text-sm font-medium">Email / Username</Label>
                    <Input id="username" type="text" placeholder="Enter your email / username" value={username} onChange={e => setUsername(e.target.value)} disabled={isLoading} className="h-10" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                      <button
                        type="button"
                        onClick={() => { setView('forgot_step1'); clearError(); }}
                        className="text-sm font-medium hover:underline transition-colors cursor-pointer"
                        style={{ color: 'hsl(var(--muted-foreground))' }}
                      >
                        Forgot your password?
                      </button>
                    </div>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        disabled={isLoading}
                        className="h-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(prev => !prev)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <Button type="submit" className="w-full h-10 font-semibold cursor-pointer" disabled={isLoading}
                    style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                  >
                    {isLoading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Logging in...</>) : 'Log in'}
                  </Button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 pt-4 cursor-default select-none">
                  <div className="flex-1 border-t" style={{ borderColor: 'hsl(var(--border))' }} />
                  <span className="text-xs uppercase" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    Or continue with
                  </span>
                  <div className="flex-1 border-t" style={{ borderColor: 'hsl(var(--border))' }} />
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="h-10 font-medium cursor-pointer"
                    disabled={isLoading}
                    onClick={() => handleSocialLogin('google')}
                    style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A11.96 11.96 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l3.56-2.77.01-.53z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Google
                  </Button>
                  <Button
                    variant="outline"
                    className="h-10 font-medium cursor-pointer"
                    disabled={isLoading}
                    onClick={() => handleSocialLogin('facebook')}
                    style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </Button>
                </div>

                {/* Sign up link */}
                <p className="text-center text-sm pt-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setView('signup_step1'); clearError(); }}
                    className="hover:opacity-80 cursor-pointer"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    Sign up
                  </button>
                </p>
              </>
            )}

            {/* Forgot Password Step 1: Enter email or username */}
            {view === 'forgot_step1' && (
              <>
                <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleForgotStep1(); }}>
                  <div className="space-y-1.5">
                    <Label htmlFor="forgotIdentifier" className="text-sm font-medium">Email / Username</Label>
                    <Input
                      id="forgotIdentifier"
                      type="text"
                      placeholder="Enter your email or username"
                      value={forgotIdentifier}
                      onChange={e => { setForgotIdentifier(e.target.value); setIsSocialOnlyAccount(false); }}
                      disabled={isLoading}
                      className="h-10"
                    />
                  </div>

                  {/* Social-only account warning */}
                  {isSocialOnlyAccount && (
                    <div
                      className="flex items-center gap-3 p-3 border rounded-lg text-sm"
                      style={{
                        background: 'hsl(var(--muted) / 0.5)',
                        borderColor: 'hsl(var(--border))',
                        color: 'hsl(var(--muted-foreground))',
                      }}
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <p>This account uses social login (Google/Facebook). Please use your social provider to log in.</p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full h-10 font-semibold cursor-pointer"
                    disabled={isLoading || isSocialOnlyAccount}
                    style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                  >
                    {isLoading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...</>) : 'Continue'}
                  </Button>
                </form>

                {/* Back to login */}
                <p className="text-center text-sm pt-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  Remember your password?{' '}
                  <button
                    type="button"
                    onClick={() => { setView('login'); clearError(); resetForgotState(); }}
                    className="hover:opacity-80 cursor-pointer"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    Log in
                  </button>
                </p>
              </>
            )}

            {/* Forgot Password Step 2: Verification code */}
            {view === 'forgot_step2' && (
              <div className="space-y-6">
                <p className="text-center text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  We sent a verification code to{' '}
                  <span className="font-medium" style={{ color: 'hsl(var(--foreground))' }}>
                    {forgotEmail}
                  </span>
                </p>

                {/* Code input */}
                <div className="flex justify-center gap-2">
                  {forgotVerificationCode.map((digit, index) => (
                    <Input
                      key={index}
                      ref={el => { forgotVerificationInputRefs.current[index] = el; }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleForgotVerificationCodeChange(index, e.target.value)}
                      onKeyDown={e => handleForgotVerificationKeyDown(index, e)}
                      className="w-10 h-12 text-center text-lg font-semibold"
                      disabled={isLoading}
                    />
                  ))}
                </div>

                <Button
                  onClick={handleForgotVerifyCode}
                  className="w-full h-10 font-semibold cursor-pointer"
                  disabled={isLoading}
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                >
                  {isLoading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Verifying...</>) : 'Verify'}
                </Button>

                <p className="text-center text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  Didn't receive the code?{' '}
                  <button
                    type="button"
                    onClick={() => { /* TODO: Resend code */ }}
                    className="font-medium hover:opacity-80 cursor-pointer"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    Resend
                  </button>
                </p>
              </div>
            )}

            {/* Forgot Password Step 3: New password */}
            {view === 'forgot_step3' && (
              <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleResetPassword(); }}>
                <div className="space-y-1.5">
                  <Label htmlFor="forgotNewPassword" className="text-sm font-medium">New Password</Label>
                  <div className="relative">
                    <Input
                      id="forgotNewPassword"
                      type={showForgotNewPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={forgotNewPassword}
                      onChange={e => setForgotNewPassword(e.target.value)}
                      disabled={isLoading}
                      className="h-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowForgotNewPassword(prev => !prev)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      disabled={isLoading}
                    >
                      {showForgotNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="forgotConfirmPassword" className="text-sm font-medium">Confirm Password</Label>
                  <div className="relative">
                    <Input
                      id="forgotConfirmPassword"
                      type={showForgotConfirmPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={forgotConfirmPassword}
                      onChange={e => setForgotConfirmPassword(e.target.value)}
                      disabled={isLoading}
                      className="h-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowForgotConfirmPassword(prev => !prev)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      disabled={isLoading}
                    >
                      {showForgotConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Password mismatch warning */}
                {forgotConfirmPassword && forgotNewPassword !== forgotConfirmPassword && (
                  <p className="text-xs" style={{ color: 'hsl(var(--destructive))' }}>
                    Passwords do not match
                  </p>
                )}

                <Button
                  type="submit"
                  className="w-full h-10 font-semibold cursor-pointer"
                  disabled={isLoading || (forgotConfirmPassword.length > 0 && forgotNewPassword !== forgotConfirmPassword)}
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                >
                  {isLoading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Resetting...</>) : 'Reset Password'}
                </Button>
              </form>
            )}

            {/* Signup Step 1: Email or Social */}
            {view === 'signup_step1' && (
              <>
                <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleEmailSignup(); }}>
                  <div className="space-y-1.5">
                    <Label htmlFor="signupEmail" className="text-sm font-medium">Email</Label>
                    <Input
                      id="signupEmail"
                      type="email"
                      placeholder="Enter your email"
                      value={signupEmail}
                      onChange={e => setSignupEmail(e.target.value)}
                      disabled={isLoading}
                      className="h-10"
                    />
                  </div>
                  <Button type="submit" className="w-full h-10 font-semibold cursor-pointer" disabled={isLoading}
                    style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                  >
                    {isLoading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Continuing...</>) : 'Continue with Email'}
                  </Button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 pt-2 cursor-default select-none">
                  <div className="flex-1 border-t" style={{ borderColor: 'hsl(var(--border))' }} />
                  <span className="text-xs uppercase" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    Or continue with
                  </span>
                  <div className="flex-1 border-t" style={{ borderColor: 'hsl(var(--border))' }} />
                </div>

                {/* Social Signup */}
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="h-10 font-medium cursor-pointer"
                    disabled={isLoading}
                    onClick={() => handleSocialSignup('google')}
                    style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A11.96 11.96 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l3.56-2.77.01-.53z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Google
                  </Button>
                  <Button
                    variant="outline"
                    className="h-10 font-medium cursor-pointer"
                    disabled={isLoading}
                    onClick={() => handleSocialSignup('facebook')}
                    style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </Button>
                </div>

                {/* Login link */}
                <p className="text-center text-sm pt-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setView('login'); clearError(); resetSignupState(); }}
                    className="hover:opacity-80 cursor-pointer"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    Log in
                  </button>
                </p>
              </>
            )}

            {/* Signup Step 2: Verification */}
            {view === 'signup_step2' && (
              <div className="space-y-6">
                {signupProvider === 'email' ? (
                  <>
                    <p className="text-center text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      We sent a verification code to{' '}
                      <span className="font-medium" style={{ color: 'hsl(var(--foreground))' }}>
                        {signupEmail}
                      </span>
                    </p>

                    {/* Code input */}
                    <div className="flex justify-center gap-2">
                      {verificationCode.map((digit, index) => (
                        <Input
                          key={index}
                          ref={el => { verificationInputRefs.current[index] = el; }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={e => handleVerificationCodeChange(index, e.target.value)}
                          onKeyDown={e => handleVerificationKeyDown(index, e)}
                          className="w-10 h-12 text-center text-lg font-semibold"
                          disabled={isLoading}
                        />
                      ))}
                    </div>

                    <Button
                      onClick={handleVerifyCode}
                      className="w-full h-10 font-semibold cursor-pointer"
                      disabled={isLoading}
                      style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                    >
                      {isLoading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Verifying...</>) : 'Verify'}
                    </Button>

                    <p className="text-center text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      Didn't receive the code?{' '}
                      <button
                        type="button"
                        onClick={() => { /* TODO: Resend code */ }}
                        className="font-medium hover:opacity-80 cursor-pointer"
                        style={{ color: 'hsl(var(--foreground))' }}
                      >
                        Resend
                      </button>
                    </p>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col items-center gap-4 py-8">
                      <Loader2 className="w-12 h-12 animate-spin" style={{ color: 'hsl(var(--primary))' }} />
                      <p className="text-center text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        Confirming your {signupProvider === 'google' ? 'Google' : 'Facebook'} account...
                      </p>
                      <p className="text-center text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        Please complete the sign-in in the popup window
                      </p>
                    </div>

                    <Button
                      onClick={() => setView('signup_step3')}
                      variant="outline"
                      className="w-full h-10 font-medium cursor-pointer"
                      style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                    >
                      Continue (Dev)
                    </Button>
                  </>
                )}
              </div>
            )}

            {/* Signup Step 3: Profile Setup */}
            {view === 'signup_step3' && (
              <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleCompleteSignup(); }}>
                {/* Icon Picker */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-center block">Choose your icon</Label>
                  <div className="relative flex flex-col items-center">
                    {/* Selected Icon */}
                    <button
                      type="button"
                      onClick={() => setShowIconPicker(prev => !prev)}
                      className="w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-105 shadow-lg"
                      style={{ background: profileIcons[signupProfile.selectedIcon].gradient }}
                    >
                      {(() => {
                        const selectedItem = profileIcons[signupProfile.selectedIcon];
                        if (selectedItem.icon === null) {
                          return <span className="text-white font-bold text-xl">CS</span>;
                        }
                        const SelectedIcon = selectedItem.icon;
                        return <SelectedIcon className="w-7 h-7 text-white" strokeWidth={2} />;
                      })()}
                    </button>
                    
                    {/* Floating Icon Picker Overlay */}
                    <div 
                      className="absolute top-20 z-50 transition-all duration-300 ease-in-out"
                      style={{
                        filter: 'drop-shadow(0 10px 25px rgba(0,0,0,0.2))',
                        opacity: showIconPicker ? 1 : 0,
                        transform: showIconPicker ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(-10px)',
                        pointerEvents: showIconPicker ? 'auto' : 'none',
                      }}
                    >
                      {/* Arrow pointer */}
                      <div 
                        className="w-4 h-4 mx-auto -mb-2"
                        style={{
                          background: 'hsl(var(--popover))',
                          transform: 'rotate(45deg)',
                        }}
                      />
                      {/* Picker content */}
                      <div 
                        className="grid grid-cols-4 gap-3 p-4 rounded-xl"
                        style={{ 
                          background: 'hsl(var(--popover))',
                          border: '1px solid hsl(var(--border))',
                        }}
                      >
                        {profileIcons.map((item, index) => {
                          const IconComponent = item.icon;
                          const isSelected = signupProfile.selectedIcon === index;
                          return (
                            <button
                              key={index}
                              type="button"
                              onClick={() => {
                                setSignupProfile(prev => ({ ...prev, selectedIcon: index }));
                                setShowIconPicker(false);
                              }}
                              className="w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110"
                              style={{
                                background: item.gradient,
                                boxShadow: isSelected ? '0 0 0 3px hsl(var(--primary))' : '0 2px 8px rgba(0,0,0,0.15)',
                              }}
                            >
                              {IconComponent === null ? (
                                <span className="text-white font-bold text-xl">CS</span>
                              ) : (
                                <IconComponent className="w-7 h-7 text-white" strokeWidth={2} />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="profileUsername" className="text-sm font-medium">Username</Label>
                    <Input
                      id="profileUsername"
                      type="text"
                      placeholder="Choose a username"
                      value={signupProfile.username}
                      onChange={e => setSignupProfile(prev => ({ ...prev, username: e.target.value }))}
                      disabled={isLoading}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="profileCitiId" className="text-sm font-medium">Citi ID</Label>
                    <div className="flex items-center h-10 px-3 rounded-md border" style={{ background: 'hsl(var(--muted))', borderColor: 'hsl(var(--border))' }}>
                      <span className="text-sm font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>#</span>
                      <span className="text-sm font-medium ml-1" style={{ color: 'hsl(var(--foreground))' }}>{signupProfile.citiId}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="profilePassword" className="text-sm font-medium">Password</Label>
                  <div className="relative">
                    <Input
                      id="profilePassword"
                      type={showSignupPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={signupProfile.password}
                      onChange={e => setSignupProfile(prev => ({ ...prev, password: e.target.value }))}
                      disabled={isLoading}
                      className="h-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPassword(prev => !prev)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      disabled={isLoading}
                    >
                      {showSignupPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="profileConfirmPassword" className="text-sm font-medium">Confirm Password</Label>
                  <div className="relative">
                    <Input
                      id="profileConfirmPassword"
                      type={showSignupConfirmPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={signupProfile.confirmPassword}
                      onChange={e => setSignupProfile(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      disabled={isLoading}
                      className="h-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupConfirmPassword(prev => !prev)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      disabled={isLoading}
                    >
                      {showSignupConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full h-10 font-semibold cursor-pointer" disabled={isLoading}
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                >
                  {isLoading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating account...</>) : 'Complete Signup'}
                </Button>
              </form>
            )}

            {view === 'admin' && (
              <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleAdminLogin(); }}>
                <div className="space-y-1.5">
                  <Label htmlFor="adminPassword" className="text-sm font-medium">Password</Label>
                  <div className="relative">
                    <Input
                      id="adminPassword"
                      type={showAdminPassword ? 'text' : 'password'}
                      placeholder="Enter your admin password"
                      value={adminPassword}
                      onChange={e => setAdminPassword(e.target.value)}
                      disabled={isLoading}
                      className="h-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowAdminPassword(prev => !prev)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      disabled={isLoading}
                    >
                      {showAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full h-10 font-semibold cursor-pointer"
                  disabled={isLoading}
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    'Log in'
                  )}
                </Button>
              </form>
            )}

            {/* Footer - only show on signup steps */}
            {(view === 'signup_step1' || view === 'signup_step3') && (
              <p className="text-center text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                By clicking continue, you agree to our{' '}
                <a href="#" className="hover:opacity-80" style={{ color: 'hsl(var(--foreground))' }}>
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="hover:opacity-80" style={{ color: 'hsl(var(--foreground))' }}>
                  Privacy Policy
                </a>.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
