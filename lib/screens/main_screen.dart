import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';

import 'package:citisense/providers/feedback_providers.dart';
import 'package:citisense/models/feedback.dart' as model;
import 'package:citisense/widgets/create_feedback_modal.dart';

void main() {
  runApp(const ProviderScope(child: MyApp()));
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CitiSense',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
        scaffoldBackgroundColor: const Color(0xFFF0F2F5),
        useMaterial3: true,
      ),
      home: const MainScreen(),
    );
  }
}

class MainScreen extends StatelessWidget {
  const MainScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFFAFAFA),
      body: Column(
        children: [
          // ==========================================
          //        FIXED TOP NAVIGATION BAR
          // ==========================================
          const TopNavigationBar(),
          
          const Divider(height: 1, color: Color(0xFFEEEEEE)),

          // ==========================================
          //            MAIN BODY CONTENT
          // ==========================================
          Expanded(
            child: Row(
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
            ),
          ),
        ],
      ),
    );
  }
}

// ==========================================
//          TOP NAVIGATION BAR
// ==========================================

class TopNavigationBar extends StatelessWidget {
  const TopNavigationBar({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 70, // Fixed height for navbar
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.symmetric(horizontal: 20),
      child: Row(
        children: [
          // LEFT PART: Logo + Search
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
                  child: const FaIcon(FontAwesomeIcons.comment, color: Colors.white, size: 18),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: SizedBox(
                    height: 48,
                    child: TextField(
                      decoration: InputDecoration(
                        contentPadding: const EdgeInsets.symmetric(vertical: 0, horizontal: 16),
                        hintText: 'shytarsier',
                        hintStyle: TextStyle(color: Colors.grey[600], fontSize: 14),
                        prefixIcon: SizedBox(
                          width: 36,
                          child: Center(
                            child: const FaIcon(FontAwesomeIcons.magnifyingGlass, size: 16, color: Colors.grey),
                          ),
                        ),
                        fillColor: const Color(0xFFEFF3F8),
                        filled: true,
                        border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(14),
                          borderSide: BorderSide.none,
                        ),
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 20), // Spacing buffer
              ],
            ),
          ),

          // MIDDLE PART: Center Tabs (Following, For you, Nearby)
          Expanded(
            flex: 45,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                _topTab("Following", false),
                const SizedBox(width: 20),
                _topTab("For you", true),
                const SizedBox(width: 20),
                _topTab("Nearby", false),
              ],
            ),
          ),

          // RIGHT PART: Icons (Home, Grid, Notif, Profile)
          Expanded(
            flex: 30,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                const FaIcon(FontAwesomeIcons.house, color: Colors.blue, size: 18),
                const SizedBox(width: 24),
                const FaIcon(FontAwesomeIcons.grip, color: Colors.grey, size: 18),
                const SizedBox(width: 24),
                const FaIcon(FontAwesomeIcons.bell, color: Colors.grey, size: 18),
                const SizedBox(width: 24),
                const CircleAvatar(
                  radius: 16,
                  backgroundColor: Colors.blueAccent,
                  child: Icon(Icons.person, size: 20, color: Colors.white),
                )
              ],
            ),
          ),
        ],
      ),
    );
  }

  static Widget _topTab(String text, bool isActive) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      decoration: isActive ? BoxDecoration(
        color: const Color(0xFFEAF6FF),
        borderRadius: BorderRadius.circular(20)
      ) : null,
      child: Text(
        text,
        style: isActive ? AppFonts.bodyMedium(color: Colors.blue) : AppFonts.bodyMedium(color: Colors.grey),
      ),
    );
  }
}

// ==========================================
//           LEFT SIDEBAR (Menu Only)
// ==========================================

class LeftSidebar extends StatefulWidget {
  const LeftSidebar({super.key});

  @override
  State<LeftSidebar> createState() => _LeftSidebarState();
}

class _LeftSidebarState extends State<LeftSidebar> {
  bool _complaintsOpen = false;

  @override
  Widget build(BuildContext context) {
    // Removed Logo & Search from here as they are now in TopNavBar
    return SingleChildScrollView(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // User Profile Mini
          Row(
            children: [
              const CircleAvatar(
                radius: 20,
                backgroundColor: Colors.blueAccent,
                child: Icon(Icons.person, color: Colors.white),
              ),
              const SizedBox(width: 12),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text("shytarsier #0816", style: AppFonts.bodyMedium()),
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
              child: _navItem(Icons.add_box, "Create feedback", color: Colors.blue),
            ),
          ),
          MouseRegion(cursor: SystemMouseCursors.click, child: _navItem(Icons.explore, "Explore", color: Colors.blue)),
          MouseRegion(cursor: SystemMouseCursors.click, child: _navItem(Icons.person, "Following", color: Colors.blue)),
          MouseRegion(cursor: SystemMouseCursors.click, child: _navItem(Icons.bookmark, "Saved", color: Colors.blue)),
          MouseRegion(cursor: SystemMouseCursors.click, child: _navItem(Icons.report, "Reports", color: Colors.blue)),


          const SizedBox(height: 30),

          // My Feedbacks Section
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text("My Feedbacks", style: AppFonts.heading3()),
              IconButton(
                onPressed: () {},
                icon: const Icon(Icons.refresh, size: 18, color: Colors.grey),
                padding: EdgeInsets.zero,
                constraints: const BoxConstraints(),
              ),
            ],
          ),
          const SizedBox(height: 15),

          // Collapsible Menu
          GestureDetector(
            onTap: () => setState(() => _complaintsOpen = !_complaintsOpen),
            child: _navItem(Icons.warning, "Complaints", color: Colors.blue, isExpanded: true, isOpen: _complaintsOpen),
          ),
          if (_complaintsOpen)
            Padding(
              padding: const EdgeInsets.only(left: 40, bottom: 10),
              child: Column(
                children: [
                  _subNavItem(Icons.check_circle, "Resolved", Colors.blue),
                  _subNavItem(Icons.construction, "In Progress", Colors.blue, isActive: true),
                  _subNavItem(Icons.pause, "On hold", Colors.blue),
                ],
              ),
            ),

          _navItem(Icons.lightbulb, "Suggestions", color: Colors.blue),
          _navItem(Icons.thumb_up, "Compliments", color: Colors.blue),
        ],
      ),
    );
  }

  Widget _navItem(IconData icon, String text, {Color color = Colors.black54, bool isExpanded = false, bool isOpen = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 12),
      child: Row(
        children: [
          Icon(icon, color: color, size: 24),
          const SizedBox(width: 16),
          Expanded(
            child: Text(text, style: AppFonts.bodyMedium()),
          ),
          if (isExpanded) FaIcon(isOpen ? FontAwesomeIcons.chevronUp : FontAwesomeIcons.chevronDown, color: Colors.grey, size: 14),
        ],
      ),
    );
  }

  Widget _subNavItem(IconData icon, String text, Color iconColor, {bool isActive = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(
        children: [
          Icon(icon, color: iconColor, size: 20),
          const SizedBox(width: 12),
          Text(text, style: isActive ? AppFonts.bodyMedium() : AppFonts.bodySmall()),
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

class ShareExperienceCard extends StatelessWidget {
  const ShareExperienceCard({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: Colors.grey.withValues(alpha: 0.08),
              blurRadius: 8,
              offset: const Offset(0, 2),
            )
          ],
        ),
        padding: const EdgeInsets.all(16),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            const CircleAvatar(
              backgroundColor: Colors.blueAccent,
              child: Icon(Icons.person, color: Colors.white),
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
                      color: const Color(0xFFF5F7F9),
                      borderRadius: BorderRadius.circular(24),
                    ),
                    child: Text("Share your experience with us", style: AppFonts.bodySmall()),
                  ),
                ),
              ),
            ),
            const SizedBox(width: 16),
            _actionIcon(
              Icons.image, 
              "Photo", 
              Colors.green, 
              context, 
              autoPickPhoto: true
            ),
            const SizedBox(width: 12),
            _actionIcon(
              Icons.location_on, 
              "Location", 
              Colors.red, 
              context, 
              initialView: FeedbackModalView.location
            ),
            const SizedBox(width: 12),
            _actionIcon(
              FontAwesomeIcons.bullhorn, 
              "Complaint Type", 
              Colors.amber, 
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


class FeedbackCard extends StatefulWidget {
  final model.Feedback feedback;

  const FeedbackCard({super.key, required this.feedback});

  @override
  State<FeedbackCard> createState() => _FeedbackCardState();
}

class _FeedbackCardState extends State<FeedbackCard> {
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

  Widget _tag(IconData icon, String text, Color color) {
    return Row(
      children: [
        Icon(icon, size: 12, color: color),
        const SizedBox(width: 4),
        Text(text, style: AppFonts.caption()),
      ],
    );
  }

  String _formatLocationName(String? name) {
    if (name == null) return 'Unknown';
    // If name matches "My location (Place)", extract "Place"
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
    final user = widget.feedback.user;
    final username = user?.username ?? 'Citizen';
    // Format CitiID to be #0001
    String citiId = user?.citiId ?? '';
    if (citiId.toUpperCase().startsWith("CITI")) {
      citiId = "#${citiId.substring(4)}";
    }

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: Colors.grey.withValues(alpha: 0.08),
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
                      const CircleAvatar(
                        backgroundColor: Colors.blueAccent,
                        child: Icon(Icons.person, color: Colors.white),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            // Username + CitiID + Follow + Bookmark
                            Row(
                              children: [
                                Text(username, style: AppFonts.bodyMedium()),
                                const SizedBox(width: 6),
                                Text(citiId, style: AppFonts.bodyMedium(color: Colors.grey)),
                                const SizedBox(width: 8),
                                Text("•", style: AppFonts.caption(color: Colors.grey)),
                                const SizedBox(width: 8),
                                GestureDetector(
                                  onTap: _toggleFollow,
                                  child: Text(
                                    isFollowing ? "Unfollow" : "Follow",
                                    style: AppFonts.bodyMedium(
                                      color: isFollowing ? Colors.grey : Colors.blue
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
                                        color: Colors.blue, 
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
                                  Text(_formatTime(widget.feedback.createdAt), style: AppFonts.caption()),
                                  const SizedBox(width: 8),
                                  Text("•", style: AppFonts.caption()),
                                  const SizedBox(width: 8),
                                  // 1. Complaint Type (Red)
                                  _tag(
                                    FontAwesomeIcons.bullhorn, 
                                    _getComplaintType(widget.feedback.complaintType), 
                                    Colors.amber
                                  ),
                                  const SizedBox(width: 8),
                                  Text("•", style: AppFonts.caption()),
                                  const SizedBox(width: 8),
                                  // 2. Service Category (Blue)
                                  _tag(
                                    Icons.grid_view_rounded, 
                                    widget.feedback.serviceCategory?.name ?? 'General', 
                                    Colors.blue
                                  ),
                                  const SizedBox(width: 8),
                                  Text("•", style: AppFonts.caption()),
                                  const SizedBox(width: 8),
                                  // 3. Location (Orange) -> Changed to Red to match other location icons
                                  _tag(
                                    Icons.location_on, 
                                    _formatLocationName(widget.feedback.location?.name), 
                                    Colors.red
                                  ),
                                  // 4. Verified (Blue)
                                  if (widget.feedback.isVerified) ...[
                                    const SizedBox(width: 8),
                                    Text("•", style: AppFonts.caption()),
                                    const SizedBox(width: 8),
                                    _tag(
                                      Icons.verified, 
                                      "Verified", 
                                      Colors.blue
                                    ),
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
                  Text(widget.feedback.caption, style: AppFonts.bodyMedium()),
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
                            color: isLiked ? Colors.red : Colors.grey, 
                            size: 22
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(likesCount.toString(), style: AppFonts.bodyMedium()),
                    const Spacer(),
                    
                    Tooltip(
                      message: "Comment",
                      child: MouseRegion(
                        cursor: SystemMouseCursors.click,
                        child: const Icon(Icons.chat_bubble_outline, color: Colors.grey, size: 20),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(widget.feedback.discussionsCount.toString(), style: AppFonts.bodyMedium()),
                    const Spacer(),

                    Tooltip(
                      message: "Share",
                      child: MouseRegion(
                        cursor: SystemMouseCursors.click,
                        child: const Icon(Icons.share, color: Colors.grey, size: 20),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(widget.feedback.sharesCount.toString(), style: AppFonts.bodyMedium()),
                  ],
                ),
             )
          ],
        ),
      ),
    );
  }

  Widget _buildStatusFooter() {
    // 1. Help Us Verify (Unverified AND Not Resolved AND Not Rejected)
    if (!widget.feedback.isVerified && 
        widget.feedback.status != model.FeedbackStatus.resolved && 
        widget.feedback.status != model.FeedbackStatus.rejected) {
       return Container(
        width: double.infinity,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        decoration: BoxDecoration(
          color: const Color(0xFF00BB3E).withValues(alpha: 0.04),
          border: Border(
            left: BorderSide(color: const Color(0xFF00BB3E).withValues(alpha: 0.2), width: 4),
          ),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text("Help us verify this information", style: AppFonts.bodyMedium()),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              decoration: BoxDecoration(
                color: const Color(0xFF00BB3E).withValues(alpha: 0.08),
                borderRadius: BorderRadius.circular(6),
              ),
              child: Text(
                "Confirm",
                style: AppFonts.bodySmall(color: const Color(0xFF00BB3E)),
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
          color = Colors.green;
          break;
        case model.FeedbackStatus.onHold:
          text = "This feedback is on hold.";
          color = Colors.orange;
          break;
        case model.FeedbackStatus.resolved:
          text = "This feedback is resolved.";
          color = Colors.blue; 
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
          mainAxisAlignment: MainAxisAlignment.spaceBetween, // Ensure button is right-aligned
          children: [
            Expanded(child: Text(text, style: AppFonts.bodyMedium())),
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

class RightSidebar extends StatelessWidget {
  const RightSidebar({super.key});

  @override
  Widget build(BuildContext context) {
    // Removed Top Icons (Home/Grid/Notif) as they are now in TopNavBar
    return SingleChildScrollView(
      padding: const EdgeInsets.all(20),
      child: Column(
        children: [
          // "What's happening" Card
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              boxShadow: [
                BoxShadow(
                  color: Colors.grey.withValues(alpha: 0.05),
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
                    Text("What's happening", style: AppFonts.heading3()),
                    IconButton(
                      onPressed: () {},
                      icon: const Icon(Icons.refresh, size: 18, color: Colors.grey),
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                _trendingItem("fire", "bastos na employee sa city hall"),
                _trendingItem("2", "sirang daan anonas"),
                _trendingItem("3", "basura san vicente"),
                _trendingItem("4", "traffic sa 168"),
                const SizedBox(height: 16),
                Row(
                  children: [
                    const SizedBox(
                      width: 16, 
                      height: 16, 
                      child: CircularProgressIndicator(strokeWidth: 2, color: Colors.blueAccent)
                    ),
                    const SizedBox(width: 10),
                    Text("Almost done, looking for buzz...", style: AppFonts.caption()),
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
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
               boxShadow: [
                BoxShadow(
                  color: Colors.grey.withValues(alpha: 0.05),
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
                    Text("Recent from Following", style: AppFonts.heading3()),
                    IconButton(
                      onPressed: () {},
                      icon: const Icon(Icons.refresh, color: Colors.grey, size: 18),
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                _followingItem("pinkpanther", Colors.pink, "2 new posts"),
                _followingItem("bravetamaraw", Colors.brown, "1 new post"),
                _followingItem("timidshark", Colors.purple, "4 new posts"),
              ],
            ),
          ),
        ],
      ),
    );
  }

  static Widget _trendingItem(String iconOrNum, String text) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(
        children: [
          SizedBox(
            width: 24,
            child: iconOrNum == "fire" 
              ? const Icon(Icons.local_fire_department, color: Colors.red, size: 20)
              : Text(iconOrNum, style: AppFonts.heading1(color: Colors.blue)),
          ),
          const SizedBox(width: 12),
          Expanded(child: Text(text, style: AppFonts.bodyMedium())),
          Icon(Icons.north_east, size: 14, color: Colors.grey[400]),
        ],
      ),
    );
  }

  static Widget _followingItem(String name, Color color, String status) {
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
                Text("$name #0816", style: AppFonts.bodySmall()),
              ],
            )
          ),
          Container(
            width: 6, 
            height: 6, 
            decoration: const BoxDecoration(color: Colors.green, shape: BoxShape.circle)
          ),
          const SizedBox(width: 6),
          Text(status, style: AppFonts.caption()),
        ],
      ),
    );
  }
}



