import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';

enum _PickerView { calendar, month, year }

class DateRangePickerModal extends ConsumerStatefulWidget {
  final DateTimeRange? initialRange;
  final DateTime firstDate;
  final DateTime lastDate;

  const DateRangePickerModal({
    super.key,
    this.initialRange,
    required this.firstDate,
    required this.lastDate,
  });

  @override
  ConsumerState<DateRangePickerModal> createState() => _DateRangePickerModalState();
}

class _DateRangePickerModalState extends ConsumerState<DateRangePickerModal> {
  late DateTime _currentMonth;
  DateTime? _startDate;
  DateTime? _endDate;
  bool _selectingStart = true;
  _PickerView _currentView = _PickerView.calendar;
  late int _yearRangeStart;

  @override
  void initState() {
    super.initState();
    _startDate = widget.initialRange?.start;
    _endDate = widget.initialRange?.end;
    _currentMonth = _startDate ?? DateTime.now();
    _selectingStart = _startDate == null;
    _yearRangeStart = (_currentMonth.year ~/ 12) * 12;
  }

  void _onDaySelected(DateTime day) {
    setState(() {
      if (_selectingStart) {
        _startDate = day;
        _endDate = null;
        _selectingStart = false;
      } else {
        if (day.isBefore(_startDate!)) {
          _endDate = _startDate;
          _startDate = day;
        } else {
          _endDate = day;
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

  void _selectMonth(int month) {
    setState(() {
      _currentMonth = DateTime(_currentMonth.year, month);
      _currentView = _PickerView.calendar;
    });
  }

  void _selectYear(int year) {
    setState(() {
      _currentMonth = DateTime(year, _currentMonth.month);
      _currentView = _PickerView.month;
    });
  }

  void _previousYearRange() {
    setState(() {
      _yearRangeStart -= 12;
    });
  }

  void _nextYearRange() {
    setState(() {
      _yearRangeStart += 12;
    });
  }

  bool _isInRange(DateTime day) {
    if (_startDate == null || _endDate == null) return false;
    return day.isAfter(_startDate!.subtract(const Duration(days: 1))) &&
           day.isBefore(_endDate!.add(const Duration(days: 1)));
  }

  bool _isStartOrEnd(DateTime day) {
    if (_startDate != null && _isSameDay(day, _startDate!)) return true;
    if (_endDate != null && _isSameDay(day, _endDate!)) return true;
    return false;
  }

  bool _isSameDay(DateTime a, DateTime b) {
    return a.year == b.year && a.month == b.month && a.day == b.day;
  }

  bool _isToday(DateTime day) {
    final now = DateTime.now();
    return _isSameDay(day, now);
  }

  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);
    final dateFormat = DateFormat('MMM d, yyyy');

    return Dialog(
      backgroundColor: Colors.transparent,
      insetPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
      child: Container(
        width: 380,
        decoration: BoxDecoration(
          color: colors.card,
          borderRadius: BorderRadius.circular(16),
          boxShadow: [
            BoxShadow(
              color: colors.shadow,
              blurRadius: 10,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            // Header
            Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                children: [
                  Text(
                    'Select Date Range',
                    style: AppFonts.heading3(color: colors.textPrimary),
                  ),
                  const SizedBox(height: 12),
                  // Selected range display
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                    decoration: BoxDecoration(
                      color: colors.inputBackground,
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        _dateBox(
                          colors,
                          _startDate != null ? dateFormat.format(_startDate!) : 'Start date',
                          _selectingStart && _startDate == null,
                        ),
                        Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 12),
                          child: Icon(Icons.arrow_forward, size: 18, color: colors.textTertiary),
                        ),
                        _dateBox(
                          colors,
                          _endDate != null ? dateFormat.format(_endDate!) : 'End date',
                          !_selectingStart && _endDate == null,
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),

            Divider(height: 1, color: colors.divider),

            // Navigation header - changes based on view
            _buildNavigationHeader(colors),

            // Content based on current view
            AnimatedSwitcher(
              duration: const Duration(milliseconds: 200),
              child: _currentView == _PickerView.calendar
                  ? _buildCalendarView(colors)
                  : _currentView == _PickerView.month
                      ? _buildMonthPicker(colors)
                      : _buildYearPicker(colors),
            ),

            const SizedBox(height: 16),

            Divider(height: 1, color: colors.divider),

            // Action buttons
            Padding(
              padding: const EdgeInsets.all(20),
              child: Row(
                children: [
                  Expanded(
                    child: TextButton(
                      onPressed: () => Navigator.of(context).pop(),
                      style: TextButton.styleFrom(
                        backgroundColor: colors.primary.withValues(alpha: 0.1),
                        foregroundColor: colors.primary,
                        padding: const EdgeInsets.symmetric(vertical: 14),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                      ),
                      child: Text('Cancel', style: AppFonts.bodyMedium(color: colors.primary)),
                    ),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: TextButton(
                      onPressed: _startDate != null && _endDate != null
                          ? () => Navigator.of(context).pop(DateTimeRange(start: _startDate!, end: _endDate!))
                          : null,
                      style: TextButton.styleFrom(
                        backgroundColor: _startDate != null && _endDate != null
                            ? colors.primary
                            : colors.primary.withValues(alpha: 0.3),
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(vertical: 14),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                      ),
                      child: Text('Apply', style: AppFonts.bodyMedium(color: Colors.white)),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildNavigationHeader(AppColorScheme colors) {
    switch (_currentView) {
      case _PickerView.calendar:
        return Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              IconButton(
                onPressed: _previousMonth,
                icon: Icon(Icons.chevron_left, color: colors.textSecondary),
              ),
              MouseRegion(
                cursor: SystemMouseCursors.click,
                child: GestureDetector(
                  onTap: () => setState(() => _currentView = _PickerView.month),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: colors.inputBackground,
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text(
                          DateFormat('MMMM yyyy').format(_currentMonth),
                          style: AppFonts.bodyLarge(color: colors.textPrimary),
                        ),
                        const SizedBox(width: 4),
                        Icon(Icons.keyboard_arrow_down, size: 20, color: colors.textSecondary),
                      ],
                    ),
                  ),
                ),
              ),
              IconButton(
                onPressed: _currentMonth.isBefore(DateTime(widget.lastDate.year, widget.lastDate.month))
                    ? _nextMonth
                    : null,
                icon: Icon(
                  Icons.chevron_right,
                  color: _currentMonth.isBefore(DateTime(widget.lastDate.year, widget.lastDate.month))
                      ? colors.textSecondary
                      : colors.textTertiary.withValues(alpha: 0.3),
                ),
              ),
            ],
          ),
        );

      case _PickerView.month:
        return Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              IconButton(
                onPressed: () => setState(() {
                  _currentMonth = DateTime(_currentMonth.year - 1, _currentMonth.month);
                }),
                icon: Icon(Icons.chevron_left, color: colors.textSecondary),
              ),
              MouseRegion(
                cursor: SystemMouseCursors.click,
                child: GestureDetector(
                  onTap: () => setState(() {
                    _yearRangeStart = (_currentMonth.year ~/ 12) * 12;
                    _currentView = _PickerView.year;
                  }),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: colors.inputBackground,
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text(
                          '${_currentMonth.year}',
                          style: AppFonts.bodyLarge(color: colors.textPrimary),
                        ),
                        const SizedBox(width: 4),
                        Icon(Icons.keyboard_arrow_down, size: 20, color: colors.textSecondary),
                      ],
                    ),
                  ),
                ),
              ),
              IconButton(
                onPressed: _currentMonth.year < widget.lastDate.year
                    ? () => setState(() {
                        _currentMonth = DateTime(_currentMonth.year + 1, _currentMonth.month);
                      })
                    : null,
                icon: Icon(
                  Icons.chevron_right,
                  color: _currentMonth.year < widget.lastDate.year
                      ? colors.textSecondary
                      : colors.textTertiary.withValues(alpha: 0.3),
                ),
              ),
            ],
          ),
        );

      case _PickerView.year:
        return Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              IconButton(
                onPressed: _previousYearRange,
                icon: Icon(Icons.chevron_left, color: colors.textSecondary),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(
                  color: colors.inputBackground,
                  borderRadius: BorderRadius.circular(8),
                ),
                child: Text(
                  '$_yearRangeStart - ${_yearRangeStart + 11}',
                  style: AppFonts.bodyLarge(color: colors.textPrimary),
                ),
              ),
              IconButton(
                onPressed: _yearRangeStart + 11 < widget.lastDate.year ? _nextYearRange : null,
                icon: Icon(
                  Icons.chevron_right,
                  color: _yearRangeStart + 11 < widget.lastDate.year
                      ? colors.textSecondary
                      : colors.textTertiary.withValues(alpha: 0.3),
                ),
              ),
            ],
          ),
        );
    }
  }

  Widget _buildCalendarView(AppColorScheme colors) {
    return Column(
      key: const ValueKey('calendar'),
      children: [
        // Weekday headers
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
                .map((day) => SizedBox(
                      width: 40,
                      child: Text(
                        day,
                        textAlign: TextAlign.center,
                        style: AppFonts.caption(color: colors.textTertiary),
                      ),
                    ))
                .toList(),
          ),
        ),
        const SizedBox(height: 8),
        // Calendar grid
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: _buildCalendarGrid(colors),
        ),
      ],
    );
  }

  Widget _buildMonthPicker(AppColorScheme colors) {
    final months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    final now = DateTime.now();

    return Padding(
      key: const ValueKey('month'),
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
      child: GridView.builder(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 4,
          childAspectRatio: 1.5,
          crossAxisSpacing: 12,
          mainAxisSpacing: 12,
        ),
        itemCount: 12,
        itemBuilder: (context, index) {
          final month = index + 1;
          final isCurrentMonth = _currentMonth.month == month;
          final date = DateTime(_currentMonth.year, month);
          final isDisabled = date.isAfter(DateTime(widget.lastDate.year, widget.lastDate.month)) ||
                             date.isBefore(DateTime(widget.firstDate.year, widget.firstDate.month));
          final isThisMonth = now.year == _currentMonth.year && now.month == month;

          return MouseRegion(
            cursor: isDisabled ? SystemMouseCursors.basic : SystemMouseCursors.click,
            child: GestureDetector(
              onTap: isDisabled ? null : () => _selectMonth(month),
              child: Container(
                decoration: BoxDecoration(
                  color: isCurrentMonth ? colors.primary : null,
                  borderRadius: BorderRadius.circular(10),
                  border: isThisMonth && !isCurrentMonth
                      ? Border.all(color: colors.primary, width: 1.5)
                      : null,
                ),
                child: Center(
                  child: Text(
                    months[index],
                    style: AppFonts.bodyMedium(
                      color: isDisabled
                          ? colors.textTertiary.withValues(alpha: 0.4)
                          : isCurrentMonth
                              ? Colors.white
                              : colors.textPrimary,
                    ),
                  ),
                ),
              ),
            ),
          );
        },
      ),
    );
  }

  Widget _buildYearPicker(AppColorScheme colors) {
    final now = DateTime.now();

    return Padding(
      key: const ValueKey('year'),
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
      child: GridView.builder(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 4,
          childAspectRatio: 1.5,
          crossAxisSpacing: 12,
          mainAxisSpacing: 12,
        ),
        itemCount: 12,
        itemBuilder: (context, index) {
          final year = _yearRangeStart + index;
          final isCurrentYear = _currentMonth.year == year;
          final isDisabled = year > widget.lastDate.year || year < widget.firstDate.year;
          final isThisYear = now.year == year;

          return MouseRegion(
            cursor: isDisabled ? SystemMouseCursors.basic : SystemMouseCursors.click,
            child: GestureDetector(
              onTap: isDisabled ? null : () => _selectYear(year),
              child: Container(
                decoration: BoxDecoration(
                  color: isCurrentYear ? colors.primary : null,
                  borderRadius: BorderRadius.circular(10),
                  border: isThisYear && !isCurrentYear
                      ? Border.all(color: colors.primary, width: 1.5)
                      : null,
                ),
                child: Center(
                  child: Text(
                    '$year',
                    style: AppFonts.bodyMedium(
                      color: isDisabled
                          ? colors.textTertiary.withValues(alpha: 0.4)
                          : isCurrentYear
                              ? Colors.white
                              : colors.textPrimary,
                    ),
                  ),
                ),
              ),
            ),
          );
        },
      ),
    );
  }

  Widget _dateBox(AppColorScheme colors, String text, bool isActive) {
    final isPlaceholder = text == 'Start date' || text == 'End date';
    return Text(
      text,
      style: AppFonts.bodySmall(
        color: isPlaceholder ? colors.textTertiary : colors.textPrimary,
      ),
    );
  }

  Widget _buildCalendarGrid(AppColorScheme colors) {
    final firstDayOfMonth = DateTime(_currentMonth.year, _currentMonth.month, 1);
    final lastDayOfMonth = DateTime(_currentMonth.year, _currentMonth.month + 1, 0);
    final startingWeekday = firstDayOfMonth.weekday % 7; // 0 = Sunday

    final days = <Widget>[];
    
    // Empty cells before first day
    for (int i = 0; i < startingWeekday; i++) {
      days.add(const SizedBox(width: 40, height: 40));
    }

    // Days of month
    for (int day = 1; day <= lastDayOfMonth.day; day++) {
      final date = DateTime(_currentMonth.year, _currentMonth.month, day);
      final isDisabled = date.isAfter(widget.lastDate) || date.isBefore(widget.firstDate);
      final isSelected = _isStartOrEnd(date);
      final isInRange = _isInRange(date);
      final isToday = _isToday(date);

      days.add(
        MouseRegion(
          cursor: isDisabled ? SystemMouseCursors.basic : SystemMouseCursors.click,
          child: GestureDetector(
            onTap: isDisabled ? null : () => _onDaySelected(date),
            child: Container(
              width: 40,
              height: 40,
              decoration: BoxDecoration(
                color: isSelected
                    ? colors.primary
                    : isInRange
                        ? colors.primary.withValues(alpha: 0.15)
                        : null,
                borderRadius: BorderRadius.circular(20),
                border: isToday && !isSelected
                    ? Border.all(color: colors.primary, width: 1.5)
                    : null,
              ),
              child: Center(
                child: Text(
                  '$day',
                  style: AppFonts.bodySmall(
                    color: isDisabled
                        ? colors.textTertiary.withValues(alpha: 0.4)
                        : isSelected
                            ? Colors.white
                            : colors.textPrimary,
                  ),
                ),
              ),
            ),
          ),
        ),
      );
    }

    return Wrap(
      spacing: 4,
      runSpacing: 4,
      children: days,
    );
  }
}

/// Shows the custom date range picker modal and returns the selected range
Future<DateTimeRange?> showCustomDateRangePicker({
  required BuildContext context,
  DateTimeRange? initialRange,
  required DateTime firstDate,
  required DateTime lastDate,
}) {
  return showDialog<DateTimeRange>(
    context: context,
    builder: (context) => DateRangePickerModal(
      initialRange: initialRange,
      firstDate: firstDate,
      lastDate: lastDate,
    ),
  );
}
