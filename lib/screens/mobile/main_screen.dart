import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_colors.dart';
import 'package:citisense/providers/feedback_providers.dart';

import 'community_insights_screen.dart';
import 'notifications_screen.dart';
import 'profile_screen.dart';
import 'widgets/app_header.dart';
import 'widgets/bottom_nav_bar.dart';
import 'widgets/feed_tab_bar.dart';
import 'widgets/feedback_card.dart';

/// Feed filter tabs
enum FeedFilter { forYou, following, myLocation }

/// Bottom navigation tabs
enum BottomNavTab { home, explore, create, notifications, profile }

/// Provider for current feed filter
final feedFilterProvider = StateProvider<FeedFilter>(
  (ref) => FeedFilter.forYou,
);

/// Provider for current bottom nav tab
final bottomNavTabProvider = StateProvider<BottomNavTab>(
  (ref) => BottomNavTab.home,
);

class MainScreen extends ConsumerStatefulWidget {
  const MainScreen({super.key});

  @override
  ConsumerState<MainScreen> createState() => _MainScreenState();
}

class _MainScreenState extends ConsumerState<MainScreen> {
  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);
    final currentTab = ref.watch(bottomNavTabProvider);

    return Scaffold(
      backgroundColor: colors.background,
      body: SafeArea(
        child: Column(
          children: [
            // App Header with logo and search
            const AppHeader(),

            // Feed Tab Bar (For you, Following, My location) - only on home
            if (currentTab == BottomNavTab.home) const FeedTabBar(),

            // Main Content
            Expanded(child: _buildContent(currentTab)),
          ],
        ),
      ),
      bottomNavigationBar: const BottomNavBar(),
      floatingActionButton: _buildFAB(colors),
      floatingActionButtonLocation: FloatingActionButtonLocation.centerDocked,
    );
  }

  Widget _buildContent(BottomNavTab tab) {
    switch (tab) {
      case BottomNavTab.home:
        return const _FeedView();
      case BottomNavTab.explore:
        return const CommunityInsightsScreen();
      case BottomNavTab.create:
        return const _PlaceholderView(title: 'Create');
      case BottomNavTab.notifications:
        return const NotificationsScreen();
      case BottomNavTab.profile:
        return const ProfileScreen();
    }
  }

  Widget? _buildFAB(AppColorScheme colors) {
    return null; // FAB is integrated into BottomNavBar
  }
}

/// Feed View - displays list of feedback cards
class _FeedView extends ConsumerWidget {
  const _FeedView();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    final currentFilter = ref.watch(feedFilterProvider);

    // Show placeholders for Following and My Location tabs
    if (currentFilter == FeedFilter.following) {
      return _buildFollowingEmptyState(colors);
    }
    if (currentFilter == FeedFilter.myLocation) {
      return _buildMyLocationEmptyState(colors);
    }

    final feedbacksAsync = ref.watch(feedbacksFeedProvider);

    return feedbacksAsync.when(
      loading: () =>
          Center(child: CircularProgressIndicator(color: colors.primary)),
      error: (error, stack) => Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.error_outline, size: 48, color: colors.error),
            const SizedBox(height: 16),
            Text(
              'Failed to load feedbacks',
              style: TextStyle(color: colors.textSecondary),
            ),
            const SizedBox(height: 8),
            TextButton(
              onPressed: () => ref.invalidate(feedbacksFeedProvider),
              child: const Text('Retry'),
            ),
          ],
        ),
      ),
      data: (feedbacks) {
        if (feedbacks.isEmpty) {
          return Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(
                  Icons.inbox_outlined,
                  size: 64,
                  color: colors.textTertiary,
                ),
                const SizedBox(height: 16),
                Text(
                  'No feedbacks yet',
                  style: TextStyle(fontSize: 18, color: colors.textSecondary),
                ),
                const SizedBox(height: 8),
                Text(
                  'Be the first to share your feedback!',
                  style: TextStyle(fontSize: 14, color: colors.textTertiary),
                ),
              ],
            ),
          );
        }

        return RefreshIndicator(
          onRefresh: () async {
            ref.invalidate(feedbacksFeedProvider);
          },
          child: ListView.separated(
            padding: const EdgeInsets.only(bottom: 80),
            itemCount: feedbacks.length,
            separatorBuilder: (context, index) =>
                Divider(height: 1, color: colors.divider),
            itemBuilder: (context, index) {
              final feedback = feedbacks[index];
              return FeedbackCard(feedback: feedback);
            },
          ),
        );
      },
    );
  }

  Widget _buildFollowingEmptyState(AppColorScheme colors) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 80),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.people_outline, size: 64, color: colors.textTertiary),
          const SizedBox(height: 24),
          Text(
            'Follow someone and see their feedbacks here.',
            style: TextStyle(fontSize: 16, color: colors.textSecondary),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }

  Widget _buildMyLocationEmptyState(AppColorScheme colors) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 80),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(
            Icons.location_on_outlined,
            size: 64,
            color: colors.textTertiary,
          ),
          const SizedBox(height: 24),
          Text(
            'Share your location and see feedbacks of citizens nearby.',
            style: TextStyle(fontSize: 16, color: colors.textSecondary),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 12),
          Text(
            'Your location will not be shared to others for your safety.',
            style: TextStyle(fontSize: 13, color: colors.textTertiary),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}

/// Placeholder view for other tabs
class _PlaceholderView extends StatelessWidget {
  final String title;

  const _PlaceholderView({required this.title});

  @override
  Widget build(BuildContext context) {
    return Center(child: Text(title, style: const TextStyle(fontSize: 24)));
  }
}
