// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'user.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_$CitiUserImpl _$$CitiUserImplFromJson(Map<String, dynamic> json) =>
    _$CitiUserImpl(
      id: json['id'] as String,
      citiId: json['citi_id'] as String,
      email: json['email'] as String,
      username: json['username'] as String,
      authProvider: $enumDecode(_$AuthProviderEnumMap, json['auth_provider']),
      avatarUrl: json['avatar_url'] as String?,
      locationId: (json['location_id'] as num?)?.toInt(),
      bio: json['bio'] as String?,
      isVerified: json['is_verified'] as bool? ?? false,
      isActive: json['is_active'] as bool? ?? true,
      userRole:
          $enumDecodeNullable(_$UserRoleEnumMap, json['user_role']) ??
          UserRole.citizen,
      accountCreatedAt: DateTime.parse(json['account_created_at'] as String),
      updatedAt: DateTime.parse(json['updated_at'] as String),
    );

Map<String, dynamic> _$$CitiUserImplToJson(_$CitiUserImpl instance) =>
    <String, dynamic>{
      'id': instance.id,
      'citi_id': instance.citiId,
      'email': instance.email,
      'username': instance.username,
      'auth_provider': _$AuthProviderEnumMap[instance.authProvider]!,
      'avatar_url': instance.avatarUrl,
      'location_id': instance.locationId,
      'bio': instance.bio,
      'is_verified': instance.isVerified,
      'is_active': instance.isActive,
      'user_role': _$UserRoleEnumMap[instance.userRole]!,
      'account_created_at': instance.accountCreatedAt.toIso8601String(),
      'updated_at': instance.updatedAt.toIso8601String(),
    };

const _$AuthProviderEnumMap = {
  AuthProvider.email: 'email',
  AuthProvider.google: 'google',
  AuthProvider.facebook: 'facebook',
};

const _$UserRoleEnumMap = {
  UserRole.citizen: 'citizen',
  UserRole.admin: 'admin',
};
