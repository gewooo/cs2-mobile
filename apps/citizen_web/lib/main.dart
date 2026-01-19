import 'package:citisense_core/citisense_core.dart';
import 'package:citisense_ui/citisense_ui.dart';
import 'package:flutter/material.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import 'screens/auth_screen.dart';
import 'screens/main_screen.dart';
import 'screens/setup_screen.dart';

Future<void> main() async {
  bool isSupabaseConnected = false;
  try {
    // TODO: Replace with your actual Supabase URL and Anon Key
    await SupabaseService.init('https://spzftadiedujzmsmhyzf.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwemZ0YWRpZWR1anptc21oeXpmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1OTYwOTgsImV4cCI6MjA4NDE3MjA5OH0.DObAB-qyoPC6y6nkvM3eO7FiWeCncOyviIyFhI7qO0s');
    isSupabaseConnected = true;
  } catch (e) {
    debugPrint('Supabase initialization failed: $e');
    isSupabaseConnected = false;
  }
  
  runApp(MyApp(isSupabaseConnected: isSupabaseConnected));
}

class MyApp extends StatelessWidget {
  final bool isSupabaseConnected;
  
  const MyApp({super.key, required this.isSupabaseConnected});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CitiSense',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF4A72FF)),
        useMaterial3: true,
      ),
      home: isSupabaseConnected 
          ? const AuthGate() 
          : SupabaseTestScreen(
              onProceed: () {
                // Retry logic could be added here
              },
            ),
    );
  }
}

class AuthGate extends StatelessWidget {
  const AuthGate({super.key});

  @override
  Widget build(BuildContext context) {
    return StreamBuilder<AuthState>(
      stream: SupabaseService.client.auth.onAuthStateChange,
      builder: (context, snapshot) {
        final session = snapshot.data?.session ?? SupabaseService.client.auth.currentSession;
        
        if (session == null) {
          return const AuthScreen();
        }

        // Check if profile exists for the authenticated user
        return FutureBuilder<bool>(
          future: _hasProfile(session.user.id),
          builder: (context, profileSnapshot) {
            if (profileSnapshot.connectionState == ConnectionState.waiting) {
              return const Scaffold(
                backgroundColor: Colors.white,
                body: Center(
                  child: CircularProgressIndicator(color: Color(0xFF4A72FF)),
                ),
              );
            }

            if (profileSnapshot.data == true) {
              return const MainScreen();
            } else {
              return const SetupScreen();
            }
          },
        );
      },
    );
  }

  Future<bool> _hasProfile(String userId) async {
    try {
      final response = await SupabaseService.client
          .from('profiles')
          .select('id')
          .eq('id', userId)
          .maybeSingle();
      return response != null;
    } catch (e) {
      debugPrint('Error checking profile: $e');
      return false; // Show setup screen if check fails or profile doesn't exist
    }
  }
}
