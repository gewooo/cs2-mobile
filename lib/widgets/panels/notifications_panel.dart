import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';

class NotificationsPanel extends ConsumerStatefulWidget {
  const NotificationsPanel({super.key});

  @override
  ConsumerState<NotificationsPanel> createState() => _NotificationsPanelState();
}

class _NotificationsPanelState extends ConsumerState<NotificationsPanel> {
  String _selectedTab = "All";
  final List<String> _tabs = ["All", "Replies", "Comments", "Likes", "Reposts", "Follows"];
  
  // Collapsed state for each section
  final Map<String, bool> _collapsedSections = {
    "Today": false,
    "Yesterday": false,
    "Last 7 days": false,
    "Last 31 days": false,
    "November 2025": false,
  };

  // All notifications with their type
  final List<_NotifItemData> _allNotifications = [
    _NotifItemData(name: "shytarsier", action: "replied on your comment", color: Colors.pink, type: "Replies", time: "Today"),
    _NotifItemData(name: "bravetamaraw", action: "commented on your post", color: Colors.brown, type: "Comments", time: "Yesterday"),
    _NotifItemData(name: "timidshark", action: "likes on your post", color: Colors.teal, type: "Likes", time: "Last 7 days"),
    _NotifItemData(name: "sorrowcrow", action: "reposted on your feedback", color: Colors.purple, type: "Reposts", time: "Last 31 days"),
    _NotifItemData(name: "courageouslion", action: "now follows you", color: Colors.orange, type: "Follows", time: "November 2025"),
  ];

  List<_NotifItemData> get _filteredNotifications {
    if (_selectedTab == "All") return _allNotifications;
    return _allNotifications.where((n) => n.type == _selectedTab).toList();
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
    
    return Align(
      alignment: Alignment.topRight,
      child: Padding(
        padding: const EdgeInsets.only(right: 60),
        child: Material(
          color: Colors.transparent,
          child: Container(
            width: 420,
            constraints: const BoxConstraints(maxHeight: 600),
            decoration: BoxDecoration(
              color: colors.card,
              borderRadius: const BorderRadius.only(
                bottomLeft: Radius.circular(16),
                bottomRight: Radius.circular(16),
              ),
              boxShadow: [
                BoxShadow(
                  color: colors.panelShadow,
                  blurRadius: 20,
                  offset: const Offset(0, 8),
                ),
              ],
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Header
                Padding(
                  padding: const EdgeInsets.all(20),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text("Notifications", style: AppFonts.heading3(color: colors.textPrimary)),
                      GestureDetector(
                        onTap: () => Navigator.of(context).pop(),
                        child: Icon(Icons.close, color: colors.iconSecondary, size: 20),
                      ),
                    ],
                  ),
                ),

                // Tabs
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 20),
                  child: SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    child: Row(
                      children: _tabs.map((tab) => Padding(
                        padding: const EdgeInsets.only(right: 8),
                        child: GestureDetector(
                          onTap: () => setState(() => _selectedTab = tab),
                          child: MouseRegion(
                            cursor: SystemMouseCursors.click,
                            child: Container(
                              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                              decoration: BoxDecoration(
                                color: _selectedTab == tab ? colors.primaryLight : Colors.transparent,
                                borderRadius: BorderRadius.circular(16),
                              ),
                              child: Text(
                                tab,
                                style: _selectedTab == tab
                                    ? AppFonts.bodyMedium(color: colors.primary)
                                    : AppFonts.bodyMedium(color: colors.textTertiary),
                              ),
                            ),
                          ),
                        ),
                      )).toList(),
                    ),
                  ),
                ),

                const SizedBox(height: 16),

                // Notifications list
                Flexible(
                  child: SingleChildScrollView(
                    padding: const EdgeInsets.all(20),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: _groupedNotifications.entries.map((entry) {
                        final time = entry.key;
                        final items = entry.value;
                        final isCollapsed = _collapsedSections[time] ?? false;
                        return Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            GestureDetector(
                              onTap: () => setState(() => _collapsedSections[time] = !isCollapsed),
                              child: MouseRegion(
                                cursor: SystemMouseCursors.click,
                                child: Row(
                                  children: [
                                    Text(time, style: AppFonts.heading3(color: colors.textPrimary)),
                                    const Spacer(),
                                    Icon(isCollapsed ? Icons.expand_more : Icons.expand_less, color: colors.iconSecondary, size: 20),
                                  ],
                                ),
                              ),
                            ),
                            if (!isCollapsed) ...[
                              const SizedBox(height: 12),
                              ...items.map((item) => Padding(
                                padding: const EdgeInsets.only(bottom: 16),
                                child: Row(
                                  children: [
                                    CircleAvatar(radius: 20, backgroundColor: item.color, child: const Icon(Icons.person, color: Colors.white, size: 20)),
                                    const SizedBox(width: 12),
                                    Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        Text(item.name, style: AppFonts.bodyMedium(color: colors.textPrimary).copyWith(fontWeight: FontWeight.bold)),
                                        Text(item.action, style: AppFonts.bodySmall(color: colors.textSecondary)),
                                      ],
                                    ),
                                  ],
                                ),
                              )),
                            ] else
                              const SizedBox(height: 8),
                            const SizedBox(height: 8),
                          ],
                        );
                      }).toList(),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _NotifItemData {
  final String name;
  final String action;
  final Color color;
  final String type;
  final String time;
  _NotifItemData({required this.name, required this.action, required this.color, required this.type, required this.time});
}
