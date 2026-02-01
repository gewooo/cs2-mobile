import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_colors.dart';

/// Profile content tabs
enum ProfileTab { posts, reposts, likes }

/// Provider for current profile tab
final profileTabProvider = StateProvider<ProfileTab>((ref) => ProfileTab.posts);

class ProfileScreen extends ConsumerWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Header
        _buildHeader(colors, context),

        // Profile Info
        _buildProfileInfo(colors),

        const SizedBox(height: 16),

        // Tab Bar
        _ProfileTabBar(colors: colors),

        // Content Grid
        Expanded(child: _ProfileContent(colors: colors)),
      ],
    );
  }

  Widget _buildHeader(AppColorScheme colors, BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 12),
      child: Row(
        children: [
          Text(
            'Profile',
            style: TextStyle(
              fontSize: 24,
              fontWeight: FontWeight.bold,
              color: colors.textPrimary,
            ),
          ),
          const Spacer(),
          // Location indicator
          Container(
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(
              color: colors.success,
              borderRadius: BorderRadius.circular(8),
            ),
            child: const Icon(Icons.location_on, color: Colors.white, size: 18),
          ),
          const SizedBox(width: 12),
          // Help icon
          GestureDetector(
            onTap: () {
              ScaffoldMessenger.of(
                context,
              ).showSnackBar(const SnackBar(content: Text('Help & Support')));
            },
            child: Icon(
              Icons.help_outline,
              color: colors.textSecondary,
              size: 24,
            ),
          ),
          const SizedBox(width: 12),
          // Logout icon
          GestureDetector(
            onTap: () {
              _showLogoutConfirmation(context, colors);
            },
            child: Icon(Icons.logout, color: colors.textSecondary, size: 24),
          ),
        ],
      ),
    );
  }

  void _showLogoutConfirmation(BuildContext context, AppColorScheme colors) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: colors.surface,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: Text('Logout', style: TextStyle(color: colors.textPrimary)),
        content: Text(
          'Are you sure you want to logout?',
          style: TextStyle(color: colors.textSecondary),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: Text('Cancel', style: TextStyle(color: colors.textTertiary)),
          ),
          TextButton(
            onPressed: () {
              Navigator.pop(context);
              // TODO: Implement logout
              ScaffoldMessenger.of(
                context,
              ).showSnackBar(const SnackBar(content: Text('Logged out')));
            },
            child: Text('Logout', style: TextStyle(color: colors.error)),
          ),
        ],
      ),
    );
  }

  Widget _buildProfileInfo(AppColorScheme colors) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Avatar
          Container(
            width: 80,
            height: 80,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: colors.primary.withValues(alpha: 0.1),
              border: Border.all(
                color: colors.primary.withValues(alpha: 0.3),
                width: 2,
              ),
            ),
            child: ClipOval(
              child: Icon(Icons.person, size: 40, color: colors.primary),
            ),
          ),
          const SizedBox(width: 16),

          // User info and stats
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Username and Edit button row
                Row(
                  children: [
                    Expanded(
                      child: Row(
                        children: [
                          Text(
                            'shytarsier',
                            style: TextStyle(
                              fontSize: 18,
                              fontWeight: FontWeight.bold,
                              color: colors.textPrimary,
                            ),
                          ),
                          const SizedBox(width: 4),
                          Text(
                            '#0816',
                            style: TextStyle(
                              fontSize: 14,
                              color: colors.textTertiary,
                            ),
                          ),
                        ],
                      ),
                    ),
                    // Edit profile button
                    GestureDetector(
                      onTap: () {
                        // TODO: Navigate to edit profile
                      },
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 6,
                        ),
                        decoration: BoxDecoration(
                          border: Border.all(color: colors.primary),
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Icon(Icons.edit, size: 14, color: colors.primary),
                            const SizedBox(width: 4),
                            Text(
                              'Edit profile',
                              style: TextStyle(
                                fontSize: 12,
                                color: colors.primary,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),

                // Stats row
                Row(
                  children: [
                    _buildStat('8', 'posts', colors),
                    const SizedBox(width: 24),
                    _buildStat('4', 'followers', colors),
                    const SizedBox(width: 24),
                    _buildStat('2', 'following', colors),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStat(String count, String label, AppColorScheme colors) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          count,
          style: TextStyle(
            fontSize: 18,
            fontWeight: FontWeight.bold,
            color: colors.textPrimary,
          ),
        ),
        Text(
          label,
          style: TextStyle(fontSize: 13, color: colors.textSecondary),
        ),
      ],
    );
  }
}

// ================= PROFILE TAB BAR =================
class _ProfileTabBar extends ConsumerWidget {
  final AppColorScheme colors;

  const _ProfileTabBar({required this.colors});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final currentTab = ref.watch(profileTabProvider);

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      child: Row(
        children: [
          _buildTabButton(
            icon: Icons.grid_view_rounded,
            tab: ProfileTab.posts,
            currentTab: currentTab,
            ref: ref,
          ),
          const SizedBox(width: 8),
          _buildTabButton(
            icon: Icons.repeat,
            tab: ProfileTab.reposts,
            currentTab: currentTab,
            ref: ref,
          ),
          const SizedBox(width: 8),
          _buildTabButton(
            icon: Icons.favorite_outline,
            tab: ProfileTab.likes,
            currentTab: currentTab,
            ref: ref,
          ),
        ],
      ),
    );
  }

  Widget _buildTabButton({
    required IconData icon,
    required ProfileTab tab,
    required ProfileTab currentTab,
    required WidgetRef ref,
  }) {
    final isSelected = currentTab == tab;

    return Expanded(
      child: GestureDetector(
        onTap: () => ref.read(profileTabProvider.notifier).state = tab,
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 12),
          decoration: BoxDecoration(
            color: isSelected
                ? colors.primary.withValues(alpha: 0.1)
                : Colors.transparent,
            borderRadius: BorderRadius.circular(10),
          ),
          child: Icon(
            icon,
            color: isSelected ? colors.primary : colors.textTertiary,
            size: 22,
          ),
        ),
      ),
    );
  }
}

// ================= PROFILE CONTENT =================
class _ProfileContent extends ConsumerWidget {
  final AppColorScheme colors;

  const _ProfileContent({required this.colors});

  // Sample post images (placeholder colors)
  final List<Color> _samplePosts = const [
    Colors.blueGrey,
    Colors.teal,
    Colors.amber,
    Colors.deepPurple,
    Colors.pink,
    Colors.indigo,
    Colors.orange,
    Colors.cyan,
  ];

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final currentTab = ref.watch(profileTabProvider);

    return Stack(
      children: [
        // Grid of posts
        GridView.builder(
          padding: const EdgeInsets.all(2),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 3,
            crossAxisSpacing: 2,
            mainAxisSpacing: 2,
          ),
          itemCount: _getItemCount(currentTab),
          itemBuilder: (context, index) {
            return _buildGridItem(index, currentTab);
          },
        ),

        // Drafts button (only on posts tab)
        if (currentTab == ProfileTab.posts)
          Positioned(
            left: 16,
            top: 100,
            child: GestureDetector(
              onTap: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Opening drafts...')),
                );
              },
              child: Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 12,
                  vertical: 8,
                ),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(8),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withValues(alpha: 0.1),
                      blurRadius: 8,
                      offset: const Offset(0, 2),
                    ),
                  ],
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.edit_note, color: colors.primary, size: 20),
                    const SizedBox(width: 6),
                    Text(
                      'Drafts',
                      style: TextStyle(
                        color: colors.primary,
                        fontWeight: FontWeight.w600,
                        fontSize: 14,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
      ],
    );
  }

  int _getItemCount(ProfileTab tab) {
    switch (tab) {
      case ProfileTab.posts:
        return 8;
      case ProfileTab.reposts:
        return 3;
      case ProfileTab.likes:
        return 5;
    }
  }

  Widget _buildGridItem(int index, ProfileTab tab) {
    final colorIndex = index % _samplePosts.length;

    return Container(
      color: _samplePosts[colorIndex].withValues(alpha: 0.7),
      child: Stack(
        fit: StackFit.expand,
        children: [
          // Placeholder image
          Icon(
            _getTabIcon(tab),
            color: Colors.white.withValues(alpha: 0.5),
            size: 32,
          ),
          // Type indicator for reposts
          if (tab == ProfileTab.reposts)
            Positioned(
              top: 8,
              right: 8,
              child: Icon(
                Icons.repeat,
                color: Colors.white.withValues(alpha: 0.8),
                size: 16,
              ),
            ),
          // Heart for likes
          if (tab == ProfileTab.likes)
            Positioned(
              top: 8,
              right: 8,
              child: Icon(
                Icons.favorite,
                color: Colors.red.withValues(alpha: 0.8),
                size: 16,
              ),
            ),
        ],
      ),
    );
  }

  IconData _getTabIcon(ProfileTab tab) {
    switch (tab) {
      case ProfileTab.posts:
        return Icons.image;
      case ProfileTab.reposts:
        return Icons.repeat;
      case ProfileTab.likes:
        return Icons.favorite;
    }
  }
}
