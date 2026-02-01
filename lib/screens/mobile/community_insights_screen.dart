import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_colors.dart';

/// Time filter options
enum TimeFilter { last24Hours, last7Days, last30Days, customRange }

/// Provider for current time filter
final timeFilterProvider = StateProvider<TimeFilter>(
  (ref) => TimeFilter.last24Hours,
);

/// Provider for custom date range
final customDateRangeProvider = StateProvider<DateTimeRange?>((ref) => null);

class CommunityInsightsScreen extends ConsumerStatefulWidget {
  const CommunityInsightsScreen({super.key});

  @override
  ConsumerState<CommunityInsightsScreen> createState() =>
      _CommunityInsightsScreenState();
}

class _CommunityInsightsScreenState
    extends ConsumerState<CommunityInsightsScreen> {
  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);
    final currentFilter = ref.watch(timeFilterProvider);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Header with filter dropdown
        _buildHeader(colors, currentFilter),

        Divider(height: 1, color: colors.divider),

        // Content
        Expanded(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // What's happening section
                _buildSection(
                  colors: colors,
                  icon: Icons.local_fire_department,
                  iconColor: colors.primary,
                  title: "What's happening",
                  emptyMessage: _getEmptyMessage(currentFilter),
                ),

                const SizedBox(height: 24),

                // How much citizens shared section
                _buildSection(
                  colors: colors,
                  icon: Icons.pie_chart,
                  iconColor: colors.primary,
                  title: "How much citizens shared",
                  emptyMessage: _getEmptyMessage(currentFilter),
                ),

                const SizedBox(height: 24),

                // How citizens feel section
                _buildSection(
                  colors: colors,
                  icon: Icons.emoji_emotions,
                  iconColor: colors.primary,
                  title: "How citizens feel",
                  emptyMessage: _getEmptyMessage(currentFilter),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildHeader(AppColorScheme colors, TimeFilter currentFilter) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(
                'Community Insights',
                style: TextStyle(
                  fontSize: 22,
                  fontWeight: FontWeight.bold,
                  color: colors.textPrimary,
                ),
              ),
              const Spacer(),
              // Filter icon button
              GestureDetector(
                onTap: () => _showFilterMenu(colors),
                child: Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: colors.surface,
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: colors.divider),
                  ),
                  child: Icon(
                    Icons.filter_list_rounded,
                    size: 22,
                    color: colors.primary,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          // Current filter chip
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
            decoration: BoxDecoration(
              color: colors.primary.withValues(alpha: 0.1),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  Icons.calendar_today_rounded,
                  size: 14,
                  color: colors.primary,
                ),
                const SizedBox(width: 6),
                Text(
                  _getFilterLabel(currentFilter),
                  style: TextStyle(
                    fontSize: 12,
                    color: colors.primary,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  void _showFilterMenu(AppColorScheme colors) {
    final currentFilter = ref.read(timeFilterProvider);

    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (context) => Container(
        decoration: BoxDecoration(
          color: colors.surface,
          borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            // Handle bar
            Container(
              margin: const EdgeInsets.only(top: 12),
              width: 40,
              height: 4,
              decoration: BoxDecoration(
                color: colors.divider,
                borderRadius: BorderRadius.circular(2),
              ),
            ),

            // Title with icon
            Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(
                    Icons.filter_list_rounded,
                    size: 22,
                    color: colors.primary,
                  ),
                  const SizedBox(width: 8),
                  Text(
                    'Filter by Time',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: colors.textPrimary,
                    ),
                  ),
                ],
              ),
            ),

            Divider(height: 1, color: colors.divider),

            // Preset options
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'QUICK FILTERS',
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w600,
                      color: colors.textTertiary,
                      letterSpacing: 0.5,
                    ),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      _buildQuickFilterChip(
                        colors: colors,
                        label: '24h',
                        filter: TimeFilter.last24Hours,
                        isSelected: currentFilter == TimeFilter.last24Hours,
                      ),
                      const SizedBox(width: 8),
                      _buildQuickFilterChip(
                        colors: colors,
                        label: '7d',
                        filter: TimeFilter.last7Days,
                        isSelected: currentFilter == TimeFilter.last7Days,
                      ),
                      const SizedBox(width: 8),
                      _buildQuickFilterChip(
                        colors: colors,
                        label: '30d',
                        filter: TimeFilter.last30Days,
                        isSelected: currentFilter == TimeFilter.last30Days,
                      ),
                    ],
                  ),
                ],
              ),
            ),

            Divider(height: 1, color: colors.divider),

            // Custom date range
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'CUSTOM RANGE',
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w600,
                      color: colors.textTertiary,
                      letterSpacing: 0.5,
                    ),
                  ),
                  const SizedBox(height: 12),
                  _buildDateRangeSelector(colors, currentFilter),
                ],
              ),
            ),

            const SizedBox(height: 16),
          ],
        ),
      ),
    );
  }

  Widget _buildQuickFilterChip({
    required AppColorScheme colors,
    required String label,
    required TimeFilter filter,
    required bool isSelected,
  }) {
    return GestureDetector(
      onTap: () {
        ref.read(timeFilterProvider.notifier).state = filter;
        ref.read(customDateRangeProvider.notifier).state = null;
        Navigator.pop(context);
      },
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
        decoration: BoxDecoration(
          color: isSelected ? colors.primary : colors.surface,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(
            color: isSelected ? colors.primary : colors.divider,
            width: isSelected ? 2 : 1,
          ),
        ),
        child: Text(
          label,
          style: TextStyle(
            fontSize: 14,
            fontWeight: FontWeight.w600,
            color: isSelected ? Colors.white : colors.textSecondary,
          ),
        ),
      ),
    );
  }

  Widget _buildDateRangeSelector(
    AppColorScheme colors,
    TimeFilter currentFilter,
  ) {
    final customRange = ref.watch(customDateRangeProvider);
    final hasCustomRange =
        currentFilter == TimeFilter.customRange && customRange != null;

    return GestureDetector(
      onTap: () {
        Navigator.pop(context);
        _showDateRangePicker(colors);
      },
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: hasCustomRange
              ? colors.primary.withValues(alpha: 0.1)
              : colors.background,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: hasCustomRange ? colors.primary : colors.divider,
            width: hasCustomRange ? 2 : 1,
          ),
        ),
        child: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: hasCustomRange ? colors.primary : colors.surface,
                borderRadius: BorderRadius.circular(8),
              ),
              child: Icon(
                Icons.date_range_rounded,
                size: 20,
                color: hasCustomRange ? Colors.white : colors.textSecondary,
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    hasCustomRange ? 'Selected Range' : 'Pick a date range',
                    style: TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w600,
                      color: hasCustomRange
                          ? colors.primary
                          : colors.textPrimary,
                    ),
                  ),
                  if (hasCustomRange) ...[
                    const SizedBox(height: 2),
                    Text(
                      '${_formatDateFull(customRange.start)} - ${_formatDateFull(customRange.end)}',
                      style: TextStyle(
                        fontSize: 12,
                        color: colors.textSecondary,
                      ),
                    ),
                  ] else ...[
                    const SizedBox(height: 2),
                    Text(
                      'Tap to select start and end dates',
                      style: TextStyle(
                        fontSize: 12,
                        color: colors.textTertiary,
                      ),
                    ),
                  ],
                ],
              ),
            ),
            Icon(
              Icons.chevron_right_rounded,
              color: hasCustomRange ? colors.primary : colors.textTertiary,
            ),
          ],
        ),
      ),
    );
  }

  String _formatDateFull(DateTime date) {
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return '${months[date.month - 1]} ${date.day}, ${date.year}';
  }

  Future<void> _showDateRangePicker(AppColorScheme colors) async {
    final now = DateTime.now();
    final initialRange =
        ref.read(customDateRangeProvider) ??
        DateTimeRange(start: now.subtract(const Duration(days: 7)), end: now);

    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (context) => _CustomDateRangePicker(
        colors: colors,
        initialRange: initialRange,
        maxDate: now,
        onApply: (range) {
          ref.read(timeFilterProvider.notifier).state = TimeFilter.customRange;
          ref.read(customDateRangeProvider.notifier).state = range;
        },
      ),
    );
  }

  String _getFilterLabel(TimeFilter filter) {
    final customRange = ref.watch(customDateRangeProvider);

    switch (filter) {
      case TimeFilter.last24Hours:
        return 'Last 24 hours';
      case TimeFilter.last7Days:
        return 'Last 7 days';
      case TimeFilter.last30Days:
        return 'Last 30 days';
      case TimeFilter.customRange:
        if (customRange != null) {
          return '${_formatDate(customRange.start)} - ${_formatDate(customRange.end)}';
        }
        return 'Custom range';
    }
  }

  String _formatDate(DateTime date) {
    return '${date.month}/${date.day}';
  }

  String _getEmptyMessage(TimeFilter filter) {
    final customRange = ref.watch(customDateRangeProvider);

    switch (filter) {
      case TimeFilter.last24Hours:
        return 'No feedback in the last 24 hours';
      case TimeFilter.last7Days:
        return 'No feedback in the last 7 days';
      case TimeFilter.last30Days:
        return 'No feedback in the last 30 days';
      case TimeFilter.customRange:
        if (customRange != null) {
          return 'No feedback from ${_formatDate(customRange.start)} to ${_formatDate(customRange.end)}';
        }
        return 'No feedback in the selected range';
    }
  }

  Widget _buildSection({
    required AppColorScheme colors,
    required IconData icon,
    required Color iconColor,
    required String title,
    required String emptyMessage,
  }) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Section header
        Row(
          children: [
            Icon(icon, color: iconColor, size: 22),
            const SizedBox(width: 8),
            Text(
              title,
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w600,
                color: colors.textPrimary,
              ),
            ),
          ],
        ),

        const SizedBox(height: 16),

        // Empty state
        Container(
          width: double.infinity,
          padding: const EdgeInsets.all(32),
          decoration: BoxDecoration(
            color: colors.surface,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: colors.divider),
          ),
          child: Column(
            children: [
              Icon(Icons.inbox_outlined, size: 48, color: colors.textTertiary),
              const SizedBox(height: 12),
              Text(
                emptyMessage,
                style: TextStyle(fontSize: 14, color: colors.textTertiary),
                textAlign: TextAlign.center,
              ),
            ],
          ),
        ),
      ],
    );
  }
}

/// Custom Date Range Picker Widget
class _CustomDateRangePicker extends StatefulWidget {
  final AppColorScheme colors;
  final DateTimeRange initialRange;
  final DateTime maxDate;
  final void Function(DateTimeRange) onApply;

  const _CustomDateRangePicker({
    required this.colors,
    required this.initialRange,
    required this.maxDate,
    required this.onApply,
  });

  @override
  State<_CustomDateRangePicker> createState() => _CustomDateRangePickerState();
}

enum _PickerMode { day, month, year }

class _CustomDateRangePickerState extends State<_CustomDateRangePicker> {
  late DateTime _startDate;
  late DateTime _endDate;
  late DateTime _currentMonth;
  bool _selectingStart = true;
  _PickerMode _pickerMode = _PickerMode.day;

  @override
  void initState() {
    super.initState();
    _startDate = widget.initialRange.start;
    _endDate = widget.initialRange.end;
    _currentMonth = DateTime(_startDate.year, _startDate.month);
  }

  @override
  Widget build(BuildContext context) {
    final colors = widget.colors;

    return Container(
      height: MediaQuery.of(context).size.height * 0.75,
      decoration: BoxDecoration(
        color: colors.surface,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Column(
        children: [
          // Handle bar
          Container(
            margin: const EdgeInsets.only(top: 12),
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: colors.divider,
              borderRadius: BorderRadius.circular(2),
            ),
          ),

          // Header
          Padding(
            padding: const EdgeInsets.all(16),
            child: Row(
              children: [
                Text(
                  'Select Date Range',
                  style: TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.bold,
                    color: colors.textPrimary,
                  ),
                ),
                const Spacer(),
                GestureDetector(
                  onTap: () => Navigator.pop(context),
                  child: Icon(Icons.close_rounded, color: colors.textSecondary),
                ),
              ],
            ),
          ),

          // Date selection cards
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Row(
              children: [
                Expanded(
                  child: _buildDateCard(
                    colors: colors,
                    label: 'Start Date',
                    date: _startDate,
                    isSelected: _selectingStart,
                    onTap: () => setState(() => _selectingStart = true),
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 12),
                  child: Icon(
                    Icons.arrow_forward_rounded,
                    color: colors.textTertiary,
                    size: 20,
                  ),
                ),
                Expanded(
                  child: _buildDateCard(
                    colors: colors,
                    label: 'End Date',
                    date: _endDate,
                    isSelected: !_selectingStart,
                    onTap: () => setState(() => _selectingStart = false),
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 16),

          Divider(height: 1, color: colors.divider),

          // Month navigation
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                GestureDetector(
                  onTap: _previousMonth,
                  child: Container(
                    padding: const EdgeInsets.all(8),
                    decoration: BoxDecoration(
                      color: colors.background,
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Icon(
                      Icons.chevron_left_rounded,
                      color: colors.textSecondary,
                    ),
                  ),
                ),
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    // Month button
                    GestureDetector(
                      onTap: () {
                        setState(() {
                          _pickerMode = _PickerMode.month;
                        });
                      },
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 6,
                        ),
                        decoration: BoxDecoration(
                          color: _pickerMode == _PickerMode.month
                              ? colors.primary.withValues(alpha: 0.1)
                              : colors.background,
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(
                            color: _pickerMode == _PickerMode.month
                                ? colors.primary
                                : colors.divider,
                          ),
                        ),
                        child: Text(
                          _getMonthLabel(_currentMonth),
                          style: TextStyle(
                            fontSize: 15,
                            fontWeight: FontWeight.w600,
                            color: _pickerMode == _PickerMode.month
                                ? colors.primary
                                : colors.textPrimary,
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    // Year button
                    GestureDetector(
                      onTap: () {
                        setState(() {
                          _pickerMode = _PickerMode.year;
                        });
                      },
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 6,
                        ),
                        decoration: BoxDecoration(
                          color: _pickerMode == _PickerMode.year
                              ? colors.primary.withValues(alpha: 0.1)
                              : colors.background,
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(
                            color: _pickerMode == _PickerMode.year
                                ? colors.primary
                                : colors.divider,
                          ),
                        ),
                        child: Text(
                          '${_currentMonth.year}',
                          style: TextStyle(
                            fontSize: 15,
                            fontWeight: FontWeight.w600,
                            color: _pickerMode == _PickerMode.year
                                ? colors.primary
                                : colors.textPrimary,
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
                GestureDetector(
                  onTap: _canGoNextMonth() ? _nextMonth : null,
                  child: Container(
                    padding: const EdgeInsets.all(8),
                    decoration: BoxDecoration(
                      color: colors.background,
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Icon(
                      Icons.chevron_right_rounded,
                      color: _canGoNextMonth()
                          ? colors.textSecondary
                          : colors.divider,
                    ),
                  ),
                ),
              ],
            ),
          ),

          // Content based on picker mode
          if (_pickerMode == _PickerMode.day) ...[
            // Weekday headers
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Row(
                children: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
                    .map(
                      (day) => Expanded(
                        child: Center(
                          child: Text(
                            day,
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w600,
                              color: colors.textTertiary,
                            ),
                          ),
                        ),
                      ),
                    )
                    .toList(),
              ),
            ),

            const SizedBox(height: 8),

            // Calendar grid
            Expanded(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                child: _buildCalendarGrid(colors),
              ),
            ),
          ] else if (_pickerMode == _PickerMode.year) ...[
            // Year picker
            Expanded(child: _buildYearPicker(colors)),
          ] else if (_pickerMode == _PickerMode.month) ...[
            // Month picker
            Expanded(child: _buildMonthPicker(colors)),
          ],

          // Apply button
          Padding(
            padding: const EdgeInsets.all(16),
            child: SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  widget.onApply(
                    DateTimeRange(start: _startDate, end: _endDate),
                  );
                  Navigator.pop(context);
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: colors.primary,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12),
                  ),
                ),
                child: const Text(
                  'Apply Range',
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildDateCard({
    required AppColorScheme colors,
    required String label,
    required DateTime date,
    required bool isSelected,
    required VoidCallback onTap,
  }) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: isSelected
              ? colors.primary.withValues(alpha: 0.1)
              : colors.background,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: isSelected ? colors.primary : colors.divider,
            width: isSelected ? 2 : 1,
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              label,
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w500,
                color: isSelected ? colors.primary : colors.textTertiary,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              _formatDateShort(date),
              style: TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w600,
                color: isSelected ? colors.primary : colors.textPrimary,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildYearPicker(AppColorScheme colors) {
    final currentYear = widget.maxDate.year;
    final minYear = currentYear - 10;
    final years = List.generate(15, (index) => currentYear - index);

    return GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 4,
        mainAxisSpacing: 12,
        crossAxisSpacing: 12,
        childAspectRatio: 1.5,
      ),
      itemCount: years.length,
      itemBuilder: (context, index) {
        final year = years[index];
        final isSelected = year == _currentMonth.year;
        final isDisabled = year < minYear;

        return GestureDetector(
          onTap: isDisabled
              ? null
              : () {
                  setState(() {
                    _currentMonth = DateTime(year, _currentMonth.month);
                    _pickerMode = _PickerMode.day;
                  });
                },
          child: Container(
            decoration: BoxDecoration(
              color: isSelected
                  ? colors.primary
                  : isDisabled
                  ? colors.background.withValues(alpha: 0.5)
                  : colors.background,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(
                color: isSelected
                    ? colors.primary
                    : isDisabled
                    ? colors.divider.withValues(alpha: 0.5)
                    : colors.divider,
              ),
            ),
            child: Center(
              child: Text(
                '$year',
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: isSelected ? FontWeight.w600 : FontWeight.normal,
                  color: isSelected
                      ? Colors.white
                      : isDisabled
                      ? colors.textTertiary
                      : colors.textPrimary,
                ),
              ),
            ),
          ),
        );
      },
    );
  }

  Widget _buildMonthPicker(AppColorScheme colors) {
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];

    return GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 3,
        mainAxisSpacing: 12,
        crossAxisSpacing: 12,
        childAspectRatio: 2,
      ),
      itemCount: 12,
      itemBuilder: (context, index) {
        final month = index + 1;
        final isSelected = month == _currentMonth.month;
        final isDisabled =
            _currentMonth.year == widget.maxDate.year &&
            month > widget.maxDate.month;

        return GestureDetector(
          onTap: isDisabled
              ? null
              : () {
                  setState(() {
                    _currentMonth = DateTime(_currentMonth.year, month);
                    _pickerMode = _PickerMode.day;
                  });
                },
          child: Container(
            decoration: BoxDecoration(
              color: isSelected
                  ? colors.primary
                  : isDisabled
                  ? colors.background.withValues(alpha: 0.5)
                  : colors.background,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(
                color: isSelected
                    ? colors.primary
                    : isDisabled
                    ? colors.divider.withValues(alpha: 0.5)
                    : colors.divider,
              ),
            ),
            child: Center(
              child: Text(
                months[index],
                style: TextStyle(
                  fontSize: 14,
                  fontWeight: isSelected ? FontWeight.w600 : FontWeight.normal,
                  color: isSelected
                      ? Colors.white
                      : isDisabled
                      ? colors.textTertiary
                      : colors.textPrimary,
                ),
              ),
            ),
          ),
        );
      },
    );
  }

  Widget _buildCalendarGrid(AppColorScheme colors) {
    final daysInMonth = DateTime(
      _currentMonth.year,
      _currentMonth.month + 1,
      0,
    ).day;
    final firstWeekday =
        DateTime(_currentMonth.year, _currentMonth.month, 1).weekday % 7;

    final days = <Widget>[];

    // Empty cells for days before the first of the month
    for (int i = 0; i < firstWeekday; i++) {
      days.add(const SizedBox());
    }

    // Days of the month
    for (int day = 1; day <= daysInMonth; day++) {
      final date = DateTime(_currentMonth.year, _currentMonth.month, day);
      final isDisabled = date.isAfter(widget.maxDate);
      final isStart = _isSameDay(date, _startDate);
      final isEnd = _isSameDay(date, _endDate);
      final isInRange = date.isAfter(_startDate) && date.isBefore(_endDate);

      days.add(
        _buildDayCell(
          colors: colors,
          day: day,
          date: date,
          isDisabled: isDisabled,
          isStart: isStart,
          isEnd: isEnd,
          isInRange: isInRange,
        ),
      );
    }

    return GridView.count(
      crossAxisCount: 7,
      mainAxisSpacing: 4,
      crossAxisSpacing: 4,
      children: days,
    );
  }

  Widget _buildDayCell({
    required AppColorScheme colors,
    required int day,
    required DateTime date,
    required bool isDisabled,
    required bool isStart,
    required bool isEnd,
    required bool isInRange,
  }) {
    Color bgColor;
    Color textColor;

    if (isStart || isEnd) {
      bgColor = colors.primary;
      textColor = Colors.white;
    } else if (isInRange) {
      bgColor = colors.primary.withValues(alpha: 0.15);
      textColor = colors.primary;
    } else if (isDisabled) {
      bgColor = Colors.transparent;
      textColor = colors.divider;
    } else {
      bgColor = Colors.transparent;
      textColor = colors.textPrimary;
    }

    return GestureDetector(
      onTap: isDisabled ? null : () => _selectDate(date),
      child: Container(
        decoration: BoxDecoration(
          color: bgColor,
          borderRadius: BorderRadius.circular(8),
        ),
        child: Center(
          child: Text(
            '$day',
            style: TextStyle(
              fontSize: 14,
              fontWeight: (isStart || isEnd)
                  ? FontWeight.w600
                  : FontWeight.normal,
              color: textColor,
            ),
          ),
        ),
      ),
    );
  }

  void _selectDate(DateTime date) {
    setState(() {
      if (_selectingStart) {
        _startDate = date;
        if (_startDate.isAfter(_endDate)) {
          _endDate = date;
        }
        _selectingStart = false;
      } else {
        if (date.isBefore(_startDate)) {
          _startDate = date;
        } else {
          _endDate = date;
        }
        _selectingStart = true;
      }
    });
  }

  void _previousMonth() {
    setState(() {
      _currentMonth = DateTime(_currentMonth.year, _currentMonth.month - 1);
    });
  }

  void _nextMonth() {
    setState(() {
      _currentMonth = DateTime(_currentMonth.year, _currentMonth.month + 1);
    });
  }

  bool _canGoNextMonth() {
    final nextMonth = DateTime(_currentMonth.year, _currentMonth.month + 1);
    return nextMonth.isBefore(widget.maxDate) ||
        (nextMonth.year == widget.maxDate.year &&
            nextMonth.month == widget.maxDate.month);
  }

  bool _isSameDay(DateTime a, DateTime b) {
    return a.year == b.year && a.month == b.month && a.day == b.day;
  }

  String _getMonthLabel(DateTime date) {
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    return months[date.month - 1];
  }

  String _formatDateShort(DateTime date) {
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return '${months[date.month - 1]} ${date.day}, ${date.year}';
  }
}
