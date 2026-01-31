import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_theme.dart';
import 'package:citisense/theme/app_colors.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';

import 'package:citisense/providers/feedback_providers.dart';
import 'package:citisense/providers/theme_provider.dart';
import 'package:citisense/models/feedback.dart' as model;
import 'package:citisense/widgets/create_feedback_modal.dart';

void main() {
  runApp(const ProviderScope(child: MyApp()));
}

class MyApp extends ConsumerWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final themeMode = ref.watch(themeModeProvider);
    return MaterialApp(
      title: 'CitiSense',
      debugShowCheckedModeBanner: false,
      theme: buildLightTheme(),
      darkTheme: buildDarkTheme(),
      themeMode: themeMode,
      themeAnimationDuration: const Duration(milliseconds: 300),
      themeAnimationCurve: Curves.easeInOut,
      home: const MainScreen(),
    );
  }
}

enum MainView { home, communityInsights, notifications }

class MainScreen extends ConsumerStatefulWidget {
  const MainScreen({super.key});

  @override
  ConsumerState<MainScreen> createState() => _MainScreenState();
}

class _MainScreenState extends ConsumerState<MainScreen> {
  MainView _currentView = MainView.home;

  void _setView(MainView view) {
    setState(() => _currentView = view);
  }

  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);
    return Scaffold(
      backgroundColor: colors.background,
      body: Column(
        children: [
          // ==========================================
          //        FIXED TOP NAVIGATION BAR
          // ==========================================
          TopNavigationBar(
            currentView: _currentView,
            onViewChanged: _setView,
          ),
          
          Divider(height: 1, color: colors.divider),

          // ==========================================
          //            MAIN BODY CONTENT
          // ==========================================
          Expanded(
            child: _currentView == MainView.home
              ? Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    // --- LEFT COLUMN (Menu Only) ---
                    const Expanded(
                      flex: 25, 
                      child: LeftSidebar(),
                    ),

                    // --- MIDDLE COLUMN (Scrollable Feed) ---
                    Expanded(
                      flex: 45,
                      child: const MainFeed(),
                    ),

                    // --- RIGHT COLUMN (Widgets Only) ---
                    const Expanded(
                      flex: 30,
                      child: RightSidebar(),
                    ),
                  ],
                )
              : _currentView == MainView.communityInsights
                ? const CommunityInsightsView()
                : const NotificationsView(),
          ),
        ],
      ),
    );
  }
}

// Placeholder for Community Insights view
class CommunityInsightsView extends StatelessWidget {
  const CommunityInsightsView({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final textColor = theme.brightness == Brightness.dark ? Colors.white : Colors.black;
    return Center(
      child: Text("Community Insights", style: AppFonts.heading2(color: textColor)),
    );
  }
}

// Placeholder for Notifications view
class NotificationsView extends StatelessWidget {
  const NotificationsView({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final textColor = theme.brightness == Brightness.dark ? Colors.white : Colors.black;
    return Center(
      child: Text("Notifications", style: AppFonts.heading2(color: textColor)),
    );
  }
}

// ==========================================
//          TOP NAVIGATION BAR
// ==========================================

class TopNavigationBar extends ConsumerWidget {
  final MainView currentView;
  final ValueChanged<MainView> onViewChanged;

  const TopNavigationBar({super.key, required this.currentView, required this.onViewChanged});

  void _showSearchPanel(BuildContext context) {
    showDialog(
      context: context,
      barrierColor: Colors.transparent,
      builder: (ctx) => const _SearchPanel(),
    );
  }

  void _showNotificationsPanel(BuildContext context) {
    showDialog(
      context: context,
      barrierColor: Colors.transparent,
      builder: (ctx) => const _NotificationsPanel(),
    );
  }

  void _showProfilePanel(BuildContext context) {
    showDialog(
      context: context,
      barrierColor: Colors.transparent,
      builder: (ctx) => const _ProfilePanel(),
    );
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    
    return Container(
      height: 70,
      color: colors.surface,
      padding: const EdgeInsets.symmetric(horizontal: 20),
      child: Row(
        children: [
          // LEFT PART: Logo + Search Button
          Expanded(
            flex: 25,
            child: Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: const BoxDecoration(
                    color: Colors.blue,
                    shape: BoxShape.circle,
                  ),
                  child: const FaIcon(FontAwesomeIcons.solidComment, color: Colors.white, size: 18),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: MouseRegion(
                    cursor: SystemMouseCursors.click,
                    child: GestureDetector(
                      onTap: () => _showSearchPanel(context),
                      child: Container(
                        height: 48,
                        padding: const EdgeInsets.symmetric(horizontal: 16),
                        decoration: BoxDecoration(
                          color: colors.inputBackground,
                          borderRadius: BorderRadius.circular(14),
                        ),
                        child: Row(
                          children: [
                            FaIcon(FontAwesomeIcons.magnifyingGlass, size: 16, color: colors.iconSecondary),
                            const SizedBox(width: 12),
                            Text('shytarsier', style: TextStyle(color: colors.textTertiary, fontSize: 14)),
                          ],
                        ),
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 20),
              ],
            ),
          ),

          // MIDDLE PART: Center Tabs (Following, For you, Nearby)
          Expanded(
            flex: 45,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                _topTab(colors, "Following", false),
                const SizedBox(width: 20),
                _topTab(colors, "For you", true),
                const SizedBox(width: 20),
                _topTab(colors, "Nearby", false),
              ],
            ),
          ),

          // RIGHT PART: Icons (Home, Community Insights, Notifications, Profile)
          Expanded(
            flex: 30,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                Tooltip(
                  message: "Home",
                  child: MouseRegion(
                    cursor: SystemMouseCursors.click,
                    child: GestureDetector(
                      onTap: () => onViewChanged(MainView.home),
                      child: Icon(Icons.home, color: currentView == MainView.home ? colors.primary : colors.iconSecondary, size: 22),
                    ),
                  ),
                ),
                const SizedBox(width: 24),
                Tooltip(
                  message: "Community Insights",
                  child: MouseRegion(
                    cursor: SystemMouseCursors.click,
                    child: GestureDetector(
                      onTap: () => onViewChanged(MainView.communityInsights),
                      child: Icon(Icons.insights, color: currentView == MainView.communityInsights ? colors.primary : colors.iconSecondary, size: 22),
                    ),
                  ),
                ),
                const SizedBox(width: 24),
                Tooltip(
                  message: "Notifications",
                  child: MouseRegion(
                    cursor: SystemMouseCursors.click,
                    child: GestureDetector(
                      onTap: () => _showNotificationsPanel(context),
                      child: Icon(Icons.notifications, color: currentView == MainView.notifications ? colors.primary : colors.iconSecondary, size: 22),
                    ),
                  ),
                ),
                const SizedBox(width: 24),
                MouseRegion(
                  cursor: SystemMouseCursors.click,
                  child: GestureDetector(
                    onTap: () => _showProfilePanel(context),
                    child: CircleAvatar(
                      radius: 16,
                      backgroundColor: colors.accent,
                      child: const Icon(Icons.person, size: 20, color: Colors.white),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _topTab(AppColorScheme colors, String text, bool isActive) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      decoration: isActive ? BoxDecoration(
        color: colors.primaryLight,
        borderRadius: BorderRadius.circular(20)
      ) : null,
      child: Text(
        text,
        style: isActive ? AppFonts.bodyMedium(color: colors.primary) : AppFonts.bodyMedium(color: colors.textTertiary),
      ),
    );
  }
}

// ==========================================
//           SEARCH PANEL
// ==========================================
class _SearchPanel extends ConsumerStatefulWidget {
  const _SearchPanel();

  @override
  ConsumerState<_SearchPanel> createState() => _SearchPanelState();
}

class _SearchPanelState extends ConsumerState<_SearchPanel> {
  List<String> _recentSearches = [
    "bastos na employee sa city hall",
    "sirang daan anonas",
    "basura san vicente",
    "traffic sa 168",
    "walang health facility",
  ];

  void _clearSearches() {
    setState(() => _recentSearches = []);
  }

  void _removeSearch(String s) {
    setState(() => _recentSearches.remove(s));
  }

  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);
    
    return Align(
      alignment: Alignment.topLeft,
      child: Material(
        color: Colors.transparent,
        child: Container(
          width: 380,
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
              // Header with back + search
              Padding(
                padding: const EdgeInsets.all(16),
                child: Row(
                  children: [
                    GestureDetector(
                      onTap: () => Navigator.of(context).pop(),
                      child: Icon(Icons.chevron_left, color: colors.iconSecondary, size: 24),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Container(
                        height: 40,
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        decoration: BoxDecoration(
                          color: colors.inputBackground,
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Row(
                          children: [
                            Icon(Icons.search, size: 18, color: colors.iconSecondary),
                            const SizedBox(width: 8),
                            Expanded(
                              child: TextField(
                                autofocus: true,
                                decoration: InputDecoration(
                                  hintText: 'shytarsier',
                                  hintStyle: TextStyle(color: colors.textHint, fontSize: 14),
                                  border: InputBorder.none,
                                  isDense: true,
                                  contentPadding: EdgeInsets.zero,
                                ),
                                style: TextStyle(fontSize: 14, color: colors.textPrimary),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ),

              // Recent searches
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("Recent", style: AppFonts.heading3(color: colors.textPrimary)),
                    GestureDetector(
                      onTap: _clearSearches,
                      child: MouseRegion(
                        cursor: SystemMouseCursors.click,
                        child: Text("Clear", style: AppFonts.bodySmall(color: colors.primary)),
                      ),
                    ),
                  ],
                ),
              ),
              ..._recentSearches.map((s) => Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                child: Row(
                  children: [
                    Icon(Icons.history, size: 18, color: colors.iconSecondary),
                    const SizedBox(width: 12),
                    Expanded(child: Text(s, style: AppFonts.bodyMedium(color: colors.textPrimary))),
                    GestureDetector(
                      onTap: () => _removeSearch(s),
                      child: MouseRegion(
                        cursor: SystemMouseCursors.click,
                        child: Icon(Icons.close, size: 16, color: colors.iconSecondary),
                      ),
                    ),
                  ],
                ),
              )),

              const SizedBox(height: 16),
            ],
          ),
        ),
      ),
    );
  }
}

// ==========================================
//           NOTIFICATIONS PANEL
// ==========================================
class _NotificationsPanel extends ConsumerStatefulWidget {
  const _NotificationsPanel();

  @override
  ConsumerState<_NotificationsPanel> createState() => _NotificationsPanelState();
}

class _NotificationsPanelState extends ConsumerState<_NotificationsPanel> {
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

// ==========================================
//           PROFILE PANEL
// ==========================================
class _ProfilePanel extends ConsumerWidget {
  const _ProfilePanel();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    final themeNotifier = ref.read(themeModeProvider.notifier);
    final isDarkMode = ref.watch(isDarkModeProvider);

    return Align(
      alignment: Alignment.topRight,
      child: Material(
        color: Colors.transparent,
        child: Container(
          width: 320,
          decoration: BoxDecoration(
            color: colors.card,
            borderRadius: const BorderRadius.only(
              bottomLeft: Radius.circular(16),
              bottomRight: Radius.circular(16),
            ),
            boxShadow: [
              BoxShadow(
                color: Colors.black.withValues(alpha: 0.15),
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
                padding: const EdgeInsets.all(16),
                child: Row(
                  children: [
                    GestureDetector(
                      onTap: () => Navigator.of(context).pop(),
                      child: Icon(Icons.chevron_left, color: colors.iconSecondary, size: 24),
                    ),
                    const SizedBox(width: 12),
                    CircleAvatar(
                      radius: 16,
                      backgroundColor: colors.accent,
                      child: const Icon(Icons.person, size: 18, color: Colors.white),
                    ),
                    const SizedBox(width: 10),
                    Text("shytarsier #0816", style: AppFonts.bodyMedium(color: colors.textPrimary)),
                  ],
                ),
              ),

              // Dark mode toggle
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                child: GestureDetector(
                  onTap: () => themeNotifier.toggleTheme(),
                  child: MouseRegion(
                    cursor: SystemMouseCursors.click,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                      decoration: BoxDecoration(
                        color: const Color(0xFF333333),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Icon(
                            isDarkMode ? Icons.light_mode : Icons.dark_mode, 
                            color: Colors.orangeAccent, 
                            size: 20
                          ),
                          const SizedBox(width: 8),
                          Text(isDarkMode ? "Light mode" : "Dark mode", style: AppFonts.bodyMedium(color: Colors.white)),
                        ],
                      ),
                    ),
                  ),
                ),
              ),

              const SizedBox(height: 16),

              // Menu items
              _menuItem(Icons.location_on, "Set location", colors.error, colors.textPrimary, colors.iconSecondary),
              _menuItem(Icons.help, "Help Center", colors.primary, colors.textPrimary, colors.iconSecondary, hasArrow: true),
              _menuItem(Icons.swap_horiz, "Switch Account", colors.iconSecondary, colors.textPrimary, colors.iconSecondary),
              _menuItem(Icons.logout, "Logout", colors.iconSecondary, colors.textPrimary, colors.iconSecondary),

              const SizedBox(height: 16),
            ],
          ),
        ),
      ),
    );
  }

  Widget _menuItem(IconData icon, String text, Color iconColor, Color textColor, Color arrowColor, {bool hasArrow = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
      child: Row(
        children: [
          Icon(icon, color: iconColor, size: 20),
          const SizedBox(width: 12),
          Text(text, style: AppFonts.bodyMedium(color: textColor)),
          if (hasArrow) ...[
            const Spacer(),
            Icon(Icons.chevron_right, color: arrowColor, size: 20),
          ],
        ],
      ),
    );
  }
}

// ==========================================
//           LEFT SIDEBAR (Menu Only)
// ==========================================

class LeftSidebar extends ConsumerStatefulWidget {
  const LeftSidebar({super.key});

  @override
  ConsumerState<LeftSidebar> createState() => _LeftSidebarState();
}

class _LeftSidebarState extends ConsumerState<LeftSidebar> {
  bool _complaintsOpen = false;

  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);
    
    return SingleChildScrollView(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // User Profile Mini
          Row(
            children: [
              CircleAvatar(
                radius: 20,
                backgroundColor: colors.accent,
                child: const Icon(Icons.person, color: Colors.white),
              ),
              const SizedBox(width: 12),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text("shytarsier #0816", style: AppFonts.bodyMedium(color: colors.textPrimary)),
                ],
              ),
            ],
          ),
          const SizedBox(height: 30),

          // Navigation Menu
          MouseRegion(
            cursor: SystemMouseCursors.click,
            child: GestureDetector(
              onTap: () {
                showDialog(
                  context: context,
                  builder: (context) => const CreateFeedbackModal(initialView: FeedbackModalView.main),
                );
              },
              child: _navItem(Icons.add_box, "Create feedback", colors),
            ),
          ),
          MouseRegion(cursor: SystemMouseCursors.click, child: _navItem(Icons.explore, "Explore", colors)),
          MouseRegion(cursor: SystemMouseCursors.click, child: _navItem(Icons.person, "Following", colors)),
          MouseRegion(cursor: SystemMouseCursors.click, child: _navItem(Icons.bookmark, "Saved", colors)),
          MouseRegion(cursor: SystemMouseCursors.click, child: _navItem(Icons.report, "Reports", colors)),


          const SizedBox(height: 30),

          // My Feedbacks Section
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text("My Feedbacks", style: AppFonts.heading3(color: colors.textPrimary)),
              IconButton(
                onPressed: () {},
                icon: Icon(Icons.refresh, size: 18, color: colors.iconSecondary),
                padding: EdgeInsets.zero,
                constraints: const BoxConstraints(),
              ),
            ],
          ),
          const SizedBox(height: 15),

          // Collapsible Menu
          GestureDetector(
            onTap: () => setState(() => _complaintsOpen = !_complaintsOpen),
            child: _navItem(Icons.warning, "Complaints", colors, isExpanded: true, isOpen: _complaintsOpen),
          ),
          if (_complaintsOpen)
            Padding(
              padding: const EdgeInsets.only(left: 40, bottom: 10),
              child: Column(
                children: [
                  _subNavItem(Icons.check_circle, "Resolved", colors),
                  _subNavItem(Icons.construction, "In Progress", colors, isActive: true),
                  _subNavItem(Icons.pause, "On hold", colors),
                ],
              ),
            ),

          _navItem(Icons.lightbulb, "Suggestions", colors),
          _navItem(Icons.thumb_up, "Compliments", colors),
        ],
      ),
    );
  }

  Widget _navItem(IconData icon, String text, AppColorScheme colors, {bool isExpanded = false, bool isOpen = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 12),
      child: Row(
        children: [
          Icon(icon, color: colors.primary, size: 24),
          const SizedBox(width: 16),
          Expanded(
            child: Text(text, style: AppFonts.bodyMedium(color: colors.textPrimary)),
          ),
          if (isExpanded) FaIcon(isOpen ? FontAwesomeIcons.chevronUp : FontAwesomeIcons.chevronDown, color: colors.iconSecondary, size: 14),
        ],
      ),
    );
  }

  Widget _subNavItem(IconData icon, String text, AppColorScheme colors, {bool isActive = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(
        children: [
          Icon(icon, color: colors.primary, size: 20),
          const SizedBox(width: 12),
          Text(text, style: isActive ? AppFonts.bodyMedium(color: colors.textPrimary) : AppFonts.bodySmall(color: colors.textSecondary)),
          if (isActive) ...[
            const Spacer(),
            Container(
              width: 6,
              height: 6,
              decoration: const BoxDecoration(
                color: Colors.green,
                shape: BoxShape.circle,
              ),
            )
          ]
        ],
      ),
    );
  }
}

// ==========================================
//           MIDDLE COLUMN (Feed Only)
// ==========================================

class MainFeed extends ConsumerWidget {
  const MainFeed({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final feedbacksState = ref.watch(feedbacksFeedProvider);

    return ScrollConfiguration(
      behavior: ScrollConfiguration.of(context).copyWith(scrollbars: false),
      child: feedbacksState.when(
        data: (feedbacks) => ListView.builder(
          padding: const EdgeInsets.all(0),
          itemCount: feedbacks.length + 1,
          itemBuilder: (context, index) {
            if (index == 0) {
              return const ShareExperienceCard();
            }
            final feedback = feedbacks[index - 1];
            return FeedbackCard(feedback: feedback);
          },
        ),
        loading: () => const Center(child: Padding(padding: EdgeInsets.all(20), child: CircularProgressIndicator())),
        error: (err, stack) => Center(child: Padding(padding: EdgeInsets.all(20), child: Text('Error: $err'))),
      ),
    );
  }
}

class ShareExperienceCard extends ConsumerWidget {
  const ShareExperienceCard({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Container(
        decoration: BoxDecoration(
          color: colors.card,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: colors.shadow,
              blurRadius: 8,
              offset: const Offset(0, 2),
            )
          ],
        ),
        padding: const EdgeInsets.all(16),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            CircleAvatar(
              backgroundColor: colors.accent,
              child: const Icon(Icons.person, color: Colors.white),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: MouseRegion(
                cursor: SystemMouseCursors.click,
                child: GestureDetector(
                  onTap: () {
                    showDialog(
                      context: context,
                      builder: (context) => const CreateFeedbackModal(initialView: FeedbackModalView.main),
                    );
                  },
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                    decoration: BoxDecoration(
                      color: colors.inputBackground,
                      borderRadius: BorderRadius.circular(24),
                    ),
                    child: Text("Share your experience with us", style: AppFonts.bodySmall(color: colors.textSecondary)),
                  ),
                ),
              ),
            ),
            const SizedBox(width: 16),
            _actionIcon(
              Icons.image, 
              "Photo", 
              colors.success, 
              context, 
              autoPickPhoto: true
            ),
            const SizedBox(width: 12),
            _actionIcon(
              Icons.location_on, 
              "Location", 
              colors.error, 
              context, 
              initialView: FeedbackModalView.location
            ),
            const SizedBox(width: 12),
            _actionIcon(
              FontAwesomeIcons.bullhorn, 
              "Complaint Type", 
              colors.amber, 
              context, 
              initialView: FeedbackModalView.feedbackType
            ),
            const SizedBox(width: 12),
            _actionIcon(
              Icons.grid_view_rounded, 
              "Service Category", 
              Colors.blue, 
              context, 
              initialView: FeedbackModalView.serviceCategory
            ),
          ],
        ),
      ),
    );
  }

  Widget _actionIcon(
    IconData icon, 
    String tooltip, 
    Color color, 
    BuildContext context, 
    {FeedbackModalView? initialView, bool autoPickPhoto = false}
  ) {
    return Tooltip(
      message: tooltip,
      child: MouseRegion(
        cursor: SystemMouseCursors.click,
        child: GestureDetector(
           onTap: () {
            showDialog(
                context: context,
                builder: (context) => CreateFeedbackModal(initialView: initialView ?? FeedbackModalView.main, autoPickPhoto: autoPickPhoto),
              );
           },
           child: Icon(icon, color: color, size: 20),
        ),
      ),
    );
  }
}


class FeedbackCard extends ConsumerStatefulWidget {
  final model.Feedback feedback;

  const FeedbackCard({super.key, required this.feedback});

  @override
  ConsumerState<FeedbackCard> createState() => _FeedbackCardState();
}

class _FeedbackCardState extends ConsumerState<FeedbackCard> {
  late bool isLiked;
  late int likesCount;
  bool isSaved = false;
  bool isFollowing = false;

  @override
  void initState() {
    super.initState();
    isLiked = false;
    likesCount = widget.feedback.likesCount;
  }

  void _toggleLike() {
    setState(() {
      isLiked = !isLiked;
      if (isLiked) {
        likesCount++;
      } else {
        likesCount--;
      }
    });
  }

  void _toggleFollow() {
    setState(() {
      isFollowing = !isFollowing;
    });
  }

  void _toggleSave() {
    setState(() {
      isSaved = !isSaved;
    });
  }

  String _formatTime(DateTime time) {
    final now = DateTime.now();
    final difference = now.difference(time);
    if (difference.inDays > 0) return '${difference.inDays}d ago';
    if (difference.inHours > 0) return '${difference.inHours}h ago';
    if (difference.inMinutes > 0) return '${difference.inMinutes}m ago';
    return 'Just now';
  }

  String _getComplaintType(model.ComplaintType type) {
     switch (type) {
      case model.ComplaintType.complaint: return 'Complaint';
      case model.ComplaintType.suggestion: return 'Suggestion';
      case model.ComplaintType.compliment: return 'Compliment';
    }
  }

  Widget _tag(IconData icon, String text, Color color, Color textColor) {
    return Row(
      children: [
        Icon(icon, size: 12, color: color),
        const SizedBox(width: 4),
        Text(text, style: AppFonts.caption(color: textColor)),
      ],
    );
  }

  String _formatLocationName(String? name) {
    if (name == null) return 'Unknown';
    if (name.toLowerCase().startsWith('my location') && name.contains('(') && name.contains(')')) {
      final startIndex = name.indexOf('(') + 1;
      final endIndex = name.indexOf(')');
      if (endIndex > startIndex) {
        return name.substring(startIndex, endIndex);
      }
    }
    return name;
  }

  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);
    
    final user = widget.feedback.user;
    final username = user?.username ?? 'Citizen';
    String citiId = user?.citiId ?? '';
    if (citiId.toUpperCase().startsWith("CITI")) {
      citiId = "#${citiId.substring(4)}";
    }

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
      child: Container(
        decoration: BoxDecoration(
          color: colors.card,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: colors.shadow,
              blurRadius: 8,
              offset: const Offset(0, 2),
            )
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Header
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      CircleAvatar(
                        backgroundColor: colors.accent,
                        child: const Icon(Icons.person, color: Colors.white),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            // Username + CitiID + Follow + Bookmark
                            Row(
                              children: [
                                Text(username, style: AppFonts.bodyMedium(color: colors.textPrimary)),
                                const SizedBox(width: 6),
                                Text(citiId, style: AppFonts.bodyMedium(color: colors.textTertiary)),
                                const SizedBox(width: 8),
                                Text("•", style: AppFonts.caption(color: colors.textTertiary)),
                                const SizedBox(width: 8),
                                GestureDetector(
                                  onTap: _toggleFollow,
                                  child: Text(
                                    isFollowing ? "Unfollow" : "Follow",
                                    style: AppFonts.bodyMedium(
                                      color: isFollowing ? colors.textTertiary : colors.primary
                                    )
                                  ),
                                ),
                                const Spacer(),
                                Tooltip(
                                  message: isSaved ? "Unsave" : "Save",
                                  child: GestureDetector(
                                    onTap: _toggleSave,
                                    child: MouseRegion(
                                      cursor: SystemMouseCursors.click,
                                      child: Icon(
                                        isSaved ? Icons.bookmark : Icons.bookmark_border, 
                                        color: colors.primary, 
                                        size: 22
                                      ),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 6),
                            // Metadata Row
                            SingleChildScrollView(
                              scrollDirection: Axis.horizontal,
                              child: Row(
                                children: [
                                  Text(_formatTime(widget.feedback.createdAt), style: AppFonts.caption(color: colors.textHint)),
                                  const SizedBox(width: 8),
                                  Text("•", style: AppFonts.caption(color: colors.textHint)),
                                  const SizedBox(width: 8),
                                  _tag(FontAwesomeIcons.bullhorn, _getComplaintType(widget.feedback.complaintType), colors.amber, colors.textHint),
                                  const SizedBox(width: 8),
                                  Text("•", style: AppFonts.caption(color: colors.textHint)),
                                  const SizedBox(width: 8),
                                  _tag(Icons.grid_view_rounded, widget.feedback.serviceCategory?.name ?? 'General', colors.primary, colors.textHint),
                                  const SizedBox(width: 8),
                                  Text("•", style: AppFonts.caption(color: colors.textHint)),
                                  const SizedBox(width: 8),
                                  _tag(Icons.location_on, _formatLocationName(widget.feedback.location?.name), colors.error, colors.textHint),
                                  if (widget.feedback.isVerified) ...[
                                    const SizedBox(width: 8),
                                    Text("•", style: AppFonts.caption(color: colors.textHint)),
                                    const SizedBox(width: 8),
                                    _tag(Icons.verified, "Verified", colors.primary, colors.textHint),
                                  ]
                                ],
                              ),
                            )
                          ],
                        ),
                      )
                    ],
                  ),
                  const SizedBox(height: 12),
                  // Content Text
                  Text(widget.feedback.caption, style: AppFonts.bodyMedium(color: colors.textSecondary)),
                  const SizedBox(height: 15),
                ],
              ),
            ),
             // Verification/Status Footer Section
             _buildStatusFooter(),

             // Stats
             Padding(
               padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
               child: Row(
                 children: [
                   Tooltip(
                     message: isLiked ? "Unlike" : "Like",
                     child: GestureDetector(
                       onTap: _toggleLike,
                       child: MouseRegion(
                         cursor: SystemMouseCursors.click,
                         child: Icon(
                           isLiked ? Icons.favorite : Icons.favorite_border, 
                           color: isLiked ? colors.error : colors.iconSecondary, 
                           size: 22
                         ),
                       ),
                     ),
                   ),
                   const SizedBox(width: 8),
                   Text(likesCount.toString(), style: AppFonts.bodyMedium(color: colors.textPrimary)),
                   const Spacer(),
                   
                   Tooltip(
                     message: "Comment",
                     child: MouseRegion(
                       cursor: SystemMouseCursors.click,
                       child: Icon(Icons.chat_bubble_outline, color: colors.iconSecondary, size: 20),
                     ),
                   ),
                   const SizedBox(width: 8),
                   Text(widget.feedback.discussionsCount.toString(), style: AppFonts.bodyMedium(color: colors.textPrimary)),
                   const Spacer(),

                   Tooltip(
                     message: "Share",
                     child: MouseRegion(
                       cursor: SystemMouseCursors.click,
                       child: Icon(Icons.share, color: colors.iconSecondary, size: 20),
                     ),
                   ),
                   const SizedBox(width: 8),
                   Text(widget.feedback.sharesCount.toString(), style: AppFonts.bodyMedium(color: colors.textPrimary)),
                 ],
               ),
             )
          ],
        ),
      ),
    );
  }

  Widget _buildStatusFooter() {
    final colors = ref.watch(appColorsProvider);
    
    // 1. Help Us Verify (Unverified AND Not Resolved AND Not Rejected)
    if (!widget.feedback.isVerified && 
        widget.feedback.status != model.FeedbackStatus.resolved && 
        widget.feedback.status != model.FeedbackStatus.rejected) {
       return Container(
        width: double.infinity,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        decoration: BoxDecoration(
          color: colors.success.withValues(alpha: 0.04),
          border: Border(
            left: BorderSide(color: colors.success.withValues(alpha: 0.2), width: 4),
          ),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text("Help us verify this information", style: AppFonts.bodyMedium(color: colors.textPrimary)),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              decoration: BoxDecoration(
                color: colors.success.withValues(alpha: 0.08),
                borderRadius: BorderRadius.circular(6),
              ),
              child: Text(
                "Confirm",
                style: AppFonts.bodySmall(color: colors.success),
              ),
            ),
          ],
        ),
      );
    } 
    
    // 2. Verified Status Banners
    if (widget.feedback.isVerified) {
      String text = "";
      Color color = Colors.grey;
      
      switch (widget.feedback.status) {
        case model.FeedbackStatus.inProgress:
          text = "This feedback is being processed.";
          color = colors.success;
          break;
        case model.FeedbackStatus.onHold:
          text = "This feedback is on hold.";
          color = colors.warning;
          break;
        case model.FeedbackStatus.resolved:
          text = "This feedback is resolved.";
          color = colors.primary; 
          break;
        default:
          return const SizedBox.shrink(); // Hide if Pending/Rejected
      }

      return Container(
        width: double.infinity,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        decoration: BoxDecoration(
          color: color.withValues(alpha: 0.04),
          border: Border(
            left: BorderSide(color: color.withValues(alpha: 0.2), width: 4),
          ),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Expanded(child: Text(text, style: AppFonts.bodyMedium(color: colors.textPrimary))),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              decoration: BoxDecoration(
                color: color.withValues(alpha: 0.08),
                borderRadius: BorderRadius.circular(6),
              ),
              child: Text("View details", style: AppFonts.bodySmall(color: color)),
            ),
          ],
        ),
      );
    }

    return const SizedBox.shrink();
  }
}

// ==========================================
// ==========================================
//           RIGHT SIDEBAR (Widgets Only)
// ==========================================

class RightSidebar extends ConsumerWidget {
  const RightSidebar({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    
    return SingleChildScrollView(
      padding: const EdgeInsets.all(20),
      child: Column(
        children: [
          // "What's happening" Card
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: colors.card,
              borderRadius: BorderRadius.circular(16),
              boxShadow: [
                BoxShadow(
                  color: colors.shadow,
                  blurRadius: 10,
                  offset: const Offset(0, 4),
                )
              ]
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("What's happening", style: AppFonts.heading3(color: colors.textPrimary)),
                    IconButton(
                      onPressed: () {},
                      icon: Icon(Icons.refresh, size: 18, color: colors.textTertiary),
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                _trendingItem("fire", "bastos na employee sa city hall", colors.textPrimary, colors.textTertiary, colors.primary),
                _trendingItem("2", "sirang daan anonas", colors.textPrimary, colors.textTertiary, colors.primary),
                _trendingItem("3", "basura san vicente", colors.textPrimary, colors.textTertiary, colors.primary),
                _trendingItem("4", "traffic sa 168", colors.textPrimary, colors.textTertiary, colors.primary),
                const SizedBox(height: 16),
                Row(
                  children: [
                    SizedBox(
                      width: 16, 
                      height: 16, 
                      child: CircularProgressIndicator(strokeWidth: 2, color: colors.accent)
                    ),
                    const SizedBox(width: 10),
                    Text("Almost done, looking for buzz...", style: AppFonts.caption(color: colors.textTertiary)),
                  ],
                )
              ],
            ),
          ),

          const SizedBox(height: 20),

          // "Recent from Following" Card
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: colors.card,
              borderRadius: BorderRadius.circular(16),
               boxShadow: [
                BoxShadow(
                  color: colors.shadow,
                  blurRadius: 10,
                  offset: const Offset(0, 4),
                )
              ]
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("Recent from Following", style: AppFonts.heading3(color: colors.textPrimary)),
                    IconButton(
                      onPressed: () {},
                      icon: Icon(Icons.refresh, color: colors.textTertiary, size: 18),
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                _followingItem("pinkpanther", Colors.pink, "2 new posts", colors.textSecondary, colors.textTertiary),
                _followingItem("bravetamaraw", Colors.brown, "1 new post", colors.textSecondary, colors.textTertiary),
                _followingItem("timidshark", Colors.purple, "4 new posts", colors.textSecondary, colors.textTertiary),
              ],
            ),
          ),
        ],
      ),
    );
  }

  static Widget _trendingItem(String iconOrNum, String text, Color textColor, Color captionColor, Color primaryColor) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(
        children: [
          SizedBox(
            width: 24,
            child: iconOrNum == "fire" 
              ? const Icon(Icons.local_fire_department, color: Colors.red, size: 20)
              : Text(iconOrNum, style: AppFonts.heading1(color: primaryColor)),
          ),
          const SizedBox(width: 12),
          Expanded(child: Text(text, style: AppFonts.bodyMedium(color: textColor))),
          Icon(Icons.north_east, size: 14, color: captionColor),
        ],
      ),
    );
  }

  static Widget _followingItem(String name, Color color, String status, Color textColor, Color captionColor) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(
        children: [
          CircleAvatar(
            radius: 16,
            backgroundColor: color,
            child: const Icon(Icons.person, color: Colors.white, size: 16),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text("$name #0816", style: AppFonts.bodySmall(color: textColor)),
              ],
            )
          ),
          Container(
            width: 6, 
            height: 6, 
            decoration: const BoxDecoration(color: Colors.green, shape: BoxShape.circle)
          ),
          const SizedBox(width: 6),
          Text(status, style: AppFonts.caption(color: captionColor)),
        ],
      ),
    );
  }
}



