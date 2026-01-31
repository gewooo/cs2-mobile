import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';
import 'package:citisense/widgets/home/top_navigation_bar.dart';

class CommunityInsightsView extends ConsumerWidget {
  final InsightsFilter currentFilter;
  final DateTimeRange? selectedDateRange;

  const CommunityInsightsView({
    super.key,
    required this.currentFilter,
    this.selectedDateRange,
  });

  String _getFilterText() {
    switch (currentFilter) {
      case InsightsFilter.last24Hours:
        return 'last 24 hours';
      case InsightsFilter.last7Days:
        return 'last 7 days';
      case InsightsFilter.last31Days:
        return 'last 31 days';
      case InsightsFilter.selectRange:
        if (selectedDateRange != null) {
          final dateFormat = DateFormat('MMM d, yyyy');
          final start = dateFormat.format(selectedDateRange!.start);
          final end = dateFormat.format(selectedDateRange!.end);
          return '$start - $end';
        }
        return 'selected range';
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    final isDateRange = currentFilter == InsightsFilter.selectRange;
    
    return Center(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              Icons.insights_outlined,
              size: 64,
              color: colors.textTertiary,
            ),
            const SizedBox(height: 24),
            Text(
              isDateRange && selectedDateRange != null
                ? 'There are no insights within ${_getFilterText()}.'
                : 'There are no insights for the ${_getFilterText()}.',
              style: AppFonts.bodyMedium(color: colors.textSecondary),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
}
