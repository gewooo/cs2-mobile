import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:citisense/models/index.dart';

class FeedbackRepository {
  final SupabaseClient _supabase;

  FeedbackRepository(this._supabase);

  Future<List<Feedback>> getAllFeedbacks({int limit = 20, int offset = 0}) async {
    try {
      final response = await _supabase
          .from('feedbacks')
          .select('*, users(*), service_categories(*), locations(*)')
          .order('created_at', ascending: false)
          .range(offset, offset + limit - 1);

      return (response as List<dynamic>)
          .map((json) => Feedback.fromJson(json))
          .toList();
    } catch (e) {
      throw Exception('Failed to fetch feedbacks: $e');
    }
  }

  Future<List<Feedback>> getFeedbacksByUserId(String userId,
      {int limit = 20, int offset = 0}) async {
    try {
      final response = await _supabase
          .from('feedbacks')
          .select()
          .eq('user_id', userId)
          .order('created_at', ascending: false)
          .range(offset, offset + limit - 1);

      return (response as List<dynamic>)
          .map((json) => Feedback.fromJson(json))
          .toList();
    } catch (e) {
      throw Exception('Failed to fetch user feedbacks: $e');
    }
  }

  Future<List<Feedback>> getFeedbacksByCategory(int categoryId,
      {int limit = 20, int offset = 0}) async {
    try {
      final response = await _supabase
          .from('feedbacks')
          .select()
          .eq('service_category_id', categoryId)
          .order('created_at', ascending: false)
          .range(offset, offset + limit - 1);

      return (response as List<dynamic>)
          .map((json) => Feedback.fromJson(json))
          .toList();
    } catch (e) {
      throw Exception('Failed to fetch category feedbacks: $e');
    }
  }

  Future<List<Feedback>> getFeedbacksByLocation(int locationId,
      {int limit = 20, int offset = 0}) async {
    try {
      final response = await _supabase
          .from('feedbacks')
          .select()
          .eq('location_id', locationId)
          .order('created_at', ascending: false)
          .range(offset, offset + limit - 1);

      return (response as List<dynamic>)
          .map((json) => Feedback.fromJson(json))
          .toList();
    } catch (e) {
      throw Exception('Failed to fetch location feedbacks: $e');
    }
  }

  Future<List<Feedback>> searchFeedbacks(String query,
      {int limit = 20, int offset = 0}) async {
    try {
      final response = await _supabase
          .from('feedbacks')
          .select()
          .ilike('caption', '%$query%')
          .order('created_at', ascending: false)
          .range(offset, offset + limit - 1);

      return (response as List<dynamic>)
          .map((json) => Feedback.fromJson(json))
          .toList();
    } catch (e) {
      throw Exception('Failed to search feedbacks: $e');
    }
  }

  Future<Feedback?> getFeedbackById(String id) async {
    try {
      final response =
          await _supabase.from('feedbacks').select().eq('id', id).single();

      return Feedback.fromJson(response);
    } catch (e) {
      throw Exception('Failed to fetch feedback: $e');
    }
  }

  Future<Feedback> createFeedback({
    required String userId,
    required ComplaintType complaintType,
    required int serviceCategoryId,
    int? locationId,
    Geolocation? geolocation,
    required String caption,
  }) async {
    try {
      final feedbackId =
          '${DateTime.now().millisecondsSinceEpoch}-${userId.substring(0, 8)}';

      final response = await _supabase.from('feedbacks').insert({
        'feedback_id': feedbackId,
        'user_id': userId,
        'complaint_type': complaintType.name,
        'service_category_id': serviceCategoryId,
        'location_id': locationId,
        'geolocation': geolocation != null
            ? {'latitude': geolocation.latitude, 'longitude': geolocation.longitude}
            : null,
        'caption': caption,
      }).select().single();

      return Feedback.fromJson(response);
    } catch (e) {
      throw Exception('Failed to create feedback: $e');
    }
  }

  Future<Feedback> updateFeedback({
    required String id,
    String? caption,
    FeedbackStatus? status,
    int? rating,
  }) async {
    try {
      final updates = <String, dynamic>{
        if (caption != null) 'caption': caption,
        if (status != null) 'status': status.name,
        if (rating != null) 'rating': rating,
      };

      final response = await _supabase
          .from('feedbacks')
          .update(updates)
          .eq('id', id)
          .select()
          .single();

      return Feedback.fromJson(response);
    } catch (e) {
      throw Exception('Failed to update feedback: $e');
    }
  }

  Future<void> deleteFeedback(String id) async {
    try {
      await _supabase.from('feedbacks').delete().eq('id', id);
    } catch (e) {
      throw Exception('Failed to delete feedback: $e');
    }
  }

  Future<void> likeFeedback(String feedbackId, String userId) async {
    try {
      await _supabase.from('feedback_likes').insert({
        'feedback_id': feedbackId,
        'user_id': userId,
      });

      // Increment likes_count
      await _supabase.rpc('increment_feedback_likes', params: {'feedback_id': feedbackId});
    } catch (e) {
      throw Exception('Failed to like feedback: $e');
    }
  }

  Future<void> unlikeFeedback(String feedbackId, String userId) async {
    try {
      await _supabase
          .from('feedback_likes')
          .delete()
          .eq('feedback_id', feedbackId)
          .eq('user_id', userId);

      // Decrement likes_count
      await _supabase.rpc('decrement_feedback_likes', params: {'feedback_id': feedbackId});
    } catch (e) {
      throw Exception('Failed to unlike feedback: $e');
    }
  }

  Future<bool> isLikedByUser(String feedbackId, String userId) async {
    try {
      final response = await _supabase
          .from('feedback_likes')
          .select()
          .eq('feedback_id', feedbackId)
          .eq('user_id', userId);

      return (response as List<dynamic>).isNotEmpty;
    } catch (e) {
      throw Exception('Failed to check like status: $e');
    }
  }
}
