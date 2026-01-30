import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:citisense/models/index.dart';

class UserRepository {
  final SupabaseClient _supabase;

  UserRepository(this._supabase);

  Future<CitiUser?> getUserById(String id) async {
    try {
      final response = await _supabase
          .from('users')
          .select()
          .eq('id', id)
          .single();

      return CitiUser.fromJson(response);
    } catch (e) {
      throw Exception('Failed to fetch user: $e');
    }
  }

  Future<CitiUser?> getUserByEmail(String email) async {
    try {
      final response = await _supabase
          .from('users')
          .select()
          .eq('email', email)
          .single();

      return CitiUser.fromJson(response);
    } catch (e) {
      throw Exception('Failed to fetch user by email: $e');
    }
  }

  Future<CitiUser?> getUserByUsername(String username) async {
    try {
      final response = await _supabase
          .from('users')
          .select()
          .eq('username', username)
          .single();

      return CitiUser.fromJson(response);
    } catch (e) {
      throw Exception('Failed to fetch user by username: $e');
    }
  }

  Future<CitiUser> createUser({
    required String id,
    required String citiId,
    required String email,
    required String username,
    required AuthProvider authProvider,
    String? avatarUrl,
    int? locationId,
    String? bio,
  }) async {
    try {
      final response = await _supabase.from('users').insert({
        'id': id,
        'citi_id': citiId,
        'email': email,
        'username': username,
        'auth_provider': authProvider.name,
        'avatar_url': avatarUrl,
        'location_id': locationId,
        'bio': bio,
      }).select().single();

      return CitiUser.fromJson(response);
    } catch (e) {
      throw Exception('Failed to create user: $e');
    }
  }

  Future<CitiUser> updateUser({
    required String id,
    String? username,
    String? avatarUrl,
    int? locationId,
    String? bio,
    bool? isVerified,
    bool? isActive,
  }) async {
    try {
      final updates = <String, dynamic>{
        if (username != null) 'username': username,
        if (avatarUrl != null) 'avatar_url': avatarUrl,
        if (locationId != null) 'location_id': locationId,
        if (bio != null) 'bio': bio,
        if (isVerified != null) 'is_verified': isVerified,
        if (isActive != null) 'is_active': isActive,
      };

      final response = await _supabase
          .from('users')
          .update(updates)
          .eq('id', id)
          .select()
          .single();

      return CitiUser.fromJson(response);
    } catch (e) {
      throw Exception('Failed to update user: $e');
    }
  }

  Future<void> deleteUser(String id) async {
    try {
      await _supabase.from('users').delete().eq('id', id);
    } catch (e) {
      throw Exception('Failed to delete user: $e');
    }
  }
}
