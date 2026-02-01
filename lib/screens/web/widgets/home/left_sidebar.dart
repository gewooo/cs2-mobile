import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';
import 'package:citisense/screens/web/widgets/create_feedback_modal.dart';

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
