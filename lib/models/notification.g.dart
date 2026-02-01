// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'notification.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_$AppNotificationImpl _$$AppNotificationImplFromJson(
  Map<String, dynamic> json,
) => _$AppNotificationImpl(
  id: json['id'] as String,
  userId: json['user_id'] as String,
  type: $enumDecode(_$NotificationTypeEnumMap, json['type']),
  relatedUserId: json['related_user_id'] as String?,
  feedbackId: json['feedback_id'] as String?,
  discussionId: json['discussion_id'] as String?,
  title: json['title'] as String,
  message: json['message'] as String,
  isRead: json['is_read'] as bool? ?? false,
  createdAt: DateTime.parse(json['created_at'] as String),
  relatedUser: json['related_user'] as Map<String, dynamic>?,
);

Map<String, dynamic> _$$AppNotificationImplToJson(
  _$AppNotificationImpl instance,
) => <String, dynamic>{
  'id': instance.id,
  'user_id': instance.userId,
  'type': _$NotificationTypeEnumMap[instance.type]!,
  'related_user_id': instance.relatedUserId,
  'feedback_id': instance.feedbackId,
  'discussion_id': instance.discussionId,
  'title': instance.title,
  'message': instance.message,
  'is_read': instance.isRead,
  'created_at': instance.createdAt.toIso8601String(),
  'related_user': instance.relatedUser,
};

const _$NotificationTypeEnumMap = {
  NotificationType.like: 'like',
  NotificationType.comment: 'comment',
  NotificationType.follow: 'follow',
  NotificationType.feedbackUpdate: 'feedback_update',
  NotificationType.reply: 'reply',
  NotificationType.repost: 'repost',
};
