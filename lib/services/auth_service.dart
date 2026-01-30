import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:citisense/models/index.dart';
import 'package:citisense/repositories/user_repository.dart';

class AuthService {
  final SupabaseClient _supabase;
  final UserRepository _userRepository;

  AuthService(this._supabase, this._userRepository);

  // Get current auth session
  Session? get currentSession => _supabase.auth.currentSession;

  // Get current user from auth
  User? get currentAuthUser => _supabase.auth.currentUser;

  // Check if user is authenticated
  bool get isAuthenticated => _supabase.auth.currentSession != null;

  // Stream auth state changes
  Stream<AuthState> authStateChanges() {
    return _supabase.auth.onAuthStateChange;
  }

  /// Sign up with email and password
  Future<(User?, CitiUser?)> signUpWithEmail({
    required String email,
    required String password,
    required String username,
    required String citiId,
  }) async {
    try {
      // 1. Create auth account
      final authResponse = await _supabase.auth.signUp(
        email: email,
        password: password,
      );

      final authUser = authResponse.user;
      if (authUser == null) {
        throw Exception('Failed to create auth account');
      }

      // 2. Create user profile
      final citiziUser = await _userRepository.createUser(
        id: authUser.id,
        citiId: citiId,
        email: email,
        username: username,
        authProvider: AuthProvider.email,
      );

      return (authUser, citiziUser);
    } catch (e) {
      throw Exception('Sign up failed: $e');
    }
  }

  /// Sign in with email and password
  Future<(User?, CitiUser?)> signInWithEmail({
    required String email,
    required String password,
  }) async {
    try {
      // 1. Authenticate
      final authResponse = await _supabase.auth.signInWithPassword(
        email: email,
        password: password,
      );

      final authUser = authResponse.user;
      if (authUser == null) {
        throw Exception('Sign in failed');
      }

      // 2. Fetch user profile
      final citiUser = await _userRepository.getUserById(authUser.id);

      return (authUser, citiUser);
    } catch (e) {
      throw Exception('Sign in failed: $e');
    }
  }

  /// Sign in with Google
  Future<(User?, CitiUser?)> signInWithGoogle() async {
    try {
      await _supabase.auth.signInWithOAuth(
        OAuthProvider.google,
      );

      final authUser = _supabase.auth.currentUser;
      if (authUser == null) {
        throw Exception('Google sign in failed');
      }

      // Try to get existing user profile
      var citiUser = await _userRepository.getUserById(authUser.id);

      // If first time, create profile
      citiUser ??= await _userRepository.createUser(
        id: authUser.id,
        citiId: authUser.id.substring(0, 8),
        email: authUser.email ?? '',
        username: authUser.userMetadata?['name'] ?? 'User',
        authProvider: AuthProvider.google,
        avatarUrl: authUser.userMetadata?['avatar_url'],
      );

      return (authUser, citiUser);
    } catch (e) {
      throw Exception('Google sign in failed: $e');
    }
  }

  /// Sign in with Facebook
  Future<(User?, CitiUser?)> signInWithFacebook() async {
    try {
      await _supabase.auth.signInWithOAuth(
        OAuthProvider.facebook,
      );

      final authUser = _supabase.auth.currentUser;
      if (authUser == null) {
        throw Exception('Facebook sign in failed');
      }

      // Try to get existing user profile
      var citiUser = await _userRepository.getUserById(authUser.id);

      // If first time, create profile
      citiUser ??= await _userRepository.createUser(
        id: authUser.id,
        citiId: authUser.id.substring(0, 8),
        email: authUser.email ?? '',
        username: authUser.userMetadata?['name'] ?? 'User',
        authProvider: AuthProvider.facebook,
        avatarUrl: authUser.userMetadata?['avatar_url'],
      );

      return (authUser, citiUser);
    } catch (e) {
      throw Exception('Facebook sign in failed: $e');
    }
  }

  /// Sign out
  Future<void> signOut() async {
    try {
      await _supabase.auth.signOut();
    } catch (e) {
      throw Exception('Sign out failed: $e');
    }
  }

  /// Reset password
  Future<void> resetPassword(String email) async {
    try {
      await _supabase.auth.resetPasswordForEmail(email);
    } catch (e) {
      throw Exception('Password reset failed: $e');
    }
  }

  /// Update password
  Future<void> updatePassword(String newPassword) async {
    try {
      await _supabase.auth.updateUser(
        UserAttributes(password: newPassword),
      );
    } catch (e) {
      throw Exception('Password update failed: $e');
    }
  }

  /// Refresh session
  Future<Session?> refreshSession() async {
    try {
      final response = await _supabase.auth.refreshSession();
      return response.session;
    } catch (e) {
      throw Exception('Session refresh failed: $e');
    }
  }
}
