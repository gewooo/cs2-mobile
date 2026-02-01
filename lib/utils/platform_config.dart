import 'package:flutter/foundation.dart' show kIsWeb, debugPrint;
import 'dart:io' show Platform;

/// Enum to identify the current platform
enum AppPlatform { web, mobile, desktop }

/// Utility class to detect platform and provide platform-specific configuration
class PlatformConfig {
  static AppPlatform? _platform;

  /// Initialize platform detection (must be called in main)
  static void init() {
    _platform = _detectPlatform();
    debugPrint('🔍 PlatformConfig initialized: $_platform');
  }

  /// Detect the current platform
  static AppPlatform _detectPlatform() {
    if (kIsWeb) {
      debugPrint('🌐 Detected: Web');
      return AppPlatform.web;
    }

    // Use dart:io Platform for more reliable detection
    if (Platform.isAndroid || Platform.isIOS) {
      debugPrint('📱 Detected: Mobile (${Platform.operatingSystem})');
      return AppPlatform.mobile;
    }

    if (Platform.isWindows || Platform.isMacOS || Platform.isLinux) {
      debugPrint('🖥️ Detected: Desktop (${Platform.operatingSystem})');
      return AppPlatform.desktop;
    }

    // Fallback
    debugPrint('❓ Detected: Unknown, defaulting to mobile');
    return AppPlatform.mobile;
  }

  /// Get the current platform
  static AppPlatform get platform {
    if (_platform == null) {
      init();
    }
    return _platform!;
  }

  /// Check if running on web
  static bool get isWeb => platform == AppPlatform.web;

  /// Check if running on mobile (iOS or Android)
  static bool get isMobile => platform == AppPlatform.mobile;

  /// Check if running on desktop (Windows, macOS, or Linux)
  static bool get isDesktop => platform == AppPlatform.desktop;

  /// Get platform-specific app title
  static String getAppTitle() {
    switch (platform) {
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
    switch (platform) {
      case AppPlatform.web:
        return 0xFF4A72FF;
      case AppPlatform.mobile:
        return 0xFF673AB7; // Deep purple
      case AppPlatform.desktop:
        return 0xFF4C51BF; // Indigo
    }
  }
}
