import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';
import 'package:citisense/providers/theme_provider.dart';
import 'package:citisense/providers/app_providers.dart';

class ProfilePanel extends ConsumerWidget {
  const ProfilePanel({super.key});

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
              _menuItemTappable(
                icon: Icons.logout,
                text: "Logout",
                iconColor: colors.iconSecondary,
                textColor: colors.textPrimary,
                onTap: () => _showLogoutConfirmation(context, colors, ref),
              ),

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

  Widget _menuItemTappable({
    required IconData icon,
    required String text,
    required Color iconColor,
    required Color textColor,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
        child: Row(
          children: [
            Icon(icon, color: iconColor, size: 20),
            const SizedBox(width: 12),
            Text(text, style: AppFonts.bodyMedium(color: textColor)),
          ],
        ),
      ),
    );
  }

  void _showLogoutConfirmation(BuildContext context, AppColorScheme colors, WidgetRef ref) {
    showDialog(
      context: context,
      builder: (BuildContext dialogContext) {
        return Dialog(
          backgroundColor: Colors.transparent,
          insetPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
          child: Container(
            width: 400,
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
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    'Logout',
                    style: AppFonts.heading3(color: colors.textPrimary),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    'Leaving so soon? Touching some grass? 🌿',
                    style: AppFonts.bodyMedium(color: colors.textSecondary),
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 24),
                  Row(
                    children: [
                      Expanded(
                        child: TextButton(
                          onPressed: () => Navigator.of(dialogContext).pop(),
                          style: TextButton.styleFrom(
                            backgroundColor: colors.error.withValues(alpha: 0.1),
                            foregroundColor: colors.error,
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(10),
                            ),
                          ),
                          child: Text(
                            'Cancel',
                            style: AppFonts.bodyMedium(color: colors.error),
                          ),
                        ),
                      ),
                      const SizedBox(width: 16),
                      Expanded(
                        child: TextButton(
                          onPressed: () async {
                            // Close the dialog first
                            Navigator.of(dialogContext).pop();
                            // Close the profile panel
                            Navigator.of(dialogContext).pop();
                            // Sign out from Supabase - this will trigger auth state change
                            // and router will automatically redirect to /auth
                            await ref.read(signOutControllerProvider).signOut();
                          },
                          style: TextButton.styleFrom(
                            backgroundColor: colors.error,
                            foregroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(10),
                            ),
                          ),
                          child: Text(
                            'Yes',
                            style: AppFonts.bodyMedium(color: Colors.white),
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}
