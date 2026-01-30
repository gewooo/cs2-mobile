import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:citisense/providers/app_providers.dart';
import 'package:citisense/screens/auth_screen.dart';
import 'package:citisense/screens/splash_screen.dart';
import 'package:citisense/screens/main_screen.dart';
import 'package:citisense/screens/profile_screen.dart';
import 'package:citisense/screens/settings_screen.dart';
import 'package:citisense/screens/setup_screen.dart';

final routerProvider = Provider((ref) {
  final authState = ref.watch(authStateProvider);

  return GoRouter(
    initialLocation: '/',
    redirect: (context, state) {
      // Show splash while loading auth state
      if (authState.isLoading) {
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
      GoRoute(
        path: '/splash',
        builder: (context, state) => const SplashScreen(),
      ),
      GoRoute(
        path: '/auth',
        builder: (context, state) => const AuthScreen(),
      ),
      GoRoute(
        path: '/',
        builder: (context, state) => const MainScreen(),
        routes: [
          GoRoute(
            path: 'profile/:userId',
            builder: (context, state) =>
                ProfileScreen(userId: state.pathParameters['userId'] ?? ''),
          ),
          GoRoute(
            path: 'settings',
            builder: (context, state) => const SettingsScreen(),
          ),
          GoRoute(
            path: 'setup',
            builder: (context, state) => const SetupScreen(),
          ),
        ],
      ),
    ],
  );
});
