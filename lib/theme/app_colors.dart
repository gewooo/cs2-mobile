import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/providers/theme_provider.dart';

/// Centralized color configuration for the entire app
/// Provides both light and dark mode colors

class AppColors {
  // ==========================================
  //           LIGHT MODE COLORS
  // ==========================================
  static const Color lightBackground = Color(0xFFFAFAFA);
  static const Color lightSurface = Colors.white;
  static const Color lightCard = Colors.white;
  static const Color lightInputBackground = Color(0xFFEFF3F8);
  static const Color lightDivider = Color(0xFFEEEEEE);
  
  // Light mode text colors
  static const Color lightTextPrimary = Color(0xFF333333);
  static const Color lightTextSecondary = Color(0xFF666666);
  static const Color lightTextTertiary = Color(0xFF999999);
  static const Color lightTextHint = Color(0xFF999999);
  
  // Light mode icon colors
  static const Color lightIconPrimary = Color(0xFF666666);
  static const Color lightIconSecondary = Colors.grey;
  
  // ==========================================
  //           DARK MODE COLORS
  // ==========================================
  static const Color darkBackground = Color(0xFF121212);
  static const Color darkSurface = Color(0xFF1E1E1E);
  static const Color darkCard = Color(0xFF1E1E1E);
  static const Color darkInputBackground = Color(0xFF2A2A2A);
  static const Color darkDivider = Color(0xFF2A2A2A);
  
  // Dark mode text colors
  static const Color darkTextPrimary = Colors.white;
  static const Color darkTextSecondary = Color(0xB3FFFFFF); // white70
  static const Color darkTextTertiary = Color(0x99FFFFFF); // white60
  static const Color darkTextHint = Color(0x8AFFFFFF); // white54
  
  // Dark mode icon colors
  static const Color darkIconPrimary = Color(0x99FFFFFF); // white60
  static const Color darkIconSecondary = Color(0x8AFFFFFF); // white54

  // ==========================================
  //           ACCENT COLORS (Same for both)
  // ==========================================
  static const Color primary = Colors.blue;
  static const Color primaryLight = Color(0xFFEAF6FF);
  static const Color accent = Colors.blueAccent;
  static const Color error = Colors.red;
  static const Color success = Color(0xFF00BB3E);
  static const Color warning = Colors.orange;
  static const Color amber = Colors.amber;
}

/// Helper class that provides colors based on current theme mode
/// Use with ref.watch(appColorsProvider) in ConsumerWidget
class AppColorScheme {
  final bool isDarkMode;
  
  AppColorScheme({required this.isDarkMode});
  
  // Background colors
  Color get background => isDarkMode ? AppColors.darkBackground : AppColors.lightBackground;
  Color get surface => isDarkMode ? AppColors.darkSurface : AppColors.lightSurface;
  Color get card => isDarkMode ? AppColors.darkCard : AppColors.lightCard;
  Color get inputBackground => isDarkMode ? AppColors.darkInputBackground : AppColors.lightInputBackground;
  Color get divider => isDarkMode ? AppColors.darkDivider : AppColors.lightDivider;
  
  // Text colors
  Color get textPrimary => isDarkMode ? AppColors.darkTextPrimary : AppColors.lightTextPrimary;
  Color get textSecondary => isDarkMode ? AppColors.darkTextSecondary : AppColors.lightTextSecondary;
  Color get textTertiary => isDarkMode ? AppColors.darkTextTertiary : AppColors.lightTextTertiary;
  Color get textHint => isDarkMode ? AppColors.darkTextHint : AppColors.lightTextHint;
  
  // Icon colors
  Color get iconPrimary => isDarkMode ? AppColors.darkIconPrimary : AppColors.lightIconPrimary;
  Color get iconSecondary => isDarkMode ? AppColors.darkIconSecondary : AppColors.lightIconSecondary;
  
  // Accent colors (same for both modes)
  Color get primary => AppColors.primary;
  Color get primaryLight => isDarkMode ? AppColors.primary.withValues(alpha: 0.2) : AppColors.primaryLight;
  Color get accent => AppColors.accent;
  Color get error => AppColors.error;
  Color get success => AppColors.success;
  Color get warning => AppColors.warning;
  Color get amber => AppColors.amber;
  
  // Shadow color
  Color get shadow => isDarkMode 
      ? Colors.black.withValues(alpha: 0.4) 
      : Colors.black.withValues(alpha: 0.08);
  
  Color get panelShadow => Colors.black.withValues(alpha: 0.15);
}

/// Provider for easy access to color scheme
final appColorsProvider = Provider<AppColorScheme>((ref) {
  final isDarkMode = ref.watch(isDarkModeProvider);
  return AppColorScheme(isDarkMode: isDarkMode);
});
