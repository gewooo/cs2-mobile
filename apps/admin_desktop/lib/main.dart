import 'package:citisense_core/citisense_core.dart';
import 'package:citisense_ui/citisense_ui.dart';
import 'package:flutter/material.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  // TODO: Replace with your actual Supabase URL and Anon Key
  await SupabaseService.init('https://spzftadiedujzmsmhyzf.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwemZ0YWRpZWR1anptc21oeXpmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1OTYwOTgsImV4cCI6MjA4NDE3MjA5OH0.DObAB-qyoPC6y6nkvM3eO7FiWeCncOyviIyFhI7qO0s');
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Admin Desktop',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      home: SupabaseTestScreen(
        onProceed: () {
          // TODO: Navigate to actual home
        },
      ),
    );
  }
}
