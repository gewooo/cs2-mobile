import 'package:flutter/foundation.dart' show kIsWeb, defaultTargetPlatform, TargetPlatform;

/// Enum to identify the current platform
enum AppPlatform { web, mobile, desktop }

/// Utility class to detect platform and provide platform-specific configuration
class PlatformConfig {
  static late final AppPlatform _platform;

  /// Initialize platform detection (must be called in main)
  static void init() {
    _platform = _detectPlatform();
  }

  /// Detect the current platform
  static AppPlatform _detectPlatform() {
    if (kIsWeb) {
      return AppPlatform.web;
    }

    switch (defaultTargetPlatform) {
      case TargetPlatform.android:
      case TargetPlatform.iOS:
        return AppPlatform.mobile;
      case TargetPlatform.windows:
      case TargetPlatform.macOS:
      case TargetPlatform.linux:
        return AppPlatform.desktop;
      case TargetPlatform.fuchsia:
        // Treat Fuchsia as mobile for UI purposes
        return AppPlatform.mobile;
    }
  }

  /// Get the current platform
  static AppPlatform get platform => _platform;

  /// Check if running on web
  static bool get isWeb => _platform == AppPlatform.web;

  /// Check if running on mobile (iOS or Android)
  static bool get isMobile => _platform == AppPlatform.mobile;

  /// Check if running on desktop (Windows, macOS, or Linux)
  static bool get isDesktop => _platform == AppPlatform.desktop;

  /// Get platform-specific app title
  static String getAppTitle() {
    switch (_platform) {
      case AppPlatform.web:
        return 'CitiSense';
      case AppPlatform.mobile:
        return 'Citizen Mobile';
      case AppPlatform.desktop:
        return 'Admin Desktop';
    }
  }

  /// Get platform-specific primary color
  static int getPrimaryColor() {
    switch (_platform) {
      case AppPlatform.web:
        return 0xFF4A72FF;
      case AppPlatform.mobile:
        return 0xFF673AB7; // Deep purple
      case AppPlatform.desktop:
        return 0xFF4C51BF; // Indigo
    }
  }
}
