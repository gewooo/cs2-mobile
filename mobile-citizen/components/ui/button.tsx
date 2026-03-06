import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import { Colors, BorderRadius, FontSizes, Spacing } from '@/constants/colors';

type ButtonVariant = 'default' | 'outline' | 'ghost' | 'destructive';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

interface ButtonProps {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({
  children,
  variant = 'default',
  size = 'md',
  disabled = false,
  loading = false,
  onPress,
  style,
  textStyle,
}: ButtonProps) {
  const getBackgroundColor = () => {
    if (disabled) return Colors.border;
    switch (variant) {
      case 'default':
        return Colors.primary;
      case 'outline':
        return 'transparent';
      case 'ghost':
        return 'transparent';
      case 'destructive':
        return Colors.error;
      default:
        return Colors.primary;
    }
  };

  const getTextColor = () => {
    if (disabled) return Colors.text.disabled;
    switch (variant) {
      case 'default':
        return Colors.text.light;
      case 'outline':
        return Colors.primary;
      case 'ghost':
        return Colors.text.primary;
      case 'destructive':
        return Colors.text.light;
      default:
        return Colors.text.light;
    }
  };

  const getBorderColor = () => {
    if (disabled) return Colors.border;
    if (variant === 'outline') return Colors.border;
    return 'transparent';
  };

  const getSizeStyles = (): ViewStyle => {
    switch (size) {
      case 'sm':
        return { paddingVertical: Spacing.xs, paddingHorizontal: Spacing.sm, minHeight: 32 };
      case 'md':
        return { paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md, minHeight: 40 };
      case 'lg':
        return { paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg, minHeight: 48 };
      case 'icon':
        return { width: 40, height: 40, paddingHorizontal: 0, paddingVertical: 0 };
      default:
        return { paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md, minHeight: 40 };
    }
  };

  const getTextSize = () => {
    switch (size) {
      case 'sm':
        return FontSizes.xs;
      case 'md':
        return FontSizes.sm;
      case 'lg':
        return FontSizes.base;
      default:
        return FontSizes.sm;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        getSizeStyles(),
        {
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
          borderWidth: variant === 'outline' ? 1 : 0,
        },
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getTextColor()} />
      ) : (
        <Text
          style={[
            styles.text,
            { color: getTextColor(), fontSize: getTextSize() },
            textStyle,
          ]}
        >
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  text: {
    fontWeight: '600',
  },
});
