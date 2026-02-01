import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_colors.dart';
import '../main_screen.dart';

class FeedTabBar extends ConsumerWidget {
  const FeedTabBar({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    final currentFilter = ref.watch(feedFilterProvider);

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      decoration: BoxDecoration(
        color: colors.surface,
        border: Border(
          bottom: BorderSide(
            color: colors.divider,
            width: 0.5,
          ),
        ),
      ),
      child: Row(
        children: [
          _TabButton(
            label: 'For you',
            isSelected: currentFilter == FeedFilter.forYou,
            onTap: () => ref.read(feedFilterProvider.notifier).state = FeedFilter.forYou,
          ),
          const SizedBox(width: 8),
          _TabButton(
            label: 'Following',
            isSelected: currentFilter == FeedFilter.following,
            onTap: () => ref.read(feedFilterProvider.notifier).state = FeedFilter.following,
          ),
          const SizedBox(width: 8),
          _TabButton(
            label: 'My location',
            isSelected: currentFilter == FeedFilter.myLocation,
            onTap: () => ref.read(feedFilterProvider.notifier).state = FeedFilter.myLocation,
          ),
        ],
      ),
    );
  }
}

class _TabButton extends ConsumerWidget {
  final String label;
  final bool isSelected;
  final VoidCallback onTap;

  const _TabButton({
    required this.label,
    required this.isSelected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);

    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        decoration: BoxDecoration(
          color: isSelected ? colors.primaryLight : Colors.transparent,
          borderRadius: BorderRadius.circular(20),
        ),
        child: Text(
          label,
          style: TextStyle(
            fontSize: 14,
            fontWeight: isSelected ? FontWeight.w600 : FontWeight.normal,
            color: isSelected ? colors.primary : colors.textSecondary,
          ),
        ),
      ),
    );
  }
}
