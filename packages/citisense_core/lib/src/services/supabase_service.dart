import 'package:flutter/foundation.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

class SupabaseService {
  static final SupabaseService _instance = SupabaseService._internal();

  factory SupabaseService() {
    return _instance;
  }

  SupabaseService._internal();

  /// Initializes Supabase with the provided URL and Anon Key.
  /// This must be called in the `main` function of the app.
  static Future<void> init(String url, String anonKey) async {
    await Supabase.initialize(
      url: url,
      anonKey: anonKey,
    );
  }

  /// Returns the Supabase client instance.
  static SupabaseClient get client => Supabase.instance.client;

  /// Triggers Google Sign-In via OAuth.
  /// 
  /// On Web, this will redirect the browser.
  /// On Mobile, this requires deep linking configuration.
  static Future<bool> signInWithGoogle() async {
    return await client.auth.signInWithOAuth(
      OAuthProvider.google,
      redirectTo: kIsWeb ? null : 'citisense://login-callback',
    );
  }

  /// Triggers Facebook Sign-In via OAuth.
  static Future<bool> signInWithFacebook() async {
    return await client.auth.signInWithOAuth(
      OAuthProvider.facebook,
      redirectTo: kIsWeb ? null : 'citisense://login-callback',
    );
  }

  /// Triggers Apple Sign-In via OAuth.
  static Future<bool> signInWithApple() async {
    return await client.auth.signInWithOAuth(
      OAuthProvider.apple,
      redirectTo: kIsWeb ? null : 'citisense://login-callback',
    );
  }
}
