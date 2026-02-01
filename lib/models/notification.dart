import 'package:freezed_annotation/freezed_annotation.dart';

part 'notification.freezed.dart';
part 'notification.g.dart';

enum NotificationType {
  @JsonValue('like')
  like,
  @JsonValue('comment')
  comment,
  @JsonValue('follow')
  follow,
  @JsonValue('feedback_update')
  feedbackUpdate,
  @JsonValue('reply')
  reply,
  @JsonValue('repost')
  repost,
}

@freezed
class AppNotification with _$AppNotification {
  const factory AppNotification({
    required String id,
    @JsonKey(name: 'user_id') required String userId,
    required NotificationType type,
    @JsonKey(name: 'related_user_id') String? relatedUserId,
    @JsonKey(name: 'feedback_id') String? feedbackId,
    @JsonKey(name: 'discussion_id') String? discussionId,
    required String title,
    required String message,
    @JsonKey(name: 'is_read') @Default(false) bool isRead,
    @JsonKey(name: 'created_at') required DateTime createdAt,
    // Joined data from related tables
    @JsonKey(name: 'related_user') Map<String, dynamic>? relatedUser,
  }) = _AppNotification;

  factory AppNotification.fromJson(Map<String, dynamic> json) =>
      _$AppNotificationFromJson(json);
}
