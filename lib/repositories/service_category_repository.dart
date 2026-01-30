import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:citisense/models/index.dart';

class ServiceCategoryRepository {
  final SupabaseClient _supabase;

  ServiceCategoryRepository(this._supabase);

  Future<List<ServiceCategory>> getAllCategories() async {
    try {
      final response = await _supabase
          .from('service_categories')
          .select()
          .order('name', ascending: true);

      return (response as List<dynamic>)
          .map((json) => ServiceCategory.fromJson(json))
          .toList();
    } catch (e) {
      throw Exception('Failed to fetch service categories: $e');
    }
  }

  Future<ServiceCategory?> getCategoryById(int id) async {
    try {
      final response = await _supabase
          .from('service_categories')
          .select()
          .eq('id', id)
          .single();

      return ServiceCategory.fromJson(response);
    } catch (e) {
      throw Exception('Failed to fetch service category: $e');
    }
  }

  Future<ServiceCategory?> getCategoryByName(String name) async {
    try {
      final response = await _supabase
          .from('service_categories')
          .select()
          .eq('name', name)
          .single();

      return ServiceCategory.fromJson(response);
    } catch (e) {
      throw Exception('Failed to fetch category by name: $e');
    }
  }
}
