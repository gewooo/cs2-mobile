import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_colors.dart';
import '../main_screen.dart';
import '../create_feedback_screen.dart';

class BottomNavBar extends ConsumerWidget {
  const BottomNavBar({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    final currentTab = ref.watch(bottomNavTabProvider);

    return Container(
      decoration: BoxDecoration(
        color: colors.surface,
        boxShadow: [
          BoxShadow(
            color: colors.shadow,
            blurRadius: 10,
            offset: const Offset(0, -2),
          ),
        ],
      ),
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 8),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: [
              // Home
              _NavItem(
                icon: Icons.home_rounded,
                isSelected: currentTab == BottomNavTab.home,
                onTap: () => ref.read(bottomNavTabProvider.notifier).state =
                    BottomNavTab.home,
              ),

              // Community Insights (Explore)
              _NavItem(
                icon: Icons.insights,
                isSelected: currentTab == BottomNavTab.explore,
                onTap: () => ref.read(bottomNavTabProvider.notifier).state =
                    BottomNavTab.explore,
              ),

              // Create (Center FAB style)
              _CreateButton(
                onTap: () {
                  Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (context) => const CreateFeedbackScreen(),
                    ),
                  );
                },
              ),

              // Notifications
              _NavItem(
                icon: Icons.notifications_rounded,
                isSelected: currentTab == BottomNavTab.notifications,
                onTap: () => ref.read(bottomNavTabProvider.notifier).state =
                    BottomNavTab.notifications,
              ),

              // Profile
              _NavItem(
                icon: Icons.person_rounded,
                isSelected: currentTab == BottomNavTab.profile,
                onTap: () => ref.read(bottomNavTabProvider.notifier).state =
                    BottomNavTab.profile,
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _NavItem extends ConsumerWidget {
  final IconData icon;
  final bool isSelected;
  final VoidCallback onTap;

  const _NavItem({
    required this.icon,
    required this.isSelected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);

    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Icon(
          icon,
          size: 28,
          color: isSelected ? colors.primary : colors.iconSecondary,
        ),
      ),
    );
  }
}

class _CreateButton extends ConsumerWidget {
  final VoidCallback onTap;

  const _CreateButton({required this.onTap});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);

    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 56,
        height: 40,
        decoration: BoxDecoration(
          color: colors.primary,
          borderRadius: BorderRadius.circular(12),
        ),
        child: const Icon(Icons.add_rounded, color: Colors.white, size: 28),
      ),
    );
  }
}
