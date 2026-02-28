const config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // shadcn/ui colors
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: 'hsl(var(--card))',
        'card-foreground': 'hsl(var(--card-foreground))',
        popover: 'hsl(var(--popover))',
        'popover-foreground': 'hsl(var(--popover-foreground))',
        muted: 'hsl(var(--muted))',
        'muted-foreground': 'hsl(var(--muted-foreground))',
        accent: 'hsl(var(--accent))',
        'accent-foreground': 'hsl(var(--accent-foreground))',
        destructive: 'hsl(var(--destructive))',
        'destructive-foreground': 'hsl(var(--destructive-foreground))',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        primary: 'hsl(var(--primary))',
        'primary-foreground': 'hsl(var(--primary-foreground))',
        secondary: 'hsl(var(--secondary))',
        'secondary-foreground': 'hsl(var(--secondary-foreground))',
        
        // Custom CitiSense colors (for backward compatibility)
        'primary-light': '#5895FF',
        'primary-dark': '#1F5AC9',
        'input-fill': '#E8F1FF',
        'input-fill-focus': '#D4E5FF',
        error: '#F44336',
        'error-light': '#FFEBEE',
        success: '#22C55E',
        'success-light': '#DFFCE7',
        text: {
          primary: '#111827',
          secondary: '#6B7280',
          tertiary: '#9CA3AF',
          disabled: '#D1D5DB',
          light: '#FFFFFF',
        },
        surface: '#FFFFFF',
        'border-light': '#F3F4F6',
      },
      fontFamily: {
        inter: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'display': ['48px', { lineHeight: '56px', fontWeight: '700' }],
        'h1': ['32px', { lineHeight: '40px', fontWeight: '700', letterSpacing: '-0.5px' }],
        'h2': ['28px', { lineHeight: '36px', fontWeight: '700', letterSpacing: '-0.3px' }],
        'h3': ['24px', { lineHeight: '32px', fontWeight: '700' }],
        'h4': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'body1': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body2': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'label': ['13px', { lineHeight: '18px', fontWeight: '500' }],
        'caption': ['12px', { lineHeight: '16px', fontWeight: '400' }],
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        xxl: '48px',
      },
      borderRadius: {
        default: '14px',
      },
      boxShadow: {
        'sm': '0 2px 4px rgba(0, 0, 0, 0.1)',
        'input': '0 1px 3px rgba(0, 0, 0, 0.08)',
        'button': '0 2px 6px rgba(42, 120, 255, 0.15)',
        'focus': '0 0 0 3px rgba(42, 120, 255, 0.1)',
        'medium': '0 4px 12px rgba(0, 0, 0, 0.12)',
        'large': '0 8px 24px rgba(0, 0, 0, 0.15)',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '200ms',
        'slow': '300ms',
      },
      transitionTimingFunction: {
        'default': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      height: {
        'input': '54px',
        'button': '54px',
        'button-small': '44px',
        'button-large': '60px',
        'social-button': '52px',
        '44px': '44px',
      },
      width: {
        'social-button': '52px',
        '44px': '44px',
      },
      borderWidth: {
        '3': '3px',
        '1.5': '1.5px',
      },
      minHeight: {
        'screen': '100vh',
      },
    },
  },
  plugins: [],
};

export default config;
