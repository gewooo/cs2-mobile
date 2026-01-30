// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'feedback.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_$GeolocationImpl _$$GeolocationImplFromJson(Map<String, dynamic> json) =>
    _$GeolocationImpl(
      latitude: (json['latitude'] as num).toDouble(),
      longitude: (json['longitude'] as num).toDouble(),
    );

Map<String, dynamic> _$$GeolocationImplToJson(_$GeolocationImpl instance) =>
    <String, dynamic>{
      'latitude': instance.latitude,
      'longitude': instance.longitude,
    };

_$FeedbackImpl _$$FeedbackImplFromJson(Map<String, dynamic> json) =>
    _$FeedbackImpl(
      id: json['id'] as String,
      feedbackId: json['feedback_id'] as String,
      userId: json['user_id'] as String,
      complaintType: $enumDecode(
        _$ComplaintTypeEnumMap,
        json['complaint_type'],
      ),
      serviceCategoryId: (json['service_category_id'] as num).toInt(),
      locationId: (json['location_id'] as num?)?.toInt(),
      geolocation: json['geolocation'] == null
          ? null
          : Geolocation.fromJson(json['geolocation'] as Map<String, dynamic>),
      caption: json['caption'] as String,
      status:
          $enumDecodeNullable(_$FeedbackStatusEnumMap, json['status']) ??
          FeedbackStatus.pending,
      isVerified: json['is_verified'] as bool? ?? false,
      rating: (json['rating'] as num?)?.toInt(),
      likesCount: (json['likes_count'] as num?)?.toInt() ?? 0,
      discussionsCount: (json['discussions_count'] as num?)?.toInt() ?? 0,
      sharesCount: (json['shares_count'] as num?)?.toInt() ?? 0,
      reportsCount: (json['reports_count'] as num?)?.toInt() ?? 0,
      createdAt: DateTime.parse(json['created_at'] as String),
      updatedAt: DateTime.parse(json['updated_at'] as String),
      user: json['users'] == null
          ? null
          : CitiUser.fromJson(json['users'] as Map<String, dynamic>),
      serviceCategory: json['service_categories'] == null
          ? null
          : ServiceCategory.fromJson(
              json['service_categories'] as Map<String, dynamic>,
            ),
      location: json['locations'] == null
          ? null
          : Location.fromJson(json['locations'] as Map<String, dynamic>),
    );

Map<String, dynamic> _$$FeedbackImplToJson(_$FeedbackImpl instance) =>
    <String, dynamic>{
      'id': instance.id,
      'feedback_id': instance.feedbackId,
      'user_id': instance.userId,
      'complaint_type': _$ComplaintTypeEnumMap[instance.complaintType]!,
      'service_category_id': instance.serviceCategoryId,
      'location_id': instance.locationId,
      'geolocation': instance.geolocation,
      'caption': instance.caption,
      'status': _$FeedbackStatusEnumMap[instance.status]!,
      'is_verified': instance.isVerified,
      'rating': instance.rating,
      'likes_count': instance.likesCount,
      'discussions_count': instance.discussionsCount,
      'shares_count': instance.sharesCount,
      'reports_count': instance.reportsCount,
      'created_at': instance.createdAt.toIso8601String(),
      'updated_at': instance.updatedAt.toIso8601String(),
      'users': instance.user,
      'service_categories': instance.serviceCategory,
      'locations': instance.location,
    };

const _$ComplaintTypeEnumMap = {
  ComplaintType.complaint: 'complaint',
  ComplaintType.suggestion: 'suggestion',
  ComplaintType.compliment: 'compliment',
};

const _$FeedbackStatusEnumMap = {
  FeedbackStatus.pending: 'pending',
  FeedbackStatus.inProgress: 'in_progress',
  FeedbackStatus.onHold: 'on_hold',
  FeedbackStatus.resolved: 'resolved',
  FeedbackStatus.rejected: 'rejected',
};
