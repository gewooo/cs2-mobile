import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';

class CommunityInsightsView extends ConsumerWidget {
  const CommunityInsightsView({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    return Center(
      child: Text("Community Insights", style: AppFonts.heading2(color: colors.textPrimary)),
    );
  }
}
