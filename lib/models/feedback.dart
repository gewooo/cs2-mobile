import 'package:freezed_annotation/freezed_annotation.dart';

import 'package:citisense/models/user.dart';
import 'package:citisense/models/service_category.dart';
import 'package:citisense/models/location.dart';

part 'feedback.freezed.dart';
part 'feedback.g.dart';

enum ComplaintType {
  @JsonValue('complaint')
  complaint,
  @JsonValue('suggestion')
  suggestion,
  @JsonValue('compliment')
  compliment,
}

enum FeedbackStatus {
  @JsonValue('pending')
  pending,
  @JsonValue('in_progress')
  inProgress,
  @JsonValue('on_hold')
  onHold,
  @JsonValue('resolved')
  resolved,
  @JsonValue('rejected')
  rejected,
}

@freezed
class Geolocation with _$Geolocation {
  const factory Geolocation({
    required double latitude,
    required double longitude,
  }) = _Geolocation;

  factory Geolocation.fromJson(Map<String, dynamic> json) =>
      _$GeolocationFromJson(json);
}

@freezed
class Feedback with _$Feedback {
  // Use @JsonSerializable(fieldRename: FieldRename.snake) to handle snake_case from DB
  const factory Feedback({
    required String id,
    @JsonKey(name: 'feedback_id') required String feedbackId,
    @JsonKey(name: 'user_id') required String userId,
    @JsonKey(name: 'complaint_type') required ComplaintType complaintType,
    @JsonKey(name: 'service_category_id') required int serviceCategoryId,
    @JsonKey(name: 'location_id') int? locationId,
    Geolocation? geolocation,
    required String caption,
    @Default(FeedbackStatus.pending) FeedbackStatus status,
    @JsonKey(name: 'is_verified') @Default(false) bool isVerified,
    int? rating,
    @JsonKey(name: 'likes_count') @Default(0) int likesCount,
    @JsonKey(name: 'discussions_count') @Default(0) int discussionsCount,
    @JsonKey(name: 'shares_count') @Default(0) int sharesCount,
    @JsonKey(name: 'reports_count') @Default(0) int reportsCount,
    @JsonKey(name: 'created_at') required DateTime createdAt,
    @JsonKey(name: 'updated_at') required DateTime updatedAt,
    
    // Relations (Nullable because they might not always be fetched/joined)
    @JsonKey(name: 'users') CitiUser? user,
    @JsonKey(name: 'service_categories') ServiceCategory? serviceCategory,
    @JsonKey(name: 'locations') Location? location, // Note: DB table is 'locations', but field is singular
  }) = _Feedback;

  factory Feedback.fromJson(Map<String, dynamic> json) =>
      _$FeedbackFromJson(json);
}
