import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/shadcn/button';
import { Input } from '../components/shadcn/input';
import { Label } from '../components/shadcn/label';
import { AlertCircle, Loader2, Eye, EyeOff } from 'lucide-react';
import Logo from '../components/Logo';

// Background images
import bg1 from '../assets/bg1.svg';
import bg2 from '../assets/bg2.svg';
import bg3 from '../assets/bg3.svg';

const backgroundImages = [bg1, bg2, bg3];

type AuthView = 'login' | 'social_setup' | 'admin';

export default function AuthScreen() {
  const { login, signup, loginWithGoogle, loginWithFacebook, loginAsAdmin, isLoading, error, clearError } = useAuth();
  const [view, setView] = useState<AuthView>('login');
  const [rememberMe, setRememberMe] = useState(false);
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

  // Social account setup state (for new accounts)
  const [socialReg, setSocialReg] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });

  const DEV_BYPASS_VALIDATION = true;

  const handleLogin = async () => {
    if (!DEV_BYPASS_VALIDATION && (!username || !password)) return;
    await login(username, password);
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    clearError();
    try {
      // In a real app, we'd check if the user exists in Supabase/DB
      // For now, let's simulate that if it's the first time, we show the setup
      const isNewAccount = true; // Mocked detection

      if (provider === 'google') await loginWithGoogle();
      else await loginWithFacebook();

      if (isNewAccount) {
        setView('social_setup');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSocialRegister = async () => {
    if (!DEV_BYPASS_VALIDATION && (!socialReg.username || !socialReg.password || socialReg.password !== socialReg.confirmPassword)) return;

    // In a real app, this would finalize the account setup
    // For now, we simulate signing up and then being logged in
    await signup('social@example.com', socialReg.password, 'Social User', socialReg.username);
  };

  const handleAdminLogin = async () => {
    await loginAsAdmin(adminPassword);
  };

  return (
    <div className="h-screen flex overflow-hidden" style={{ background: 'hsl(var(--background))' }}>
      {/* Left Branded Panel */}
      <div
        className="hidden lg:flex lg:w-2/5 relative flex-col justify-between p-10 overflow-hidden"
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
        className="w-full lg:w-3/5 flex flex-col h-full relative transition-all duration-700 ease-out"
        style={
          view === 'admin'
            ? {
                background:
                  'radial-gradient(circle at top, hsl(var(--primary) / 0.28), transparent 55%), linear-gradient(to bottom right, hsl(var(--background)), hsl(var(--background) / 0.96))',
              }
            : {
                background: 'hsl(var(--background))',
              }
        }
      >
        {/* Top bar */}
        <div className="flex justify-start items-center p-6 shrink-0 h-20">
          {view === 'login' ? (
            <button
              onClick={() => { setView('admin'); clearError(); }}
              className="text-sm font-medium px-4 py-2 rounded-md transition-colors hover:opacity-80 cursor-pointer"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              Login as Admin
            </button>
          ) : (
            <button
              onClick={() => { setView('login'); clearError(); }}
              className="text-sm font-medium px-4 py-2 rounded-md transition-colors hover:opacity-80 cursor-pointer"
              style={
                view === 'admin'
                  ? { color: 'hsl(var(--primary))' }
                  : { color: 'hsl(var(--foreground))' }
              }
            >
              Back to Login
            </button>
          )}
        </div>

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
                {view === 'social_setup' && 'Create an account'}
                {view === 'admin' && 'Admin Login'}
              </h1>
              <p
                className="text-sm"
                style={{
                  color: 'hsl(var(--muted-foreground))',
                }}
              >
                {view === 'login' && 'Enter your details to log in'}
                {view === 'social_setup' && 'Complete your profile to get started'}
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
                    <Label htmlFor="username" className="text-sm font-medium">Username</Label>
                    <Input id="username" type="text" placeholder="Enter your username" value={username} onChange={e => setUsername(e.target.value)} disabled={isLoading} className="h-10" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="password" className="text-sm font-medium">Password</Label>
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

                  {/* Remember me & Forgot password */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={e => setRememberMe(e.target.checked)}
                        className="w-4 h-4 rounded"
                        style={{ accentColor: 'hsl(var(--primary))' }}
                      />
                      <span className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>Remember me</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => { /* TODO: Forgot password flow */ }}
                      className="text-sm font-medium hover:underline transition-colors cursor-pointer"
                      style={{ color: 'hsl(var(--primary))' }}
                    >
                      Forgot password?
                    </button>
                  </div>

                  <Button type="submit" className="w-full h-10 font-semibold cursor-pointer" disabled={isLoading}
                    style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                  >
                    {isLoading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Logging in...</>) : 'Login'}
                  </Button>
                </form>

                {/* Divider */}
                <div className="relative pt-4">
                  <div className="absolute inset-0 flex items-center pt-4">
                    <div className="w-full border-t" style={{ borderColor: 'hsl(var(--border))' }} />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase cursor-default select-none">
                    <span className="px-2" style={{ background: 'transparent', color: 'hsl(var(--muted-foreground))' }}>
                      Or continue with
                    </span>
                  </div>
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-1 gap-3">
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
                </div>
              </>
            )}

            {view === 'social_setup' && (
              <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleSocialRegister(); }}>
                <div className="space-y-1.5">
                  <Label htmlFor="socialUsername" className="text-sm font-medium">Username</Label>
                  <Input id="socialUsername" type="text" placeholder="Choose a username" value={socialReg.username} onChange={e => setSocialReg(r => ({ ...r, username: e.target.value }))} disabled={isLoading} className="h-10" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="socialPassword" className="text-sm font-medium">Create Password</Label>
                  <Input id="socialPassword" type="password" placeholder="••••••••" value={socialReg.password} onChange={e => setSocialReg(r => ({ ...r, password: e.target.value }))} disabled={isLoading} className="h-10" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="socialConfirmPassword" className="text-sm font-medium">Confirm Password</Label>
                  <Input id="socialConfirmPassword" type="password" placeholder="••••••••" value={socialReg.confirmPassword} onChange={e => setSocialReg(r => ({ ...r, confirmPassword: e.target.value }))} disabled={isLoading} className="h-10" />
                </div>

                <div className="flex items-center">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={e => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded"
                      style={{ accentColor: 'hsl(var(--primary))' }}
                    />
                    <span className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>Remember me</span>
                  </label>
                </div>

                <Button type="submit" className="w-full h-10 font-semibold cursor-pointer" disabled={isLoading}
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                >
                  {isLoading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Setting up...</>) : 'Register'}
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
                    'Login'
                  )}
                </Button>
              </form>
            )}

            {/* Footer */}
            <p className="text-center text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
              By clicking continue, you agree to our{' '}
              <a href="#" className="underline underline-offset-4 hover:opacity-80" style={{ color: 'hsl(var(--foreground))' }}>
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="underline underline-offset-4 hover:opacity-80" style={{ color: 'hsl(var(--foreground))' }}>
                Privacy Policy
              </a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
