import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';

class NotificationsView extends ConsumerWidget {
  const NotificationsView({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    return Center(
      child: Text("Notifications", style: AppFonts.heading2(color: colors.textPrimary)),
    );
  }
}
