import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/models/feedback.dart' as models;
import 'package:citisense/theme/app_colors.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';

class FeedbackCard extends ConsumerStatefulWidget {
  final models.Feedback feedback;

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
      likesCount += isLiked ? 1 : -1;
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

  String _getComplaintTypeLabel(models.ComplaintType type) {
    switch (type) {
      case models.ComplaintType.complaint:
        return 'Complaint';
      case models.ComplaintType.suggestion:
        return 'Suggestion';
      case models.ComplaintType.compliment:
        return 'Compliment';
    }
  }

  IconData _getComplaintTypeIcon(models.ComplaintType type) {
    switch (type) {
      case models.ComplaintType.complaint:
        return FontAwesomeIcons.bullhorn;
      case models.ComplaintType.suggestion:
        return Icons.lightbulb_outline;
      case models.ComplaintType.compliment:
        return Icons.thumb_up_outlined;
    }
  }

  Color _getComplaintTypeColor(models.ComplaintType type) {
    switch (type) {
      case models.ComplaintType.complaint:
        return Colors.orange;
      case models.ComplaintType.suggestion:
        return Colors.blue;
      case models.ComplaintType.compliment:
        return Colors.green;
    }
  }

  String _formatLocationName(String? name) {
    if (name == null) return 'Unknown';
    if (name.toLowerCase().startsWith('my location') &&
        name.contains('(') &&
        name.contains(')')) {
      final startIndex = name.indexOf('(') + 1;
      final endIndex = name.indexOf(')');
      if (endIndex > startIndex) {
        return name.substring(startIndex, endIndex);
      }
    }
    return name;
  }

  /// Format time in short format: 1d, 2h, 30m, etc.
  String _formatShortTime(DateTime dateTime) {
    final now = DateTime.now();
    final diff = now.difference(dateTime);

    if (diff.inDays >= 365) {
      final years = (diff.inDays / 365).floor();
      return '${years}y';
    } else if (diff.inDays >= 30) {
      final months = (diff.inDays / 30).floor();
      return '${months}mo';
    } else if (diff.inDays >= 7) {
      final weeks = (diff.inDays / 7).floor();
      return '${weeks}w';
    } else if (diff.inDays >= 1) {
      return '${diff.inDays}d';
    } else if (diff.inHours >= 1) {
      return '${diff.inHours}h';
    } else if (diff.inMinutes >= 1) {
      return '${diff.inMinutes}m';
    } else {
      return 'now';
    }
  }

  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);
    final user = widget.feedback.user;
    final username = user?.username ?? 'Citizen';
    String citiId = user?.citiId ?? '0000';
    if (citiId.toUpperCase().startsWith("CITI")) {
      citiId = citiId.substring(4);
    }
    final shortTime = _formatShortTime(widget.feedback.createdAt);

    return Container(
      color: colors.surface,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header Section
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // User Row: Avatar + Info + Bookmark
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    // Avatar
                    CircleAvatar(
                      radius: 20,
                      backgroundColor: colors.primary.withOpacity(0.1),
                      backgroundImage: user?.avatarUrl != null
                          ? NetworkImage(user!.avatarUrl!)
                          : null,
                      child: user?.avatarUrl == null
                          ? Icon(Icons.person, color: colors.primary, size: 22)
                          : null,
                    ),
                    const SizedBox(width: 12),

                    // User Info
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          // Username + ID + Follow
                          Row(
                            children: [
                              Text(
                                username,
                                style: TextStyle(
                                  fontWeight: FontWeight.w600,
                                  fontSize: 15,
                                  color: colors.textPrimary,
                                ),
                              ),
                              const SizedBox(width: 4),
                              Text(
                                '#$citiId',
                                style: TextStyle(
                                  fontSize: 14,
                                  color: colors.textTertiary,
                                ),
                              ),
                              const SizedBox(width: 8),
                              Text(
                                '•',
                                style: TextStyle(color: colors.textTertiary),
                              ),
                              const SizedBox(width: 8),
                              GestureDetector(
                                onTap: _toggleFollow,
                                child: Text(
                                  isFollowing ? 'Unfollow' : 'Follow',
                                  style: TextStyle(
                                    fontSize: 14,
                                    fontWeight: FontWeight.w600,
                                    color: isFollowing
                                        ? colors.textTertiary
                                        : colors.primary,
                                  ),
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 4),

                          // Metadata Row 1: Time + Type + Category
                          Row(
                            children: [
                              // Time
                              Text(
                                shortTime,
                                style: TextStyle(
                                  fontSize: 12,
                                  color: colors.textTertiary,
                                ),
                              ),
                              const SizedBox(width: 6),
                              Text(
                                '•',
                                style: TextStyle(
                                  fontSize: 12,
                                  color: colors.textTertiary,
                                ),
                              ),
                              const SizedBox(width: 6),

                              // Complaint Type
                              _MetadataTag(
                                icon: _getComplaintTypeIcon(
                                  widget.feedback.complaintType,
                                ),
                                label: _getComplaintTypeLabel(
                                  widget.feedback.complaintType,
                                ),
                                iconColor: _getComplaintTypeColor(
                                  widget.feedback.complaintType,
                                ),
                              ),
                              const SizedBox(width: 6),
                              Text(
                                '•',
                                style: TextStyle(
                                  fontSize: 12,
                                  color: colors.textTertiary,
                                ),
                              ),
                              const SizedBox(width: 6),

                              // Category
                              Flexible(
                                child: _MetadataTag(
                                  icon: Icons.grid_view_rounded,
                                  label:
                                      widget.feedback.serviceCategory?.name ??
                                      'General',
                                  iconColor: colors.primary,
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 4),

                          // Metadata Row 2: Location + Verified
                          Row(
                            children: [
                              // Location
                              Icon(
                                Icons.location_on,
                                size: 12,
                                color: Colors.red,
                              ),
                              const SizedBox(width: 4),
                              Flexible(
                                child: Text(
                                  _formatLocationName(
                                    widget.feedback.location?.name,
                                  ),
                                  style: TextStyle(
                                    fontSize: 12,
                                    color: colors.textTertiary,
                                  ),
                                  overflow: TextOverflow.ellipsis,
                                ),
                              ),

                              // Verified badge
                              if (widget.feedback.isVerified) ...[
                                const SizedBox(width: 6),
                                Text(
                                  '•',
                                  style: TextStyle(
                                    fontSize: 12,
                                    color: colors.textTertiary,
                                  ),
                                ),
                                const SizedBox(width: 6),
                                _MetadataTag(
                                  icon: Icons.verified,
                                  label: 'Verified post',
                                  iconColor: colors.primary,
                                ),
                              ],
                            ],
                          ),
                        ],
                      ),
                    ),

                    // Bookmark Button
                    GestureDetector(
                      onTap: _toggleSave,
                      child: Icon(
                        isSaved ? Icons.bookmark : Icons.bookmark_border,
                        color: colors.primary,
                        size: 24,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),

                // Caption/Content
                Text(
                  widget.feedback.caption,
                  style: TextStyle(
                    fontSize: 15,
                    color: colors.textPrimary,
                    height: 1.4,
                  ),
                ),
              ],
            ),
          ),

          // Status/Verification Footer
          _buildStatusFooter(colors),

          // Engagement Bar
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            child: Row(
              children: [
                // Likes
                GestureDetector(
                  onTap: _toggleLike,
                  child: Row(
                    children: [
                      Icon(
                        isLiked ? Icons.favorite : Icons.favorite_border,
                        color: isLiked ? Colors.red : colors.iconSecondary,
                        size: 22,
                      ),
                      const SizedBox(width: 6),
                      Text(
                        likesCount.toString(),
                        style: TextStyle(
                          fontSize: 14,
                          color: colors.textSecondary,
                        ),
                      ),
                    ],
                  ),
                ),
                const Spacer(),

                // Comments
                GestureDetector(
                  onTap: () {
                    // TODO: Open comments
                  },
                  child: Row(
                    children: [
                      Icon(
                        Icons.chat_bubble_outline,
                        color: colors.iconSecondary,
                        size: 20,
                      ),
                      const SizedBox(width: 6),
                      Text(
                        widget.feedback.discussionsCount.toString(),
                        style: TextStyle(
                          fontSize: 14,
                          color: colors.textSecondary,
                        ),
                      ),
                    ],
                  ),
                ),
                const Spacer(),

                // Shares
                GestureDetector(
                  onTap: () {
                    // TODO: Share
                  },
                  child: Row(
                    children: [
                      Icon(
                        Icons.share_outlined,
                        color: colors.iconSecondary,
                        size: 20,
                      ),
                      const SizedBox(width: 6),
                      Text(
                        widget.feedback.sharesCount.toString(),
                        style: TextStyle(
                          fontSize: 14,
                          color: colors.textSecondary,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          // Divider
          Divider(height: 1, color: colors.divider),
        ],
      ),
    );
  }

  Widget _buildStatusFooter(AppColorScheme colors) {
    // Unverified - Show "Help us verify"
    if (!widget.feedback.isVerified &&
        widget.feedback.status != models.FeedbackStatus.resolved &&
        widget.feedback.status != models.FeedbackStatus.rejected) {
      return Container(
        width: double.infinity,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        decoration: BoxDecoration(
          color: colors.success.withOpacity(0.05),
          border: Border(
            left: BorderSide(color: colors.success.withOpacity(0.3), width: 4),
          ),
        ),
        child: Row(
          children: [
            Expanded(
              child: Text(
                'Help us verify this information',
                style: TextStyle(fontSize: 14, color: colors.textSecondary),
              ),
            ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              decoration: BoxDecoration(
                color: colors.success.withOpacity(0.1),
                borderRadius: BorderRadius.circular(6),
              ),
              child: Text(
                'Confirm',
                style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                  color: colors.success,
                ),
              ),
            ),
          ],
        ),
      );
    }

    // Verified status banners
    if (widget.feedback.isVerified) {
      String text = '';
      Color color = Colors.grey;

      switch (widget.feedback.status) {
        case models.FeedbackStatus.inProgress:
          text = 'This feedback is being processed.';
          color = colors.success;
          break;
        case models.FeedbackStatus.onHold:
          text = 'This feedback is on hold.';
          color = Colors.orange;
          break;
        case models.FeedbackStatus.resolved:
          text = 'This feedback is resolved.';
          color = colors.primary;
          break;
        default:
          return const SizedBox.shrink();
      }

      return Container(
        width: double.infinity,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        decoration: BoxDecoration(
          color: color.withOpacity(0.05),
          border: Border(
            left: BorderSide(color: color.withOpacity(0.3), width: 4),
          ),
        ),
        child: Row(
          children: [
            Expanded(
              child: Text(
                text,
                style: TextStyle(fontSize: 14, color: colors.textSecondary),
              ),
            ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              decoration: BoxDecoration(
                color: color.withOpacity(0.1),
                borderRadius: BorderRadius.circular(6),
              ),
              child: Text(
                'View details',
                style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                  color: color,
                ),
              ),
            ),
          ],
        ),
      );
    }

    return const SizedBox.shrink();
  }
}

/// Metadata tag widget (icon + label)
class _MetadataTag extends ConsumerWidget {
  final IconData icon;
  final String label;
  final Color iconColor;

  const _MetadataTag({
    required this.icon,
    required this.label,
    required this.iconColor,
  });

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final colors = ref.watch(appColorsProvider);

    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 12, color: iconColor),
        const SizedBox(width: 4),
        Text(label, style: TextStyle(fontSize: 12, color: colors.textTertiary)),
      ],
    );
  }
}
