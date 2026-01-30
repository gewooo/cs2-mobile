import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:citisense/models/index.dart';

class LocationRepository {
  final SupabaseClient _supabase;

  LocationRepository(this._supabase);

  Future<List<Location>> getAllLocations() async {
    try {
      final response = await _supabase
          .from('locations')
          .select()
          .order('name', ascending: true);

      return (response as List<dynamic>)
          .map((json) => Location.fromJson(json))
          .toList();
    } catch (e) {
      throw Exception('Failed to fetch locations: $e');
    }
  }

  Future<Location?> getLocationById(int id) async {
    try {
      final response =
          await _supabase.from('locations').select().eq('id', id).single();

      return Location.fromJson(response);
    } catch (e) {
      throw Exception('Failed to fetch location: $e');
    }
  }

  Future<Location?> getLocationByName(String name) async {
    try {
      final response = await _supabase
          .from('locations')
          .select()
          .eq('name', name)
          .single();

      return Location.fromJson(response);
    } catch (e) {
      throw Exception('Failed to fetch location by name: $e');
    }
  }
}
