import 'package:flutter/material.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:citisense/theme/app_fonts.dart';

class CreateFeedbackModal extends StatelessWidget {
  const CreateFeedbackModal({super.key});

  @override
  Widget build(BuildContext context) {
    return Dialog(
      backgroundColor: Colors.transparent,
      insetPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
      child: Container(
        width: 600, // Fixed width for desktop-like feel
        height: 500,
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withValues(alpha: 0.1),
              blurRadius: 10,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        child: Column(
          children: [
            // Header
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  FaIcon(FontAwesomeIcons.trashCan, color: Colors.red, size: 18),
                  Text("Create feedback", style: AppFonts.heading3()),
                  GestureDetector(
                    onTap: () => Navigator.of(context).pop(),
                    child: FaIcon(FontAwesomeIcons.xmark, color: Colors.grey, size: 20),
                  ),
                ],
              ),
            ),
            const Divider(height: 1, color: Color(0xFFEEEEEE)),
            
            // Body - Text Area
            Expanded(
              child: Padding(
                padding: const EdgeInsets.all(20),
                child: TextField(
                  maxLines: null,
                  expands: true,
                  textAlignVertical: TextAlignVertical.top,
                  decoration: InputDecoration(
                    hintText: "Share your experience with us",
                    hintStyle: AppFonts.bodyMedium(color: Colors.grey[400]!),
                    border: InputBorder.none,
                    contentPadding: EdgeInsets.zero,
                  ),
                  style: AppFonts.bodyMedium(),
                ),
              ),
            ),

            // Footer Section
            Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                children: [
                  // Add + Icons Row (Inside a border like the design)
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                    decoration: BoxDecoration(
                      border: Border.all(color: Colors.grey[200]!),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Row(
                      children: [
                        Text("+ Add", style: AppFonts.heading3(color: Colors.black87)),
                        const Spacer(),
                        _actionIcon(Icons.image, Colors.green),
                        const SizedBox(width: 16),
                        _actionIcon(Icons.location_on, Colors.red),
                        const SizedBox(width: 16),
                        _actionIcon(FontAwesomeIcons.bullhorn, Colors.amber),
                        const SizedBox(width: 16),
                        _actionIcon(Icons.grid_view_rounded, Colors.blue),
                      ],
                    ),
                  ),
                  
                  const SizedBox(height: 20),

                  // Action Buttons
                  Row(
                    children: [
                      // Drafts Button
                      Expanded(
                        child: TextButton.icon(
                          onPressed: () {},
                          icon: const Icon(Icons.edit, size: 16, color: Colors.blueAccent),
                          label: const Text("Drafts"),
                          style: TextButton.styleFrom(
                            backgroundColor: const Color(0xFFF0F5FF),
                            foregroundColor: Colors.blueAccent,
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(10),
                            ),
                            textStyle: AppFonts.bodyMedium(color: Colors.blueAccent), // Ensuring typography
                          ),
                        ),
                      ),
                      const SizedBox(width: 16),
                      // Post Button
                      Expanded(
                        child: TextButton.icon(
                          onPressed: () {},
                          icon: const Icon(Icons.upload, size: 16, color: Colors.white),
                          label: const Text("Post"),
                          style: TextButton.styleFrom(
                            backgroundColor: const Color(0xFF4466FF), // Bright blue
                            foregroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(10),
                            ),
                            textStyle: AppFonts.bodyMedium(color: Colors.white),
                          ),
                        ),
                      ),
                    ],
                  )
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _actionIcon(IconData icon, Color color) {
    return Icon(icon, color: color, size: 20);
  }
}
