import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_theme.dart';
import 'package:citisense/theme/app_colors.dart';
import 'package:citisense/providers/theme_provider.dart';
import 'package:citisense/widgets/date_range_picker_modal.dart';

// Home widgets
import 'package:citisense/widgets/home/top_navigation_bar.dart';
import 'package:citisense/widgets/home/left_sidebar.dart';
import 'package:citisense/widgets/home/right_sidebar.dart';
import 'package:citisense/widgets/home/main_feed.dart';

// Views
import 'package:citisense/screens/views/community_insights_view.dart';
import 'package:citisense/screens/views/notifications_view.dart';

// Re-export MainView, FeedTab, and InsightsFilter for use in other files
export 'package:citisense/widgets/home/top_navigation_bar.dart' show MainView, FeedTab, InsightsFilter;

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

class MainScreen extends ConsumerStatefulWidget {
  const MainScreen({super.key});

  @override
  ConsumerState<MainScreen> createState() => _MainScreenState();
}

class _MainScreenState extends ConsumerState<MainScreen> {
  MainView _currentView = MainView.home;
  FeedTab _currentFeedTab = FeedTab.forYou;
  InsightsFilter _currentInsightsFilter = InsightsFilter.last24Hours;
  DateTimeRange? _selectedDateRange;

  void _setView(MainView view) {
    setState(() => _currentView = view);
  }

  void _setFeedTab(FeedTab tab) {
    setState(() => _currentFeedTab = tab);
  }

  void _setInsightsFilter(InsightsFilter filter) {
    if (filter == InsightsFilter.selectRange) {
      _showDateRangePicker();
    }
    setState(() => _currentInsightsFilter = filter);
  }

  Future<void> _showDateRangePicker() async {
    final now = DateTime.now();
    final picked = await showCustomDateRangePicker(
      context: context,
      firstDate: DateTime(now.year - 10),
      lastDate: now,
      initialRange: _selectedDateRange,
    );
    if (picked != null) {
      setState(() {
        _selectedDateRange = picked;
        _currentInsightsFilter = InsightsFilter.selectRange;
      });
    }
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
            currentFeedTab: _currentFeedTab,
            onFeedTabChanged: _setFeedTab,
            currentInsightsFilter: _currentInsightsFilter,
            onInsightsFilterChanged: _setInsightsFilter,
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
                      child: MainFeed(currentTab: _currentFeedTab),
                    ),

                    // --- RIGHT COLUMN (Widgets Only) ---
                    const Expanded(
                      flex: 30,
                      child: RightSidebar(),
                    ),
                  ],
                )
              : _currentView == MainView.communityInsights
                ? CommunityInsightsView(
                    currentFilter: _currentInsightsFilter,
                    selectedDateRange: _selectedDateRange,
                  )
                : const NotificationsView(),
          ),
        ],
      ),
    );
  }
}
