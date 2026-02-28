// Theme configuration - Maps to tailwind.config.ts
export const Colors = {
  primary: '#2A78FF',
  primaryLight: '#5895FF',
  primaryDark: '#1F5AC9',
  inputFill: '#E8F1FF',
  inputFillFocus: '#D4E5FF',
  error: '#F44336',
  errorLight: '#FFEBEE',
  success: '#22C55E',
  successLight: '#DFFCE7',
  text: {
    primary: '#111827',
    secondary: '#6B7280',
    tertiary: '#9CA3AF',
    disabled: '#D1D5DB',
    light: '#FFFFFF',
  },
  surface: '#FFFFFF',
  background: '#F8F9FA',
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
};

export const Spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
};

export const Typography = {
  display: {
    fontSize: '48px',
    lineHeight: '56px',
    fontWeight: 700,
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  },
  h1: {
    fontSize: '32px',
    lineHeight: '40px',
    fontWeight: 700,
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
    letterSpacing: '-0.5px',
  },
  h2: {
    fontSize: '28px',
    lineHeight: '36px',
    fontWeight: 700,
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
    letterSpacing: '-0.3px',
  },
  h3: {
    fontSize: '24px',
    lineHeight: '32px',
    fontWeight: 700,
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  },
  h4: {
    fontSize: '20px',
    lineHeight: '28px',
    fontWeight: 600,
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  },
  body1: {
    fontSize: '16px',
    lineHeight: '24px',
    fontWeight: 400,
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  },
  body2: {
    fontSize: '14px',
    lineHeight: '20px',
    fontWeight: 400,
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  },
  label: {
    fontSize: '13px',
    lineHeight: '18px',
    fontWeight: 500,
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  },
  caption: {
    fontSize: '12px',
    lineHeight: '16px',
    fontWeight: 400,
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  },
};

export const BorderRadius = 14;

export const Transitions = {
  fast: 'all 0.15s ease-in-out',
  normal: 'all 0.2s ease-in-out',
  slow: 'all 0.3s ease-in-out',
};

export const Shadows = {
  sm: '0 2px 4px rgba(0, 0, 0, 0.1)',
  input: '0 1px 3px rgba(0, 0, 0, 0.08)',
  button: '0 2px 6px rgba(42, 120, 255, 0.15)',
  focus: '0 0 0 3px rgba(42, 120, 255, 0.1)',
  medium: '0 4px 12px rgba(0, 0, 0, 0.12)',
  large: '0 8px 24px rgba(0, 0, 0, 0.15)',
};

export const FocusStyles = {
  outline: `2px solid ${Colors.primary}`,
  offset: '2px',
};

export const InputStyles = {
  height: '54px',
  borderRadius: `${BorderRadius}px`,
  padding: `${Spacing.md} ${Spacing.lg}`,
};

export const ButtonPresets = {
  primary: {
    backgroundColor: Colors.primary,
    color: 'white',
    border: `2px solid ${Colors.primary}`,
    borderRadius: `${BorderRadius}px`,
  },
  secondary: {
    backgroundColor: 'transparent',
    color: Colors.primary,
    border: `2px solid ${Colors.primary}`,
    borderRadius: `${BorderRadius}px`,
  },
};
