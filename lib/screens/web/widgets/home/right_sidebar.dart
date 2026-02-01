import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';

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
