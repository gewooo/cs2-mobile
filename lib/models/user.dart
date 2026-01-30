import 'package:freezed_annotation/freezed_annotation.dart';

part 'user.freezed.dart';
part 'user.g.dart';

enum AuthProvider {
  @JsonValue('email')
  email,
  @JsonValue('google')
  google,
  @JsonValue('facebook')
  facebook,
}

enum UserRole {
  @JsonValue('citizen')
  citizen,
  @JsonValue('admin')
  admin,
}

@freezed
class CitiUser with _$CitiUser {
  // Add explicit snake_case mapping
  const factory CitiUser({
    required String id,
    @JsonKey(name: 'citi_id') required String citiId,
    required String email,
    required String username,
    @JsonKey(name: 'auth_provider') required AuthProvider authProvider,
    @JsonKey(name: 'avatar_url') String? avatarUrl,
    @JsonKey(name: 'location_id') int? locationId,
    String? bio,
    @JsonKey(name: 'is_verified') @Default(false) bool isVerified,
    @JsonKey(name: 'is_active') @Default(true) bool isActive,
    @JsonKey(name: 'user_role') @Default(UserRole.citizen) UserRole userRole,
    @JsonKey(name: 'account_created_at') required DateTime accountCreatedAt,
    @JsonKey(name: 'updated_at') required DateTime updatedAt,
  }) = _CitiUser;

  factory CitiUser.fromJson(Map<String, dynamic> json) =>
      _$CitiUserFromJson(json);
}
