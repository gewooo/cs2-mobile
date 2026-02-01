import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_colors.dart';

/// Notification filter tabs
enum NotificationFilter { all, replies, comments, likes, reposts, follows }

/// Provider for current notification filter
final notificationFilterProvider = StateProvider<NotificationFilter>(
  (ref) => NotificationFilter.all,
);

class NotificationsScreen extends ConsumerStatefulWidget {
  const NotificationsScreen({super.key});

  @override
  ConsumerState<NotificationsScreen> createState() =>
      _NotificationsScreenState();
}

class _NotificationsScreenState extends ConsumerState<NotificationsScreen> {
  // Collapsed state for each section
  final Map<String, bool> _collapsedSections = {
    "Today": false,
    "Yesterday": false,
    "Last 7 days": false,
    "Last 31 days": false,
    "January 2026": false,
  };

  // Sample notifications matching web version
  final List<_NotifItemData> _allNotifications = [
    _NotifItemData(
      name: "shytarsier",
      action: "replied on your comment",
      color: Colors.pink,
      type: NotificationFilter.replies,
      time: "Today",
    ),
    _NotifItemData(
      name: "bravetamaraw",
      action: "commented on your post",
      color: Colors.brown,
      type: NotificationFilter.comments,
      time: "Yesterday",
    ),
    _NotifItemData(
      name: "timidshark",
      action: "liked your post",
      color: Colors.teal,
      type: NotificationFilter.likes,
      time: "Last 7 days",
    ),
    _NotifItemData(
      name: "sorrowcrow",
      action: "reposted your feedback",
      color: Colors.purple,
      type: NotificationFilter.reposts,
      time: "Last 31 days",
    ),
    _NotifItemData(
      name: "courageouslion",
      action: "now follows you",
      color: Colors.orange,
      type: NotificationFilter.follows,
      time: "January 2026",
    ),
    _NotifItemData(
      name: "happypanda",
      action: "liked your comment",
      color: Colors.green,
      type: NotificationFilter.likes,
      time: "Today",
    ),
    _NotifItemData(
      name: "swiftfox",
      action: "replied to your feedback",
      color: Colors.deepOrange,
      type: NotificationFilter.replies,
      time: "Yesterday",
    ),
    _NotifItemData(
      name: "calmkoala",
      action: "now follows you",
      color: Colors.blueGrey,
      type: NotificationFilter.follows,
      time: "Last 7 days",
    ),
  ];

  List<_NotifItemData> get _filteredNotifications {
    final currentFilter = ref.watch(notificationFilterProvider);
    if (currentFilter == NotificationFilter.all) return _allNotifications;
    return _allNotifications.where((n) => n.type == currentFilter).toList();
  }

  Map<String, List<_NotifItemData>> get _groupedNotifications {
    final grouped = <String, List<_NotifItemData>>{};
    for (final n in _filteredNotifications) {
      grouped.putIfAbsent(n.time, () => []).add(n);
    }
    return grouped;
  }

  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Header
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 16, 16, 12),
          child: Text(
            'Notifications',
            style: TextStyle(
              fontSize: 24,
              fontWeight: FontWeight.bold,
              color: colors.textPrimary,
            ),
          ),
        ),

        // Filter Tab Bar
        _buildTabBar(colors),

        Divider(height: 1, color: colors.divider),

        // Content
        Expanded(child: _buildContent(colors)),
      ],
    );
  }

  Widget _buildTabBar(AppColorScheme colors) {
    final currentFilter = ref.watch(notificationFilterProvider);

    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      child: Row(
        children: NotificationFilter.values.map((filter) {
          final isSelected = currentFilter == filter;
          return Padding(
            padding: const EdgeInsets.only(right: 8),
            child: GestureDetector(
              onTap: () =>
                  ref.read(notificationFilterProvider.notifier).state = filter,
              child: Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 16,
                  vertical: 8,
                ),
                decoration: BoxDecoration(
                  color: isSelected
                      ? colors.primary.withValues(alpha: 0.1)
                      : Colors.transparent,
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  _getFilterLabel(filter),
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: isSelected ? FontWeight.w600 : FontWeight.w400,
                    color: isSelected ? colors.primary : colors.textSecondary,
                  ),
                ),
              ),
            ),
          );
        }).toList(),
      ),
    );
  }

  String _getFilterLabel(NotificationFilter filter) {
    switch (filter) {
      case NotificationFilter.all:
        return 'All';
      case NotificationFilter.replies:
        return 'Replies';
      case NotificationFilter.comments:
        return 'Comments';
      case NotificationFilter.likes:
        return 'Likes';
      case NotificationFilter.reposts:
        return 'Reposts';
      case NotificationFilter.follows:
        return 'Follows';
    }
  }

  Widget _buildContent(AppColorScheme colors) {
    final grouped = _groupedNotifications;

    if (grouped.isEmpty) {
      return _buildEmptyState(colors);
    }

    return ListView.builder(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      itemCount: grouped.length,
      itemBuilder: (context, index) {
        final entry = grouped.entries.elementAt(index);
        return _buildNotificationGroup(entry.key, entry.value, colors);
      },
    );
  }

  Widget _buildEmptyState(AppColorScheme colors) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            // Mailbox illustration
            Container(
              width: 120,
              height: 120,
              decoration: BoxDecoration(
                color: colors.primary.withValues(alpha: 0.1),
                shape: BoxShape.circle,
              ),
              child: Icon(
                Icons.markunread_mailbox_outlined,
                size: 60,
                color: colors.primary,
              ),
            ),
            const SizedBox(height: 24),
            Text(
              'Your notification is quiet...',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.w600,
                color: colors.primary,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'You\'ll be notified when something happens',
              style: TextStyle(fontSize: 14, color: colors.textTertiary),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildNotificationGroup(
    String title,
    List<_NotifItemData> notifications,
    AppColorScheme colors,
  ) {
    final isCollapsed = _collapsedSections[title] ?? false;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Section Header
        GestureDetector(
          onTap: () => setState(() => _collapsedSections[title] = !isCollapsed),
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 12),
            child: Row(
              children: [
                Text(
                  title,
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.bold,
                    color: colors.textPrimary,
                  ),
                ),
                const Spacer(),
                Icon(
                  isCollapsed ? Icons.expand_more : Icons.expand_less,
                  color: colors.textTertiary,
                  size: 20,
                ),
              ],
            ),
          ),
        ),

        // Notifications
        if (!isCollapsed)
          ...notifications.map((item) => _buildNotificationItem(item, colors)),

        const SizedBox(height: 8),
      ],
    );
  }

  Widget _buildNotificationItem(_NotifItemData item, AppColorScheme colors) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Avatar
          CircleAvatar(
            radius: 22,
            backgroundColor: item.color,
            child: const Icon(Icons.person, color: Colors.white, size: 20),
          ),
          const SizedBox(width: 12),

          // Content
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                RichText(
                  text: TextSpan(
                    style: TextStyle(fontSize: 14, color: colors.textPrimary),
                    children: [
                      TextSpan(
                        text: item.name,
                        style: const TextStyle(fontWeight: FontWeight.bold),
                      ),
                      TextSpan(text: ' ${item.action}'),
                    ],
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  _getTimeAgo(item.time),
                  style: TextStyle(fontSize: 12, color: colors.textTertiary),
                ),
              ],
            ),
          ),

          // Type icon
          Icon(_getTypeIcon(item.type), size: 16, color: colors.textTertiary),
        ],
      ),
    );
  }

  IconData _getTypeIcon(NotificationFilter type) {
    switch (type) {
      case NotificationFilter.all:
        return Icons.notifications;
      case NotificationFilter.replies:
        return Icons.reply;
      case NotificationFilter.comments:
        return Icons.chat_bubble_outline;
      case NotificationFilter.likes:
        return Icons.favorite_outline;
      case NotificationFilter.reposts:
        return Icons.repeat;
      case NotificationFilter.follows:
        return Icons.person_add_outlined;
    }
  }

  String _getTimeAgo(String timePeriod) {
    switch (timePeriod) {
      case "Today":
        return "2h ago";
      case "Yesterday":
        return "1d ago";
      case "Last 7 days":
        return "5d ago";
      case "Last 31 days":
        return "3w ago";
      default:
        return "1mo ago";
    }
  }
}

// Data model for notification items
class _NotifItemData {
  final String name;
  final String action;
  final Color color;
  final NotificationFilter type;
  final String time;

  _NotifItemData({
    required this.name,
    required this.action,
    required this.color,
    required this.type,
    required this.time,
  });
}
