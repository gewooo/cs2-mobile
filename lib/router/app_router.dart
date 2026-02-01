import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:citisense/providers/app_providers.dart';
import 'package:citisense/utils/platform_config.dart';

// Mobile screens
import 'package:citisense/screens/mobile/onboarding_screen.dart' as mobile;
import 'package:citisense/screens/mobile/auth_screen.dart' as mobile;
import 'package:citisense/screens/mobile/splash_screen.dart' as mobile;
import 'package:citisense/screens/mobile/main_screen.dart' as mobile;

// Web screens
import 'package:citisense/screens/web/auth_screen.dart' as web;
import 'package:citisense/screens/web/main_screen.dart' as web;
import 'package:citisense/screens/web/profile_screen.dart' as web;
import 'package:citisense/screens/web/settings_screen.dart' as web;
import 'package:citisense/screens/web/setup_screen.dart' as web;

/// Check if running on mobile platform
bool get _isMobilePlatform {
  final result = PlatformConfig.isMobile;
  debugPrint('📱 _isMobilePlatform check: $result (platform: ${PlatformConfig.platform})');
  return result;
}

final routerProvider = Provider((ref) {
  final authState = ref.watch(authStateProvider);

  return GoRouter(
    initialLocation: '/',
    redirect: (context, state) {
      // Show splash while loading auth state (mobile only)
      if (authState.isLoading && _isMobilePlatform) {
        return '/splash';
      }

      // Check if user is authenticated
      final isAuthenticated = authState.maybeWhen(
        data: (data) => data.session != null,
        orElse: () => false,
      );

      // If not authenticated, go to login
      if (!isAuthenticated && state.fullPath != '/auth') {
        return '/auth';
      }

      // If authenticated and on auth page, go to main
      if (isAuthenticated && state.fullPath == '/auth') {
        return '/';
      }

      return null;
    },
    routes: [
      // Splash screen (mobile only)
      GoRoute(
        path: '/splash',
        builder: (context, state) => const mobile.SplashScreen(),
      ),
      // Auth screen (platform-specific)
      GoRoute(
        path: '/auth',
        builder: (context, state) {
          if (_isMobilePlatform) {
            return mobile.OnboardingScreen(
              onLoginPressed: () {
                Navigator.of(context).push(
                  MaterialPageRoute(
                    builder: (_) => const mobile.AuthScreen(initialMode: mobile.AuthMode.login),
                  ),
                );
              },
              onRegisterPressed: () {
                Navigator.of(context).push(
                  MaterialPageRoute(
                    builder: (_) => const mobile.AuthScreen(initialMode: mobile.AuthMode.register),
                  ),
                );
              },
            );
          }
          return const web.AuthScreen();
        },
      ),
      // Main screen (platform-specific)
      GoRoute(
        path: '/',
        builder: (context, state) {
          debugPrint('🏠 Building main screen, isMobile: $_isMobilePlatform');
          if (_isMobilePlatform) {
            return const mobile.MainScreen();
          }
          return const web.MainScreen();
        },
        routes: [
          GoRoute(
            path: 'profile/:userId',
            builder: (context, state) =>
                web.ProfileScreen(userId: state.pathParameters['userId'] ?? ''),
          ),
          GoRoute(
            path: 'settings',
            builder: (context, state) => const web.SettingsScreen(),
          ),
          GoRoute(
            path: 'setup',
            builder: (context, state) => const web.SetupScreen(),
          ),
        ],
      ),
    ],
  );
});
