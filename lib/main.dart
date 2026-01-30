import 'package:citisense/utils/platform_config.dart';
import 'package:citisense/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:citisense/router/app_router.dart';

const bool kDevDirectMainScreen = bool.fromEnvironment('DEV_MAIN_SCREEN', defaultValue: false);

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  // Initialize platform configuration
  PlatformConfig.init();

  if (kDevDirectMainScreen) {
    // For development - skip auth
    runApp(const ProviderScope(child: MaterialApp(
      debugShowCheckedModeBanner: false,
      home: Placeholder(),
    )));
    return;
  }

  bool isSupabaseConnected = false;
  try {
    await Supabase.initialize(
      url: 'https://spzftadiedujzmsmhyzf.supabase.co',
      anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwemZ0YWRpZWR1anptc21oeXpmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1OTYwOTgsImV4cCI6MjA4NDE3MjA5OH0.DObAB-qyoPC6y6nkvM3eO7FiWeCncOyviIyFhI7qO0s',
    );
    isSupabaseConnected = true;
  } catch (e) {
    debugPrint('Supabase initialization failed: $e');
    isSupabaseConnected = false;
  }
  runApp(ProviderScope(
    child: MyApp(isSupabaseConnected: isSupabaseConnected),
  ));
}

class MyApp extends ConsumerWidget {
  final bool isSupabaseConnected;

  const MyApp({super.key, required this.isSupabaseConnected});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final primaryColor = Color(PlatformConfig.getPrimaryColor());
    final appTitle = PlatformConfig.getAppTitle();
    final router = ref.watch(routerProvider);

    if (!isSupabaseConnected) {
      return MaterialApp(
        title: appTitle,
        debugShowCheckedModeBanner: false,
        theme: buildAppTheme(primaryColor),
        home: const Scaffold(
          body: Center(
            child: Text('Failed to connect to Supabase'),
          ),
        ),
      );
    }

    return MaterialApp.router(
      title: appTitle,
      debugShowCheckedModeBanner: false,
      theme: buildAppTheme(primaryColor),
      routerConfig: router,
    );
  }
}
