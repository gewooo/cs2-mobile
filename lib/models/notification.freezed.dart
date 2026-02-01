// coverage:ignore-file
// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'notification.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

T _$identity<T>(T value) => value;

final _privateConstructorUsedError = UnsupportedError(
  'It seems like you constructed your class using `MyClass._()`. This constructor is only meant to be used by freezed and you are not supposed to need it nor use it.\nPlease check the documentation here for more information: https://github.com/rrousselGit/freezed#adding-getters-and-methods-to-our-models',
);

AppNotification _$AppNotificationFromJson(Map<String, dynamic> json) {
  return _AppNotification.fromJson(json);
}

/// @nodoc
mixin _$AppNotification {
  String get id => throw _privateConstructorUsedError;
  @JsonKey(name: 'user_id')
  String get userId => throw _privateConstructorUsedError;
  NotificationType get type => throw _privateConstructorUsedError;
  @JsonKey(name: 'related_user_id')
  String? get relatedUserId => throw _privateConstructorUsedError;
  @JsonKey(name: 'feedback_id')
  String? get feedbackId => throw _privateConstructorUsedError;
  @JsonKey(name: 'discussion_id')
  String? get discussionId => throw _privateConstructorUsedError;
  String get title => throw _privateConstructorUsedError;
  String get message => throw _privateConstructorUsedError;
  @JsonKey(name: 'is_read')
  bool get isRead => throw _privateConstructorUsedError;
  @JsonKey(name: 'created_at')
  DateTime get createdAt => throw _privateConstructorUsedError; // Joined data from related tables
  @JsonKey(name: 'related_user')
  Map<String, dynamic>? get relatedUser => throw _privateConstructorUsedError;

  /// Serializes this AppNotification to a JSON map.
  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;

  /// Create a copy of AppNotification
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  $AppNotificationCopyWith<AppNotification> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $AppNotificationCopyWith<$Res> {
  factory $AppNotificationCopyWith(
    AppNotification value,
    $Res Function(AppNotification) then,
  ) = _$AppNotificationCopyWithImpl<$Res, AppNotification>;
  @useResult
  $Res call({
    String id,
    @JsonKey(name: 'user_id') String userId,
    NotificationType type,
    @JsonKey(name: 'related_user_id') String? relatedUserId,
    @JsonKey(name: 'feedback_id') String? feedbackId,
    @JsonKey(name: 'discussion_id') String? discussionId,
    String title,
    String message,
    @JsonKey(name: 'is_read') bool isRead,
    @JsonKey(name: 'created_at') DateTime createdAt,
    @JsonKey(name: 'related_user') Map<String, dynamic>? relatedUser,
  });
}

/// @nodoc
class _$AppNotificationCopyWithImpl<$Res, $Val extends AppNotification>
    implements $AppNotificationCopyWith<$Res> {
  _$AppNotificationCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  /// Create a copy of AppNotification
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? userId = null,
    Object? type = null,
    Object? relatedUserId = freezed,
    Object? feedbackId = freezed,
    Object? discussionId = freezed,
    Object? title = null,
    Object? message = null,
    Object? isRead = null,
    Object? createdAt = null,
    Object? relatedUser = freezed,
  }) {
    return _then(
      _value.copyWith(
            id: null == id
                ? _value.id
                : id // ignore: cast_nullable_to_non_nullable
                      as String,
            userId: null == userId
                ? _value.userId
                : userId // ignore: cast_nullable_to_non_nullable
                      as String,
            type: null == type
                ? _value.type
                : type // ignore: cast_nullable_to_non_nullable
                      as NotificationType,
            relatedUserId: freezed == relatedUserId
                ? _value.relatedUserId
                : relatedUserId // ignore: cast_nullable_to_non_nullable
                      as String?,
            feedbackId: freezed == feedbackId
                ? _value.feedbackId
                : feedbackId // ignore: cast_nullable_to_non_nullable
                      as String?,
            discussionId: freezed == discussionId
                ? _value.discussionId
                : discussionId // ignore: cast_nullable_to_non_nullable
                      as String?,
            title: null == title
                ? _value.title
                : title // ignore: cast_nullable_to_non_nullable
                      as String,
            message: null == message
                ? _value.message
                : message // ignore: cast_nullable_to_non_nullable
                      as String,
            isRead: null == isRead
                ? _value.isRead
                : isRead // ignore: cast_nullable_to_non_nullable
                      as bool,
            createdAt: null == createdAt
                ? _value.createdAt
                : createdAt // ignore: cast_nullable_to_non_nullable
                      as DateTime,
            relatedUser: freezed == relatedUser
                ? _value.relatedUser
                : relatedUser // ignore: cast_nullable_to_non_nullable
                      as Map<String, dynamic>?,
          )
          as $Val,
    );
  }
}

/// @nodoc
abstract class _$$AppNotificationImplCopyWith<$Res>
    implements $AppNotificationCopyWith<$Res> {
  factory _$$AppNotificationImplCopyWith(
    _$AppNotificationImpl value,
    $Res Function(_$AppNotificationImpl) then,
  ) = __$$AppNotificationImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call({
    String id,
    @JsonKey(name: 'user_id') String userId,
    NotificationType type,
    @JsonKey(name: 'related_user_id') String? relatedUserId,
    @JsonKey(name: 'feedback_id') String? feedbackId,
    @JsonKey(name: 'discussion_id') String? discussionId,
    String title,
    String message,
    @JsonKey(name: 'is_read') bool isRead,
    @JsonKey(name: 'created_at') DateTime createdAt,
    @JsonKey(name: 'related_user') Map<String, dynamic>? relatedUser,
  });
}

/// @nodoc
class __$$AppNotificationImplCopyWithImpl<$Res>
    extends _$AppNotificationCopyWithImpl<$Res, _$AppNotificationImpl>
    implements _$$AppNotificationImplCopyWith<$Res> {
  __$$AppNotificationImplCopyWithImpl(
    _$AppNotificationImpl _value,
    $Res Function(_$AppNotificationImpl) _then,
  ) : super(_value, _then);

  /// Create a copy of AppNotification
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? userId = null,
    Object? type = null,
    Object? relatedUserId = freezed,
    Object? feedbackId = freezed,
    Object? discussionId = freezed,
    Object? title = null,
    Object? message = null,
    Object? isRead = null,
    Object? createdAt = null,
    Object? relatedUser = freezed,
  }) {
    return _then(
      _$AppNotificationImpl(
        id: null == id
            ? _value.id
            : id // ignore: cast_nullable_to_non_nullable
                  as String,
        userId: null == userId
            ? _value.userId
            : userId // ignore: cast_nullable_to_non_nullable
                  as String,
        type: null == type
            ? _value.type
            : type // ignore: cast_nullable_to_non_nullable
                  as NotificationType,
        relatedUserId: freezed == relatedUserId
            ? _value.relatedUserId
            : relatedUserId // ignore: cast_nullable_to_non_nullable
                  as String?,
        feedbackId: freezed == feedbackId
            ? _value.feedbackId
            : feedbackId // ignore: cast_nullable_to_non_nullable
                  as String?,
        discussionId: freezed == discussionId
            ? _value.discussionId
            : discussionId // ignore: cast_nullable_to_non_nullable
                  as String?,
        title: null == title
            ? _value.title
            : title // ignore: cast_nullable_to_non_nullable
                  as String,
        message: null == message
            ? _value.message
            : message // ignore: cast_nullable_to_non_nullable
                  as String,
        isRead: null == isRead
            ? _value.isRead
            : isRead // ignore: cast_nullable_to_non_nullable
                  as bool,
        createdAt: null == createdAt
            ? _value.createdAt
            : createdAt // ignore: cast_nullable_to_non_nullable
                  as DateTime,
        relatedUser: freezed == relatedUser
            ? _value._relatedUser
            : relatedUser // ignore: cast_nullable_to_non_nullable
                  as Map<String, dynamic>?,
      ),
    );
  }
}

/// @nodoc
@JsonSerializable()
class _$AppNotificationImpl implements _AppNotification {
  const _$AppNotificationImpl({
    required this.id,
    @JsonKey(name: 'user_id') required this.userId,
    required this.type,
    @JsonKey(name: 'related_user_id') this.relatedUserId,
    @JsonKey(name: 'feedback_id') this.feedbackId,
    @JsonKey(name: 'discussion_id') this.discussionId,
    required this.title,
    required this.message,
    @JsonKey(name: 'is_read') this.isRead = false,
    @JsonKey(name: 'created_at') required this.createdAt,
    @JsonKey(name: 'related_user') final Map<String, dynamic>? relatedUser,
  }) : _relatedUser = relatedUser;

  factory _$AppNotificationImpl.fromJson(Map<String, dynamic> json) =>
      _$$AppNotificationImplFromJson(json);

  @override
  final String id;
  @override
  @JsonKey(name: 'user_id')
  final String userId;
  @override
  final NotificationType type;
  @override
  @JsonKey(name: 'related_user_id')
  final String? relatedUserId;
  @override
  @JsonKey(name: 'feedback_id')
  final String? feedbackId;
  @override
  @JsonKey(name: 'discussion_id')
  final String? discussionId;
  @override
  final String title;
  @override
  final String message;
  @override
  @JsonKey(name: 'is_read')
  final bool isRead;
  @override
  @JsonKey(name: 'created_at')
  final DateTime createdAt;
  // Joined data from related tables
  final Map<String, dynamic>? _relatedUser;
  // Joined data from related tables
  @override
  @JsonKey(name: 'related_user')
  Map<String, dynamic>? get relatedUser {
    final value = _relatedUser;
    if (value == null) return null;
    if (_relatedUser is EqualUnmodifiableMapView) return _relatedUser;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableMapView(value);
  }

  @override
  String toString() {
    return 'AppNotification(id: $id, userId: $userId, type: $type, relatedUserId: $relatedUserId, feedbackId: $feedbackId, discussionId: $discussionId, title: $title, message: $message, isRead: $isRead, createdAt: $createdAt, relatedUser: $relatedUser)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$AppNotificationImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.userId, userId) || other.userId == userId) &&
            (identical(other.type, type) || other.type == type) &&
            (identical(other.relatedUserId, relatedUserId) ||
                other.relatedUserId == relatedUserId) &&
            (identical(other.feedbackId, feedbackId) ||
                other.feedbackId == feedbackId) &&
            (identical(other.discussionId, discussionId) ||
                other.discussionId == discussionId) &&
            (identical(other.title, title) || other.title == title) &&
            (identical(other.message, message) || other.message == message) &&
            (identical(other.isRead, isRead) || other.isRead == isRead) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            const DeepCollectionEquality().equals(
              other._relatedUser,
              _relatedUser,
            ));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(
    runtimeType,
    id,
    userId,
    type,
    relatedUserId,
    feedbackId,
    discussionId,
    title,
    message,
    isRead,
    createdAt,
    const DeepCollectionEquality().hash(_relatedUser),
  );

  /// Create a copy of AppNotification
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  @pragma('vm:prefer-inline')
  _$$AppNotificationImplCopyWith<_$AppNotificationImpl> get copyWith =>
      __$$AppNotificationImplCopyWithImpl<_$AppNotificationImpl>(
        this,
        _$identity,
      );

  @override
  Map<String, dynamic> toJson() {
    return _$$AppNotificationImplToJson(this);
  }
}

abstract class _AppNotification implements AppNotification {
  const factory _AppNotification({
    required final String id,
    @JsonKey(name: 'user_id') required final String userId,
    required final NotificationType type,
    @JsonKey(name: 'related_user_id') final String? relatedUserId,
    @JsonKey(name: 'feedback_id') final String? feedbackId,
    @JsonKey(name: 'discussion_id') final String? discussionId,
    required final String title,
    required final String message,
    @JsonKey(name: 'is_read') final bool isRead,
    @JsonKey(name: 'created_at') required final DateTime createdAt,
    @JsonKey(name: 'related_user') final Map<String, dynamic>? relatedUser,
  }) = _$AppNotificationImpl;

  factory _AppNotification.fromJson(Map<String, dynamic> json) =
      _$AppNotificationImpl.fromJson;

  @override
  String get id;
  @override
  @JsonKey(name: 'user_id')
  String get userId;
  @override
  NotificationType get type;
  @override
  @JsonKey(name: 'related_user_id')
  String? get relatedUserId;
  @override
  @JsonKey(name: 'feedback_id')
  String? get feedbackId;
  @override
  @JsonKey(name: 'discussion_id')
  String? get discussionId;
  @override
  String get title;
  @override
  String get message;
  @override
  @JsonKey(name: 'is_read')
  bool get isRead;
  @override
  @JsonKey(name: 'created_at')
  DateTime get createdAt; // Joined data from related tables
  @override
  @JsonKey(name: 'related_user')
  Map<String, dynamic>? get relatedUser;

  /// Create a copy of AppNotification
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  _$$AppNotificationImplCopyWith<_$AppNotificationImpl> get copyWith =>
      throw _privateConstructorUsedError;
}
