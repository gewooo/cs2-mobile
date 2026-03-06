// Theme configuration - Maps to web app theme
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
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  text: {
    primary: '#111827',
    secondary: '#6B7280',
    tertiary: '#9CA3AF',
    disabled: '#D1D5DB',
    light: '#FFFFFF',
  },
  surface: '#FFFFFF',
  background: '#F8F9FA',
  muted: '#F1F5F9',
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  
  // Category colors
  category: {
    complaint: { bg: '#FEF3C7', text: '#B45309' },
    suggestion: { bg: '#FEF9C3', text: '#A16207' },
    compliment: { bg: '#DBEAFE', text: '#1D4ED8' },
  },
  
  // Status colors
  status: {
    inProgress: { bg: '#DBEAFE', text: '#1D4ED8' },
    resolved: { bg: '#DCFCE7', text: '#15803D' },
    onHold: { bg: '#FEF3C7', text: '#B45309' },
  },

  // Light/Dark theme variations
  light: {
    text: '#11181C',
    background: '#FFFFFF',
    tint: '#2A78FF',
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: '#2A78FF',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: '#FFFFFF',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#FFFFFF',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const FontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
};

export const FontWeights = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};
