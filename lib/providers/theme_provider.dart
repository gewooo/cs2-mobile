import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

// Key for storing theme preference
const String _themePreferenceKey = 'user_preferred_dark_mode';

// Theme mode provider
final themeModeProvider = StateNotifierProvider<ThemeModeNotifier, ThemeMode>((ref) {
  return ThemeModeNotifier();
});

class ThemeModeNotifier extends StateNotifier<ThemeMode> {
  ThemeModeNotifier() : super(ThemeMode.light) {
    _loadPreference();
  }

  // Load user's preferred theme from storage
  Future<void> _loadPreference() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final prefersDarkMode = prefs.getBool(_themePreferenceKey) ?? false;
      state = prefersDarkMode ? ThemeMode.dark : ThemeMode.light;
    } catch (e) {
      // Default to light mode if loading fails
      state = ThemeMode.light;
    }
  }

  // Save user's preferred theme to storage
  Future<void> _savePreference(bool isDarkMode) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool(_themePreferenceKey, isDarkMode);
    } catch (e) {
      // Ignore save errors
    }
  }

  void toggleTheme() {
    final newMode = state == ThemeMode.light ? ThemeMode.dark : ThemeMode.light;
    state = newMode;
    _savePreference(newMode == ThemeMode.dark);
  }

  void setLightMode() {
    state = ThemeMode.light;
    _savePreference(false);
  }

  void setDarkMode() {
    state = ThemeMode.dark;
    _savePreference(true);
  }

  bool get isDarkMode => state == ThemeMode.dark;
}

// Helper to check if dark mode is active
final isDarkModeProvider = Provider<bool>((ref) {
  return ref.watch(themeModeProvider) == ThemeMode.dark;
});
