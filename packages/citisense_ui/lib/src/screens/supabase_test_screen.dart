import 'package:citisense_core/citisense_core.dart';
import 'package:flutter/material.dart';

class SupabaseTestScreen extends StatelessWidget {
  final VoidCallback onProceed;

  const SupabaseTestScreen({super.key, required this.onProceed});

  @override
  Widget build(BuildContext context) {
    bool isConnected = false;
    try {
      // Check if client is initialized
      // Accessing client throws error if not initialized
      final client = SupabaseService.client; 
      isConnected = client != null; 
    } catch (e) {
      isConnected = false;
    }

    return Scaffold(
      appBar: AppBar(title: const Text('Connection Check')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              isConnected ? Icons.check_circle : Icons.error,
              color: isConnected ? Colors.green : Colors.red,
              size: 64,
            ),
            const SizedBox(height: 16),
            Text(
              isConnected ? 'Supabase Connected!' : 'Connection Failed',
              style: Theme.of(context).textTheme.headlineMedium,
            ),
            const SizedBox(height: 32),
            ElevatedButton(
              onPressed: onProceed,
              child: const Text('Proceed to App'),
            ),
          ],
        ),
      ),
    );
  }
}
