import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';
import 'package:citisense/providers/feedback_providers.dart';
import 'package:citisense/models/feedback.dart' as model;
import 'package:citisense/screens/web/widgets/create_feedback_modal.dart';
import 'package:citisense/screens/web/widgets/home/top_navigation_bar.dart';

class MainFeed extends ConsumerWidget {
  final FeedTab currentTab;
  
  const MainFeed({super.key, required this.currentTab});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);

    return ScrollConfiguration(
      behavior: ScrollConfiguration.of(context).copyWith(scrollbars: false),
      child: ListView(
        padding: const EdgeInsets.all(0),
        children: [
          // ShareExperienceCard is always visible regardless of tab
          const ShareExperienceCard(),
          
          // Content based on selected tab
          _buildTabContent(currentTab, ref, colors),
        ],
      ),
    );
  }

  Widget _buildTabContent(FeedTab tab, WidgetRef ref, AppColorScheme colors) {
    switch (tab) {
      case FeedTab.forYou:
        return _buildForYouContent(ref);
      case FeedTab.following:
        return _buildFollowingEmptyState(colors);
      case FeedTab.nearby:
        return _buildNearbyEmptyState(colors);
    }
  }

  Widget _buildForYouContent(WidgetRef ref) {
    final feedbacksState = ref.watch(feedbacksFeedProvider);

    return feedbacksState.when(
      data: (feedbacks) => Column(
        children: feedbacks.map((feedback) => FeedbackCard(feedback: feedback)).toList(),
      ),
      loading: () => const Padding(
        padding: EdgeInsets.all(40),
        child: Center(child: CircularProgressIndicator()),
      ),
      error: (err, stack) => Padding(
        padding: const EdgeInsets.all(20),
        child: Center(child: Text('Error: $err')),
      ),
    );
  }

  Widget _buildFollowingEmptyState(AppColorScheme colors) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 80),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(
            Icons.people_outline,
            size: 64,
            color: colors.textTertiary,
          ),
          const SizedBox(height: 24),
          Text(
            'Follow someone and see their feedbacks here.',
            style: AppFonts.bodyMedium(color: colors.textSecondary),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }

  Widget _buildNearbyEmptyState(AppColorScheme colors) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 80),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(
            Icons.location_on_outlined,
            size: 64,
            color: colors.textTertiary,
          ),
          const SizedBox(height: 24),
          Text(
            'Share your location and see feedbacks of citizens nearby.',
            style: AppFonts.bodyMedium(color: colors.textSecondary),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 12),
          Text(
            'Your location will not be shared to others for your safety.',
            style: AppFonts.caption(color: colors.textTertiary),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}

class ShareExperienceCard extends ConsumerWidget {
  const ShareExperienceCard({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);
    
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Container(
        decoration: BoxDecoration(
          color: colors.card,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: colors.shadow,
              blurRadius: 8,
              offset: const Offset(0, 2),
            )
          ],
        ),
        padding: const EdgeInsets.all(16),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            CircleAvatar(
              backgroundColor: colors.accent,
              child: const Icon(Icons.person, color: Colors.white),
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
                      color: colors.inputBackground,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Text("Share your experience with us", style: AppFonts.bodySmall(color: colors.textSecondary)),
                  ),
                ),
              ),
            ),
            const SizedBox(width: 16),
            _actionIcon(
              Icons.image, 
              "Photo", 
              colors.success, 
              context, 
              autoPickPhoto: true
            ),
            const SizedBox(width: 12),
            _actionIcon(
              Icons.location_on, 
              "Location", 
              colors.error, 
              context, 
              initialView: FeedbackModalView.location
            ),
            const SizedBox(width: 12),
            _actionIcon(
              FontAwesomeIcons.bullhorn, 
              "Complaint Type", 
              colors.amber, 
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


class FeedbackCard extends ConsumerStatefulWidget {
  final model.Feedback feedback;

  const FeedbackCard({super.key, required this.feedback});

  @override
  ConsumerState<FeedbackCard> createState() => _FeedbackCardState();
}

class _FeedbackCardState extends ConsumerState<FeedbackCard> {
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

  Widget _tag(IconData icon, String text, Color color, Color textColor) {
    return Row(
      children: [
        Icon(icon, size: 12, color: color),
        const SizedBox(width: 4),
        Text(text, style: AppFonts.caption(color: textColor)),
      ],
    );
  }

  String _formatLocationName(String? name) {
    if (name == null) return 'Unknown';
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
    final colors = ref.watch(appColorsProvider);
    
    final user = widget.feedback.user;
    final username = user?.username ?? 'Citizen';
    String citiId = user?.citiId ?? '';
    if (citiId.toUpperCase().startsWith("CITI")) {
      citiId = "#${citiId.substring(4)}";
    }

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
      child: Container(
        decoration: BoxDecoration(
          color: colors.card,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: colors.shadow,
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
                      CircleAvatar(
                        backgroundColor: colors.accent,
                        child: const Icon(Icons.person, color: Colors.white),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            // Username + CitiID + Follow + Bookmark
                            Row(
                              children: [
                                Text(username, style: AppFonts.bodyMedium(color: colors.textPrimary)),
                                const SizedBox(width: 6),
                                Text(citiId, style: AppFonts.bodyMedium(color: colors.textTertiary)),
                                const SizedBox(width: 8),
                                Text("•", style: AppFonts.caption(color: colors.textTertiary)),
                                const SizedBox(width: 8),
                                GestureDetector(
                                  onTap: _toggleFollow,
                                  child: Text(
                                    isFollowing ? "Unfollow" : "Follow",
                                    style: AppFonts.bodyMedium(
                                      color: isFollowing ? colors.textTertiary : colors.primary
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
                                        color: colors.primary, 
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
                                  Text(_formatTime(widget.feedback.createdAt), style: AppFonts.caption(color: colors.textHint)),
                                  const SizedBox(width: 8),
                                  Text("•", style: AppFonts.caption(color: colors.textHint)),
                                  const SizedBox(width: 8),
                                  _tag(FontAwesomeIcons.bullhorn, _getComplaintType(widget.feedback.complaintType), colors.amber, colors.textHint),
                                  const SizedBox(width: 8),
                                  Text("•", style: AppFonts.caption(color: colors.textHint)),
                                  const SizedBox(width: 8),
                                  _tag(Icons.grid_view_rounded, widget.feedback.serviceCategory?.name ?? 'General', colors.primary, colors.textHint),
                                  const SizedBox(width: 8),
                                  Text("•", style: AppFonts.caption(color: colors.textHint)),
                                  const SizedBox(width: 8),
                                  _tag(Icons.location_on, _formatLocationName(widget.feedback.location?.name), colors.error, colors.textHint),
                                  if (widget.feedback.isVerified) ...[
                                    const SizedBox(width: 8),
                                    Text("•", style: AppFonts.caption(color: colors.textHint)),
                                    const SizedBox(width: 8),
                                    _tag(Icons.verified, "Verified", colors.primary, colors.textHint),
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
                  Text(widget.feedback.caption, style: AppFonts.bodyMedium(color: colors.textSecondary)),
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
                           color: isLiked ? colors.error : colors.iconSecondary, 
                           size: 22
                         ),
                       ),
                     ),
                   ),
                   const SizedBox(width: 8),
                   Text(likesCount.toString(), style: AppFonts.bodyMedium(color: colors.textPrimary)),
                   const Spacer(),
                   
                   Tooltip(
                     message: "Discussions",
                     child: MouseRegion(
                       cursor: SystemMouseCursors.click,
                       child: Icon(Icons.chat_bubble_outline, color: colors.iconSecondary, size: 20),
                     ),
                   ),
                   const SizedBox(width: 8),
                   Text(widget.feedback.discussionsCount.toString(), style: AppFonts.bodyMedium(color: colors.textPrimary)),
                   const Spacer(),

                   Tooltip(
                     message: "Share",
                     child: MouseRegion(
                       cursor: SystemMouseCursors.click,
                       child: Icon(Icons.share, color: colors.iconSecondary, size: 20),
                     ),
                   ),
                   const SizedBox(width: 8),
                   Text(widget.feedback.sharesCount.toString(), style: AppFonts.bodyMedium(color: colors.textPrimary)),
                 ],
               ),
             )
          ],
        ),
      ),
    );
  }

  Widget _buildStatusFooter() {
    final colors = ref.watch(appColorsProvider);
    
    // 1. Help Us Verify (Unverified AND Not Resolved AND Not Rejected)
    if (!widget.feedback.isVerified && 
        widget.feedback.status != model.FeedbackStatus.resolved && 
        widget.feedback.status != model.FeedbackStatus.rejected) {
       return Container(
        width: double.infinity,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        decoration: BoxDecoration(
          color: colors.success.withValues(alpha: 0.04),
          border: Border(
            left: BorderSide(color: colors.success.withValues(alpha: 0.2), width: 4),
          ),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text("Help us verify this information", style: AppFonts.bodyMedium(color: colors.textPrimary)),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              decoration: BoxDecoration(
                color: colors.success.withValues(alpha: 0.08),
                borderRadius: BorderRadius.circular(6),
              ),
              child: Text(
                "Confirm",
                style: AppFonts.bodySmall(color: colors.success),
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
          color = colors.success;
          break;
        case model.FeedbackStatus.onHold:
          text = "This feedback is on hold.";
          color = colors.warning;
          break;
        case model.FeedbackStatus.resolved:
          text = "This feedback is resolved.";
          color = colors.primary; 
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
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Expanded(child: Text(text, style: AppFonts.bodyMedium(color: colors.textPrimary))),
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
