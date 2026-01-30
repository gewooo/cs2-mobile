// coverage:ignore-file
// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'user.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

T _$identity<T>(T value) => value;

final _privateConstructorUsedError = UnsupportedError(
  'It seems like you constructed your class using `MyClass._()`. This constructor is only meant to be used by freezed and you are not supposed to need it nor use it.\nPlease check the documentation here for more information: https://github.com/rrousselGit/freezed#adding-getters-and-methods-to-our-models',
);

CitiUser _$CitiUserFromJson(Map<String, dynamic> json) {
  return _CitiUser.fromJson(json);
}

/// @nodoc
mixin _$CitiUser {
  String get id => throw _privateConstructorUsedError;
  @JsonKey(name: 'citi_id')
  String get citiId => throw _privateConstructorUsedError;
  String get email => throw _privateConstructorUsedError;
  String get username => throw _privateConstructorUsedError;
  @JsonKey(name: 'auth_provider')
  AuthProvider get authProvider => throw _privateConstructorUsedError;
  @JsonKey(name: 'avatar_url')
  String? get avatarUrl => throw _privateConstructorUsedError;
  @JsonKey(name: 'location_id')
  int? get locationId => throw _privateConstructorUsedError;
  String? get bio => throw _privateConstructorUsedError;
  @JsonKey(name: 'is_verified')
  bool get isVerified => throw _privateConstructorUsedError;
  @JsonKey(name: 'is_active')
  bool get isActive => throw _privateConstructorUsedError;
  @JsonKey(name: 'user_role')
  UserRole get userRole => throw _privateConstructorUsedError;
  @JsonKey(name: 'account_created_at')
  DateTime get accountCreatedAt => throw _privateConstructorUsedError;
  @JsonKey(name: 'updated_at')
  DateTime get updatedAt => throw _privateConstructorUsedError;

  /// Serializes this CitiUser to a JSON map.
  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;

  /// Create a copy of CitiUser
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  $CitiUserCopyWith<CitiUser> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $CitiUserCopyWith<$Res> {
  factory $CitiUserCopyWith(CitiUser value, $Res Function(CitiUser) then) =
      _$CitiUserCopyWithImpl<$Res, CitiUser>;
  @useResult
  $Res call({
    String id,
    @JsonKey(name: 'citi_id') String citiId,
    String email,
    String username,
    @JsonKey(name: 'auth_provider') AuthProvider authProvider,
    @JsonKey(name: 'avatar_url') String? avatarUrl,
    @JsonKey(name: 'location_id') int? locationId,
    String? bio,
    @JsonKey(name: 'is_verified') bool isVerified,
    @JsonKey(name: 'is_active') bool isActive,
    @JsonKey(name: 'user_role') UserRole userRole,
    @JsonKey(name: 'account_created_at') DateTime accountCreatedAt,
    @JsonKey(name: 'updated_at') DateTime updatedAt,
  });
}

/// @nodoc
class _$CitiUserCopyWithImpl<$Res, $Val extends CitiUser>
    implements $CitiUserCopyWith<$Res> {
  _$CitiUserCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  /// Create a copy of CitiUser
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? citiId = null,
    Object? email = null,
    Object? username = null,
    Object? authProvider = null,
    Object? avatarUrl = freezed,
    Object? locationId = freezed,
    Object? bio = freezed,
    Object? isVerified = null,
    Object? isActive = null,
    Object? userRole = null,
    Object? accountCreatedAt = null,
    Object? updatedAt = null,
  }) {
    return _then(
      _value.copyWith(
            id: null == id
                ? _value.id
                : id // ignore: cast_nullable_to_non_nullable
                      as String,
            citiId: null == citiId
                ? _value.citiId
                : citiId // ignore: cast_nullable_to_non_nullable
                      as String,
            email: null == email
                ? _value.email
                : email // ignore: cast_nullable_to_non_nullable
                      as String,
            username: null == username
                ? _value.username
                : username // ignore: cast_nullable_to_non_nullable
                      as String,
            authProvider: null == authProvider
                ? _value.authProvider
                : authProvider // ignore: cast_nullable_to_non_nullable
                      as AuthProvider,
            avatarUrl: freezed == avatarUrl
                ? _value.avatarUrl
                : avatarUrl // ignore: cast_nullable_to_non_nullable
                      as String?,
            locationId: freezed == locationId
                ? _value.locationId
                : locationId // ignore: cast_nullable_to_non_nullable
                      as int?,
            bio: freezed == bio
                ? _value.bio
                : bio // ignore: cast_nullable_to_non_nullable
                      as String?,
            isVerified: null == isVerified
                ? _value.isVerified
                : isVerified // ignore: cast_nullable_to_non_nullable
                      as bool,
            isActive: null == isActive
                ? _value.isActive
                : isActive // ignore: cast_nullable_to_non_nullable
                      as bool,
            userRole: null == userRole
                ? _value.userRole
                : userRole // ignore: cast_nullable_to_non_nullable
                      as UserRole,
            accountCreatedAt: null == accountCreatedAt
                ? _value.accountCreatedAt
                : accountCreatedAt // ignore: cast_nullable_to_non_nullable
                      as DateTime,
            updatedAt: null == updatedAt
                ? _value.updatedAt
                : updatedAt // ignore: cast_nullable_to_non_nullable
                      as DateTime,
          )
          as $Val,
    );
  }
}

/// @nodoc
abstract class _$$CitiUserImplCopyWith<$Res>
    implements $CitiUserCopyWith<$Res> {
  factory _$$CitiUserImplCopyWith(
    _$CitiUserImpl value,
    $Res Function(_$CitiUserImpl) then,
  ) = __$$CitiUserImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call({
    String id,
    @JsonKey(name: 'citi_id') String citiId,
    String email,
    String username,
    @JsonKey(name: 'auth_provider') AuthProvider authProvider,
    @JsonKey(name: 'avatar_url') String? avatarUrl,
    @JsonKey(name: 'location_id') int? locationId,
    String? bio,
    @JsonKey(name: 'is_verified') bool isVerified,
    @JsonKey(name: 'is_active') bool isActive,
    @JsonKey(name: 'user_role') UserRole userRole,
    @JsonKey(name: 'account_created_at') DateTime accountCreatedAt,
    @JsonKey(name: 'updated_at') DateTime updatedAt,
  });
}

/// @nodoc
class __$$CitiUserImplCopyWithImpl<$Res>
    extends _$CitiUserCopyWithImpl<$Res, _$CitiUserImpl>
    implements _$$CitiUserImplCopyWith<$Res> {
  __$$CitiUserImplCopyWithImpl(
    _$CitiUserImpl _value,
    $Res Function(_$CitiUserImpl) _then,
  ) : super(_value, _then);

  /// Create a copy of CitiUser
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? citiId = null,
    Object? email = null,
    Object? username = null,
    Object? authProvider = null,
    Object? avatarUrl = freezed,
    Object? locationId = freezed,
    Object? bio = freezed,
    Object? isVerified = null,
    Object? isActive = null,
    Object? userRole = null,
    Object? accountCreatedAt = null,
    Object? updatedAt = null,
  }) {
    return _then(
      _$CitiUserImpl(
        id: null == id
            ? _value.id
            : id // ignore: cast_nullable_to_non_nullable
                  as String,
        citiId: null == citiId
            ? _value.citiId
            : citiId // ignore: cast_nullable_to_non_nullable
                  as String,
        email: null == email
            ? _value.email
            : email // ignore: cast_nullable_to_non_nullable
                  as String,
        username: null == username
            ? _value.username
            : username // ignore: cast_nullable_to_non_nullable
                  as String,
        authProvider: null == authProvider
            ? _value.authProvider
            : authProvider // ignore: cast_nullable_to_non_nullable
                  as AuthProvider,
        avatarUrl: freezed == avatarUrl
            ? _value.avatarUrl
            : avatarUrl // ignore: cast_nullable_to_non_nullable
                  as String?,
        locationId: freezed == locationId
            ? _value.locationId
            : locationId // ignore: cast_nullable_to_non_nullable
                  as int?,
        bio: freezed == bio
            ? _value.bio
            : bio // ignore: cast_nullable_to_non_nullable
                  as String?,
        isVerified: null == isVerified
            ? _value.isVerified
            : isVerified // ignore: cast_nullable_to_non_nullable
                  as bool,
        isActive: null == isActive
            ? _value.isActive
            : isActive // ignore: cast_nullable_to_non_nullable
                  as bool,
        userRole: null == userRole
            ? _value.userRole
            : userRole // ignore: cast_nullable_to_non_nullable
                  as UserRole,
        accountCreatedAt: null == accountCreatedAt
            ? _value.accountCreatedAt
            : accountCreatedAt // ignore: cast_nullable_to_non_nullable
                  as DateTime,
        updatedAt: null == updatedAt
            ? _value.updatedAt
            : updatedAt // ignore: cast_nullable_to_non_nullable
                  as DateTime,
      ),
    );
  }
}

/// @nodoc
@JsonSerializable()
class _$CitiUserImpl implements _CitiUser {
  const _$CitiUserImpl({
    required this.id,
    @JsonKey(name: 'citi_id') required this.citiId,
    required this.email,
    required this.username,
    @JsonKey(name: 'auth_provider') required this.authProvider,
    @JsonKey(name: 'avatar_url') this.avatarUrl,
    @JsonKey(name: 'location_id') this.locationId,
    this.bio,
    @JsonKey(name: 'is_verified') this.isVerified = false,
    @JsonKey(name: 'is_active') this.isActive = true,
    @JsonKey(name: 'user_role') this.userRole = UserRole.citizen,
    @JsonKey(name: 'account_created_at') required this.accountCreatedAt,
    @JsonKey(name: 'updated_at') required this.updatedAt,
  });

  factory _$CitiUserImpl.fromJson(Map<String, dynamic> json) =>
      _$$CitiUserImplFromJson(json);

  @override
  final String id;
  @override
  @JsonKey(name: 'citi_id')
  final String citiId;
  @override
  final String email;
  @override
  final String username;
  @override
  @JsonKey(name: 'auth_provider')
  final AuthProvider authProvider;
  @override
  @JsonKey(name: 'avatar_url')
  final String? avatarUrl;
  @override
  @JsonKey(name: 'location_id')
  final int? locationId;
  @override
  final String? bio;
  @override
  @JsonKey(name: 'is_verified')
  final bool isVerified;
  @override
  @JsonKey(name: 'is_active')
  final bool isActive;
  @override
  @JsonKey(name: 'user_role')
  final UserRole userRole;
  @override
  @JsonKey(name: 'account_created_at')
  final DateTime accountCreatedAt;
  @override
  @JsonKey(name: 'updated_at')
  final DateTime updatedAt;

  @override
  String toString() {
    return 'CitiUser(id: $id, citiId: $citiId, email: $email, username: $username, authProvider: $authProvider, avatarUrl: $avatarUrl, locationId: $locationId, bio: $bio, isVerified: $isVerified, isActive: $isActive, userRole: $userRole, accountCreatedAt: $accountCreatedAt, updatedAt: $updatedAt)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$CitiUserImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.citiId, citiId) || other.citiId == citiId) &&
            (identical(other.email, email) || other.email == email) &&
            (identical(other.username, username) ||
                other.username == username) &&
            (identical(other.authProvider, authProvider) ||
                other.authProvider == authProvider) &&
            (identical(other.avatarUrl, avatarUrl) ||
                other.avatarUrl == avatarUrl) &&
            (identical(other.locationId, locationId) ||
                other.locationId == locationId) &&
            (identical(other.bio, bio) || other.bio == bio) &&
            (identical(other.isVerified, isVerified) ||
                other.isVerified == isVerified) &&
            (identical(other.isActive, isActive) ||
                other.isActive == isActive) &&
            (identical(other.userRole, userRole) ||
                other.userRole == userRole) &&
            (identical(other.accountCreatedAt, accountCreatedAt) ||
                other.accountCreatedAt == accountCreatedAt) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(
    runtimeType,
    id,
    citiId,
    email,
    username,
    authProvider,
    avatarUrl,
    locationId,
    bio,
    isVerified,
    isActive,
    userRole,
    accountCreatedAt,
    updatedAt,
  );

  /// Create a copy of CitiUser
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  @pragma('vm:prefer-inline')
  _$$CitiUserImplCopyWith<_$CitiUserImpl> get copyWith =>
      __$$CitiUserImplCopyWithImpl<_$CitiUserImpl>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$CitiUserImplToJson(this);
  }
}

abstract class _CitiUser implements CitiUser {
  const factory _CitiUser({
    required final String id,
    @JsonKey(name: 'citi_id') required final String citiId,
    required final String email,
    required final String username,
    @JsonKey(name: 'auth_provider') required final AuthProvider authProvider,
    @JsonKey(name: 'avatar_url') final String? avatarUrl,
    @JsonKey(name: 'location_id') final int? locationId,
    final String? bio,
    @JsonKey(name: 'is_verified') final bool isVerified,
    @JsonKey(name: 'is_active') final bool isActive,
    @JsonKey(name: 'user_role') final UserRole userRole,
    @JsonKey(name: 'account_created_at')
    required final DateTime accountCreatedAt,
    @JsonKey(name: 'updated_at') required final DateTime updatedAt,
  }) = _$CitiUserImpl;

  factory _CitiUser.fromJson(Map<String, dynamic> json) =
      _$CitiUserImpl.fromJson;

  @override
  String get id;
  @override
  @JsonKey(name: 'citi_id')
  String get citiId;
  @override
  String get email;
  @override
  String get username;
  @override
  @JsonKey(name: 'auth_provider')
  AuthProvider get authProvider;
  @override
  @JsonKey(name: 'avatar_url')
  String? get avatarUrl;
  @override
  @JsonKey(name: 'location_id')
  int? get locationId;
  @override
  String? get bio;
  @override
  @JsonKey(name: 'is_verified')
  bool get isVerified;
  @override
  @JsonKey(name: 'is_active')
  bool get isActive;
  @override
  @JsonKey(name: 'user_role')
  UserRole get userRole;
  @override
  @JsonKey(name: 'account_created_at')
  DateTime get accountCreatedAt;
  @override
  @JsonKey(name: 'updated_at')
  DateTime get updatedAt;

  /// Create a copy of CitiUser
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  _$$CitiUserImplCopyWith<_$CitiUserImpl> get copyWith =>
      throw _privateConstructorUsedError;
}
