import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';
import 'package:citisense/screens/web/widgets/panels/search_panel.dart';
import 'package:citisense/screens/web/widgets/panels/notifications_panel.dart';
import 'package:citisense/screens/web/widgets/panels/profile_panel.dart';

enum MainView { home, communityInsights, notifications }
enum FeedTab { following, forYou, nearby }
enum InsightsFilter { last24Hours, last7Days, last31Days, selectRange }

class TopNavigationBar extends ConsumerWidget {
  final MainView currentView;
  final ValueChanged<MainView> onViewChanged;
  final FeedTab currentFeedTab;
  final ValueChanged<FeedTab> onFeedTabChanged;
  final InsightsFilter currentInsightsFilter;
  final ValueChanged<InsightsFilter> onInsightsFilterChanged;

  const TopNavigationBar({
    super.key, 
    required this.currentView, 
    required this.onViewChanged,
    required this.currentFeedTab,
    required this.onFeedTabChanged,
    required this.currentInsightsFilter,
    required this.onInsightsFilterChanged,
  });

  void _showSearchPanel(BuildContext context) {
    showDialog(
      context: context,
      barrierColor: Colors.transparent,
      builder: (ctx) => const SearchPanel(),
    );
  }

  void _showNotificationsPanel(BuildContext context) {
    showDialog(
      context: context,
      barrierColor: Colors.transparent,
      builder: (ctx) => const NotificationsPanel(),
    );
  }

  void _showProfilePanel(BuildContext context) {
    showDialog(
      context: context,
      barrierColor: Colors.transparent,
      builder: (ctx) => const ProfilePanel(),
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

          // MIDDLE PART: Center Tabs (depends on current view)
          Expanded(
            flex: 45,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: currentView == MainView.communityInsights
                ? [
                    _insightsTab(colors, "Last 24 hours", InsightsFilter.last24Hours, currentInsightsFilter == InsightsFilter.last24Hours),
                    const SizedBox(width: 20),
                    _insightsTab(colors, "Last 7 days", InsightsFilter.last7Days, currentInsightsFilter == InsightsFilter.last7Days),
                    const SizedBox(width: 20),
                    _insightsTab(colors, "Last 31 days", InsightsFilter.last31Days, currentInsightsFilter == InsightsFilter.last31Days),
                    const SizedBox(width: 20),
                    _insightsTab(colors, "Select range", InsightsFilter.selectRange, currentInsightsFilter == InsightsFilter.selectRange),
                  ]
                : [
                    _feedTab(colors, "Following", FeedTab.following, currentFeedTab == FeedTab.following),
                    const SizedBox(width: 20),
                    _feedTab(colors, "For you", FeedTab.forYou, currentFeedTab == FeedTab.forYou),
                    const SizedBox(width: 20),
                    _feedTab(colors, "Nearby", FeedTab.nearby, currentFeedTab == FeedTab.nearby),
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

  Widget _feedTab(AppColorScheme colors, String text, FeedTab tab, bool isActive) {
    return MouseRegion(
      cursor: SystemMouseCursors.click,
      child: GestureDetector(
        onTap: () => onFeedTabChanged(tab),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
          decoration: isActive ? BoxDecoration(
            color: colors.primaryLight,
            borderRadius: BorderRadius.circular(20)
          ) : null,
          child: Text(
            text,
            style: isActive ? AppFonts.bodyMedium(color: colors.primary) : AppFonts.bodyMedium(color: colors.textTertiary),
          ),
        ),
      ),
    );
  }

  Widget _insightsTab(AppColorScheme colors, String text, InsightsFilter filter, bool isActive) {
    return MouseRegion(
      cursor: SystemMouseCursors.click,
      child: GestureDetector(
        onTap: () => onInsightsFilterChanged(filter),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
          decoration: isActive ? BoxDecoration(
            color: colors.primaryLight,
            borderRadius: BorderRadius.circular(20)
          ) : null,
          child: Text(
            text,
            style: isActive ? AppFonts.bodyMedium(color: colors.primary) : AppFonts.bodyMedium(color: colors.textTertiary),
          ),
        ),
      ),
    );
  }
}
