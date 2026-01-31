import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';

class SearchPanel extends ConsumerStatefulWidget {
  const SearchPanel({super.key});

  @override
  ConsumerState<SearchPanel> createState() => _SearchPanelState();
}

class _SearchPanelState extends ConsumerState<SearchPanel> {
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
