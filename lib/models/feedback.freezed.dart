// coverage:ignore-file
// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'feedback.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

T _$identity<T>(T value) => value;

final _privateConstructorUsedError = UnsupportedError(
  'It seems like you constructed your class using `MyClass._()`. This constructor is only meant to be used by freezed and you are not supposed to need it nor use it.\nPlease check the documentation here for more information: https://github.com/rrousselGit/freezed#adding-getters-and-methods-to-our-models',
);

Geolocation _$GeolocationFromJson(Map<String, dynamic> json) {
  return _Geolocation.fromJson(json);
}

/// @nodoc
mixin _$Geolocation {
  double get latitude => throw _privateConstructorUsedError;
  double get longitude => throw _privateConstructorUsedError;

  /// Serializes this Geolocation to a JSON map.
  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;

  /// Create a copy of Geolocation
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  $GeolocationCopyWith<Geolocation> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $GeolocationCopyWith<$Res> {
  factory $GeolocationCopyWith(
    Geolocation value,
    $Res Function(Geolocation) then,
  ) = _$GeolocationCopyWithImpl<$Res, Geolocation>;
  @useResult
  $Res call({double latitude, double longitude});
}

/// @nodoc
class _$GeolocationCopyWithImpl<$Res, $Val extends Geolocation>
    implements $GeolocationCopyWith<$Res> {
  _$GeolocationCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  /// Create a copy of Geolocation
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({Object? latitude = null, Object? longitude = null}) {
    return _then(
      _value.copyWith(
            latitude: null == latitude
                ? _value.latitude
                : latitude // ignore: cast_nullable_to_non_nullable
                      as double,
            longitude: null == longitude
                ? _value.longitude
                : longitude // ignore: cast_nullable_to_non_nullable
                      as double,
          )
          as $Val,
    );
  }
}

/// @nodoc
abstract class _$$GeolocationImplCopyWith<$Res>
    implements $GeolocationCopyWith<$Res> {
  factory _$$GeolocationImplCopyWith(
    _$GeolocationImpl value,
    $Res Function(_$GeolocationImpl) then,
  ) = __$$GeolocationImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call({double latitude, double longitude});
}

/// @nodoc
class __$$GeolocationImplCopyWithImpl<$Res>
    extends _$GeolocationCopyWithImpl<$Res, _$GeolocationImpl>
    implements _$$GeolocationImplCopyWith<$Res> {
  __$$GeolocationImplCopyWithImpl(
    _$GeolocationImpl _value,
    $Res Function(_$GeolocationImpl) _then,
  ) : super(_value, _then);

  /// Create a copy of Geolocation
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({Object? latitude = null, Object? longitude = null}) {
    return _then(
      _$GeolocationImpl(
        latitude: null == latitude
            ? _value.latitude
            : latitude // ignore: cast_nullable_to_non_nullable
                  as double,
        longitude: null == longitude
            ? _value.longitude
            : longitude // ignore: cast_nullable_to_non_nullable
                  as double,
      ),
    );
  }
}

/// @nodoc
@JsonSerializable()
class _$GeolocationImpl implements _Geolocation {
  const _$GeolocationImpl({required this.latitude, required this.longitude});

  factory _$GeolocationImpl.fromJson(Map<String, dynamic> json) =>
      _$$GeolocationImplFromJson(json);

  @override
  final double latitude;
  @override
  final double longitude;

  @override
  String toString() {
    return 'Geolocation(latitude: $latitude, longitude: $longitude)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$GeolocationImpl &&
            (identical(other.latitude, latitude) ||
                other.latitude == latitude) &&
            (identical(other.longitude, longitude) ||
                other.longitude == longitude));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, latitude, longitude);

  /// Create a copy of Geolocation
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  @pragma('vm:prefer-inline')
  _$$GeolocationImplCopyWith<_$GeolocationImpl> get copyWith =>
      __$$GeolocationImplCopyWithImpl<_$GeolocationImpl>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$GeolocationImplToJson(this);
  }
}

abstract class _Geolocation implements Geolocation {
  const factory _Geolocation({
    required final double latitude,
    required final double longitude,
  }) = _$GeolocationImpl;

  factory _Geolocation.fromJson(Map<String, dynamic> json) =
      _$GeolocationImpl.fromJson;

  @override
  double get latitude;
  @override
  double get longitude;

  /// Create a copy of Geolocation
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  _$$GeolocationImplCopyWith<_$GeolocationImpl> get copyWith =>
      throw _privateConstructorUsedError;
}

Feedback _$FeedbackFromJson(Map<String, dynamic> json) {
  return _Feedback.fromJson(json);
}

/// @nodoc
mixin _$Feedback {
  String get id => throw _privateConstructorUsedError;
  @JsonKey(name: 'feedback_id')
  String get feedbackId => throw _privateConstructorUsedError;
  @JsonKey(name: 'user_id')
  String get userId => throw _privateConstructorUsedError;
  @JsonKey(name: 'complaint_type')
  ComplaintType get complaintType => throw _privateConstructorUsedError;
  @JsonKey(name: 'service_category_id')
  int get serviceCategoryId => throw _privateConstructorUsedError;
  @JsonKey(name: 'location_id')
  int? get locationId => throw _privateConstructorUsedError;
  Geolocation? get geolocation => throw _privateConstructorUsedError;
  String get caption => throw _privateConstructorUsedError;
  FeedbackStatus get status => throw _privateConstructorUsedError;
  @JsonKey(name: 'is_verified')
  bool get isVerified => throw _privateConstructorUsedError;
  int? get rating => throw _privateConstructorUsedError;
  @JsonKey(name: 'likes_count')
  int get likesCount => throw _privateConstructorUsedError;
  @JsonKey(name: 'discussions_count')
  int get discussionsCount => throw _privateConstructorUsedError;
  @JsonKey(name: 'shares_count')
  int get sharesCount => throw _privateConstructorUsedError;
  @JsonKey(name: 'reports_count')
  int get reportsCount => throw _privateConstructorUsedError;
  @JsonKey(name: 'created_at')
  DateTime get createdAt => throw _privateConstructorUsedError;
  @JsonKey(name: 'updated_at')
  DateTime get updatedAt => throw _privateConstructorUsedError; // Relations (Nullable because they might not always be fetched/joined)
  @JsonKey(name: 'users')
  CitiUser? get user => throw _privateConstructorUsedError;
  @JsonKey(name: 'service_categories')
  ServiceCategory? get serviceCategory => throw _privateConstructorUsedError;
  @JsonKey(name: 'locations')
  Location? get location => throw _privateConstructorUsedError;

  /// Serializes this Feedback to a JSON map.
  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;

  /// Create a copy of Feedback
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  $FeedbackCopyWith<Feedback> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $FeedbackCopyWith<$Res> {
  factory $FeedbackCopyWith(Feedback value, $Res Function(Feedback) then) =
      _$FeedbackCopyWithImpl<$Res, Feedback>;
  @useResult
  $Res call({
    String id,
    @JsonKey(name: 'feedback_id') String feedbackId,
    @JsonKey(name: 'user_id') String userId,
    @JsonKey(name: 'complaint_type') ComplaintType complaintType,
    @JsonKey(name: 'service_category_id') int serviceCategoryId,
    @JsonKey(name: 'location_id') int? locationId,
    Geolocation? geolocation,
    String caption,
    FeedbackStatus status,
    @JsonKey(name: 'is_verified') bool isVerified,
    int? rating,
    @JsonKey(name: 'likes_count') int likesCount,
    @JsonKey(name: 'discussions_count') int discussionsCount,
    @JsonKey(name: 'shares_count') int sharesCount,
    @JsonKey(name: 'reports_count') int reportsCount,
    @JsonKey(name: 'created_at') DateTime createdAt,
    @JsonKey(name: 'updated_at') DateTime updatedAt,
    @JsonKey(name: 'users') CitiUser? user,
    @JsonKey(name: 'service_categories') ServiceCategory? serviceCategory,
    @JsonKey(name: 'locations') Location? location,
  });

  $GeolocationCopyWith<$Res>? get geolocation;
  $CitiUserCopyWith<$Res>? get user;
  $ServiceCategoryCopyWith<$Res>? get serviceCategory;
  $LocationCopyWith<$Res>? get location;
}

/// @nodoc
class _$FeedbackCopyWithImpl<$Res, $Val extends Feedback>
    implements $FeedbackCopyWith<$Res> {
  _$FeedbackCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  /// Create a copy of Feedback
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? feedbackId = null,
    Object? userId = null,
    Object? complaintType = null,
    Object? serviceCategoryId = null,
    Object? locationId = freezed,
    Object? geolocation = freezed,
    Object? caption = null,
    Object? status = null,
    Object? isVerified = null,
    Object? rating = freezed,
    Object? likesCount = null,
    Object? discussionsCount = null,
    Object? sharesCount = null,
    Object? reportsCount = null,
    Object? createdAt = null,
    Object? updatedAt = null,
    Object? user = freezed,
    Object? serviceCategory = freezed,
    Object? location = freezed,
  }) {
    return _then(
      _value.copyWith(
            id: null == id
                ? _value.id
                : id // ignore: cast_nullable_to_non_nullable
                      as String,
            feedbackId: null == feedbackId
                ? _value.feedbackId
                : feedbackId // ignore: cast_nullable_to_non_nullable
                      as String,
            userId: null == userId
                ? _value.userId
                : userId // ignore: cast_nullable_to_non_nullable
                      as String,
            complaintType: null == complaintType
                ? _value.complaintType
                : complaintType // ignore: cast_nullable_to_non_nullable
                      as ComplaintType,
            serviceCategoryId: null == serviceCategoryId
                ? _value.serviceCategoryId
                : serviceCategoryId // ignore: cast_nullable_to_non_nullable
                      as int,
            locationId: freezed == locationId
                ? _value.locationId
                : locationId // ignore: cast_nullable_to_non_nullable
                      as int?,
            geolocation: freezed == geolocation
                ? _value.geolocation
                : geolocation // ignore: cast_nullable_to_non_nullable
                      as Geolocation?,
            caption: null == caption
                ? _value.caption
                : caption // ignore: cast_nullable_to_non_nullable
                      as String,
            status: null == status
                ? _value.status
                : status // ignore: cast_nullable_to_non_nullable
                      as FeedbackStatus,
            isVerified: null == isVerified
                ? _value.isVerified
                : isVerified // ignore: cast_nullable_to_non_nullable
                      as bool,
            rating: freezed == rating
                ? _value.rating
                : rating // ignore: cast_nullable_to_non_nullable
                      as int?,
            likesCount: null == likesCount
                ? _value.likesCount
                : likesCount // ignore: cast_nullable_to_non_nullable
                      as int,
            discussionsCount: null == discussionsCount
                ? _value.discussionsCount
                : discussionsCount // ignore: cast_nullable_to_non_nullable
                      as int,
            sharesCount: null == sharesCount
                ? _value.sharesCount
                : sharesCount // ignore: cast_nullable_to_non_nullable
                      as int,
            reportsCount: null == reportsCount
                ? _value.reportsCount
                : reportsCount // ignore: cast_nullable_to_non_nullable
                      as int,
            createdAt: null == createdAt
                ? _value.createdAt
                : createdAt // ignore: cast_nullable_to_non_nullable
                      as DateTime,
            updatedAt: null == updatedAt
                ? _value.updatedAt
                : updatedAt // ignore: cast_nullable_to_non_nullable
                      as DateTime,
            user: freezed == user
                ? _value.user
                : user // ignore: cast_nullable_to_non_nullable
                      as CitiUser?,
            serviceCategory: freezed == serviceCategory
                ? _value.serviceCategory
                : serviceCategory // ignore: cast_nullable_to_non_nullable
                      as ServiceCategory?,
            location: freezed == location
                ? _value.location
                : location // ignore: cast_nullable_to_non_nullable
                      as Location?,
          )
          as $Val,
    );
  }

  /// Create a copy of Feedback
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $GeolocationCopyWith<$Res>? get geolocation {
    if (_value.geolocation == null) {
      return null;
    }

    return $GeolocationCopyWith<$Res>(_value.geolocation!, (value) {
      return _then(_value.copyWith(geolocation: value) as $Val);
    });
  }

  /// Create a copy of Feedback
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $CitiUserCopyWith<$Res>? get user {
    if (_value.user == null) {
      return null;
    }

    return $CitiUserCopyWith<$Res>(_value.user!, (value) {
      return _then(_value.copyWith(user: value) as $Val);
    });
  }

  /// Create a copy of Feedback
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $ServiceCategoryCopyWith<$Res>? get serviceCategory {
    if (_value.serviceCategory == null) {
      return null;
    }

    return $ServiceCategoryCopyWith<$Res>(_value.serviceCategory!, (value) {
      return _then(_value.copyWith(serviceCategory: value) as $Val);
    });
  }

  /// Create a copy of Feedback
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $LocationCopyWith<$Res>? get location {
    if (_value.location == null) {
      return null;
    }

    return $LocationCopyWith<$Res>(_value.location!, (value) {
      return _then(_value.copyWith(location: value) as $Val);
    });
  }
}

/// @nodoc
abstract class _$$FeedbackImplCopyWith<$Res>
    implements $FeedbackCopyWith<$Res> {
  factory _$$FeedbackImplCopyWith(
    _$FeedbackImpl value,
    $Res Function(_$FeedbackImpl) then,
  ) = __$$FeedbackImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call({
    String id,
    @JsonKey(name: 'feedback_id') String feedbackId,
    @JsonKey(name: 'user_id') String userId,
    @JsonKey(name: 'complaint_type') ComplaintType complaintType,
    @JsonKey(name: 'service_category_id') int serviceCategoryId,
    @JsonKey(name: 'location_id') int? locationId,
    Geolocation? geolocation,
    String caption,
    FeedbackStatus status,
    @JsonKey(name: 'is_verified') bool isVerified,
    int? rating,
    @JsonKey(name: 'likes_count') int likesCount,
    @JsonKey(name: 'discussions_count') int discussionsCount,
    @JsonKey(name: 'shares_count') int sharesCount,
    @JsonKey(name: 'reports_count') int reportsCount,
    @JsonKey(name: 'created_at') DateTime createdAt,
    @JsonKey(name: 'updated_at') DateTime updatedAt,
    @JsonKey(name: 'users') CitiUser? user,
    @JsonKey(name: 'service_categories') ServiceCategory? serviceCategory,
    @JsonKey(name: 'locations') Location? location,
  });

  @override
  $GeolocationCopyWith<$Res>? get geolocation;
  @override
  $CitiUserCopyWith<$Res>? get user;
  @override
  $ServiceCategoryCopyWith<$Res>? get serviceCategory;
  @override
  $LocationCopyWith<$Res>? get location;
}

/// @nodoc
class __$$FeedbackImplCopyWithImpl<$Res>
    extends _$FeedbackCopyWithImpl<$Res, _$FeedbackImpl>
    implements _$$FeedbackImplCopyWith<$Res> {
  __$$FeedbackImplCopyWithImpl(
    _$FeedbackImpl _value,
    $Res Function(_$FeedbackImpl) _then,
  ) : super(_value, _then);

  /// Create a copy of Feedback
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? feedbackId = null,
    Object? userId = null,
    Object? complaintType = null,
    Object? serviceCategoryId = null,
    Object? locationId = freezed,
    Object? geolocation = freezed,
    Object? caption = null,
    Object? status = null,
    Object? isVerified = null,
    Object? rating = freezed,
    Object? likesCount = null,
    Object? discussionsCount = null,
    Object? sharesCount = null,
    Object? reportsCount = null,
    Object? createdAt = null,
    Object? updatedAt = null,
    Object? user = freezed,
    Object? serviceCategory = freezed,
    Object? location = freezed,
  }) {
    return _then(
      _$FeedbackImpl(
        id: null == id
            ? _value.id
            : id // ignore: cast_nullable_to_non_nullable
                  as String,
        feedbackId: null == feedbackId
            ? _value.feedbackId
            : feedbackId // ignore: cast_nullable_to_non_nullable
                  as String,
        userId: null == userId
            ? _value.userId
            : userId // ignore: cast_nullable_to_non_nullable
                  as String,
        complaintType: null == complaintType
            ? _value.complaintType
            : complaintType // ignore: cast_nullable_to_non_nullable
                  as ComplaintType,
        serviceCategoryId: null == serviceCategoryId
            ? _value.serviceCategoryId
            : serviceCategoryId // ignore: cast_nullable_to_non_nullable
                  as int,
        locationId: freezed == locationId
            ? _value.locationId
            : locationId // ignore: cast_nullable_to_non_nullable
                  as int?,
        geolocation: freezed == geolocation
            ? _value.geolocation
            : geolocation // ignore: cast_nullable_to_non_nullable
                  as Geolocation?,
        caption: null == caption
            ? _value.caption
            : caption // ignore: cast_nullable_to_non_nullable
                  as String,
        status: null == status
            ? _value.status
            : status // ignore: cast_nullable_to_non_nullable
                  as FeedbackStatus,
        isVerified: null == isVerified
            ? _value.isVerified
            : isVerified // ignore: cast_nullable_to_non_nullable
                  as bool,
        rating: freezed == rating
            ? _value.rating
            : rating // ignore: cast_nullable_to_non_nullable
                  as int?,
        likesCount: null == likesCount
            ? _value.likesCount
            : likesCount // ignore: cast_nullable_to_non_nullable
                  as int,
        discussionsCount: null == discussionsCount
            ? _value.discussionsCount
            : discussionsCount // ignore: cast_nullable_to_non_nullable
                  as int,
        sharesCount: null == sharesCount
            ? _value.sharesCount
            : sharesCount // ignore: cast_nullable_to_non_nullable
                  as int,
        reportsCount: null == reportsCount
            ? _value.reportsCount
            : reportsCount // ignore: cast_nullable_to_non_nullable
                  as int,
        createdAt: null == createdAt
            ? _value.createdAt
            : createdAt // ignore: cast_nullable_to_non_nullable
                  as DateTime,
        updatedAt: null == updatedAt
            ? _value.updatedAt
            : updatedAt // ignore: cast_nullable_to_non_nullable
                  as DateTime,
        user: freezed == user
            ? _value.user
            : user // ignore: cast_nullable_to_non_nullable
                  as CitiUser?,
        serviceCategory: freezed == serviceCategory
            ? _value.serviceCategory
            : serviceCategory // ignore: cast_nullable_to_non_nullable
                  as ServiceCategory?,
        location: freezed == location
            ? _value.location
            : location // ignore: cast_nullable_to_non_nullable
                  as Location?,
      ),
    );
  }
}

/// @nodoc
@JsonSerializable()
class _$FeedbackImpl implements _Feedback {
  const _$FeedbackImpl({
    required this.id,
    @JsonKey(name: 'feedback_id') required this.feedbackId,
    @JsonKey(name: 'user_id') required this.userId,
    @JsonKey(name: 'complaint_type') required this.complaintType,
    @JsonKey(name: 'service_category_id') required this.serviceCategoryId,
    @JsonKey(name: 'location_id') this.locationId,
    this.geolocation,
    required this.caption,
    this.status = FeedbackStatus.pending,
    @JsonKey(name: 'is_verified') this.isVerified = false,
    this.rating,
    @JsonKey(name: 'likes_count') this.likesCount = 0,
    @JsonKey(name: 'discussions_count') this.discussionsCount = 0,
    @JsonKey(name: 'shares_count') this.sharesCount = 0,
    @JsonKey(name: 'reports_count') this.reportsCount = 0,
    @JsonKey(name: 'created_at') required this.createdAt,
    @JsonKey(name: 'updated_at') required this.updatedAt,
    @JsonKey(name: 'users') this.user,
    @JsonKey(name: 'service_categories') this.serviceCategory,
    @JsonKey(name: 'locations') this.location,
  });

  factory _$FeedbackImpl.fromJson(Map<String, dynamic> json) =>
      _$$FeedbackImplFromJson(json);

  @override
  final String id;
  @override
  @JsonKey(name: 'feedback_id')
  final String feedbackId;
  @override
  @JsonKey(name: 'user_id')
  final String userId;
  @override
  @JsonKey(name: 'complaint_type')
  final ComplaintType complaintType;
  @override
  @JsonKey(name: 'service_category_id')
  final int serviceCategoryId;
  @override
  @JsonKey(name: 'location_id')
  final int? locationId;
  @override
  final Geolocation? geolocation;
  @override
  final String caption;
  @override
  @JsonKey()
  final FeedbackStatus status;
  @override
  @JsonKey(name: 'is_verified')
  final bool isVerified;
  @override
  final int? rating;
  @override
  @JsonKey(name: 'likes_count')
  final int likesCount;
  @override
  @JsonKey(name: 'discussions_count')
  final int discussionsCount;
  @override
  @JsonKey(name: 'shares_count')
  final int sharesCount;
  @override
  @JsonKey(name: 'reports_count')
  final int reportsCount;
  @override
  @JsonKey(name: 'created_at')
  final DateTime createdAt;
  @override
  @JsonKey(name: 'updated_at')
  final DateTime updatedAt;
  // Relations (Nullable because they might not always be fetched/joined)
  @override
  @JsonKey(name: 'users')
  final CitiUser? user;
  @override
  @JsonKey(name: 'service_categories')
  final ServiceCategory? serviceCategory;
  @override
  @JsonKey(name: 'locations')
  final Location? location;

  @override
  String toString() {
    return 'Feedback(id: $id, feedbackId: $feedbackId, userId: $userId, complaintType: $complaintType, serviceCategoryId: $serviceCategoryId, locationId: $locationId, geolocation: $geolocation, caption: $caption, status: $status, isVerified: $isVerified, rating: $rating, likesCount: $likesCount, discussionsCount: $discussionsCount, sharesCount: $sharesCount, reportsCount: $reportsCount, createdAt: $createdAt, updatedAt: $updatedAt, user: $user, serviceCategory: $serviceCategory, location: $location)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$FeedbackImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.feedbackId, feedbackId) ||
                other.feedbackId == feedbackId) &&
            (identical(other.userId, userId) || other.userId == userId) &&
            (identical(other.complaintType, complaintType) ||
                other.complaintType == complaintType) &&
            (identical(other.serviceCategoryId, serviceCategoryId) ||
                other.serviceCategoryId == serviceCategoryId) &&
            (identical(other.locationId, locationId) ||
                other.locationId == locationId) &&
            (identical(other.geolocation, geolocation) ||
                other.geolocation == geolocation) &&
            (identical(other.caption, caption) || other.caption == caption) &&
            (identical(other.status, status) || other.status == status) &&
            (identical(other.isVerified, isVerified) ||
                other.isVerified == isVerified) &&
            (identical(other.rating, rating) || other.rating == rating) &&
            (identical(other.likesCount, likesCount) ||
                other.likesCount == likesCount) &&
            (identical(other.discussionsCount, discussionsCount) ||
                other.discussionsCount == discussionsCount) &&
            (identical(other.sharesCount, sharesCount) ||
                other.sharesCount == sharesCount) &&
            (identical(other.reportsCount, reportsCount) ||
                other.reportsCount == reportsCount) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt) &&
            (identical(other.user, user) || other.user == user) &&
            (identical(other.serviceCategory, serviceCategory) ||
                other.serviceCategory == serviceCategory) &&
            (identical(other.location, location) ||
                other.location == location));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hashAll([
    runtimeType,
    id,
    feedbackId,
    userId,
    complaintType,
    serviceCategoryId,
    locationId,
    geolocation,
    caption,
    status,
    isVerified,
    rating,
    likesCount,
    discussionsCount,
    sharesCount,
    reportsCount,
    createdAt,
    updatedAt,
    user,
    serviceCategory,
    location,
  ]);

  /// Create a copy of Feedback
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  @pragma('vm:prefer-inline')
  _$$FeedbackImplCopyWith<_$FeedbackImpl> get copyWith =>
      __$$FeedbackImplCopyWithImpl<_$FeedbackImpl>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$FeedbackImplToJson(this);
  }
}

abstract class _Feedback implements Feedback {
  const factory _Feedback({
    required final String id,
    @JsonKey(name: 'feedback_id') required final String feedbackId,
    @JsonKey(name: 'user_id') required final String userId,
    @JsonKey(name: 'complaint_type') required final ComplaintType complaintType,
    @JsonKey(name: 'service_category_id') required final int serviceCategoryId,
    @JsonKey(name: 'location_id') final int? locationId,
    final Geolocation? geolocation,
    required final String caption,
    final FeedbackStatus status,
    @JsonKey(name: 'is_verified') final bool isVerified,
    final int? rating,
    @JsonKey(name: 'likes_count') final int likesCount,
    @JsonKey(name: 'discussions_count') final int discussionsCount,
    @JsonKey(name: 'shares_count') final int sharesCount,
    @JsonKey(name: 'reports_count') final int reportsCount,
    @JsonKey(name: 'created_at') required final DateTime createdAt,
    @JsonKey(name: 'updated_at') required final DateTime updatedAt,
    @JsonKey(name: 'users') final CitiUser? user,
    @JsonKey(name: 'service_categories') final ServiceCategory? serviceCategory,
    @JsonKey(name: 'locations') final Location? location,
  }) = _$FeedbackImpl;

  factory _Feedback.fromJson(Map<String, dynamic> json) =
      _$FeedbackImpl.fromJson;

  @override
  String get id;
  @override
  @JsonKey(name: 'feedback_id')
  String get feedbackId;
  @override
  @JsonKey(name: 'user_id')
  String get userId;
  @override
  @JsonKey(name: 'complaint_type')
  ComplaintType get complaintType;
  @override
  @JsonKey(name: 'service_category_id')
  int get serviceCategoryId;
  @override
  @JsonKey(name: 'location_id')
  int? get locationId;
  @override
  Geolocation? get geolocation;
  @override
  String get caption;
  @override
  FeedbackStatus get status;
  @override
  @JsonKey(name: 'is_verified')
  bool get isVerified;
  @override
  int? get rating;
  @override
  @JsonKey(name: 'likes_count')
  int get likesCount;
  @override
  @JsonKey(name: 'discussions_count')
  int get discussionsCount;
  @override
  @JsonKey(name: 'shares_count')
  int get sharesCount;
  @override
  @JsonKey(name: 'reports_count')
  int get reportsCount;
  @override
  @JsonKey(name: 'created_at')
  DateTime get createdAt;
  @override
  @JsonKey(name: 'updated_at')
  DateTime get updatedAt; // Relations (Nullable because they might not always be fetched/joined)
  @override
  @JsonKey(name: 'users')
  CitiUser? get user;
  @override
  @JsonKey(name: 'service_categories')
  ServiceCategory? get serviceCategory;
  @override
  @JsonKey(name: 'locations')
  Location? get location;

  /// Create a copy of Feedback
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  _$$FeedbackImplCopyWith<_$FeedbackImpl> get copyWith =>
      throw _privateConstructorUsedError;
}
