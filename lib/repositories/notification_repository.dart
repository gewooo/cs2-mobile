import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:citisense/models/notification.dart';

class NotificationRepository {
  final SupabaseClient _supabase;

  NotificationRepository(this._supabase);

  /// Get all notifications for the current user
  Future<List<AppNotification>> getNotifications({
    NotificationType? type,
    int limit = 50,
    int offset = 0,
  }) async {
    final userId = _supabase.auth.currentUser?.id;
    if (userId == null) return [];

    // Build the base query with filters first
    var query = _supabase
        .from('notifications')
        .select('''
          *,
          related_user:users!notifications_related_user_id_fkey(
            id,
            username,
            citi_id,
            avatar_url
          )
        ''')
        .eq('user_id', userId);

    // Apply type filter if provided
    if (type != null) {
      query = query.eq('type', _typeToString(type));
    }

    // Apply ordering and pagination last
    final response = await query
        .order('created_at', ascending: false)
        .range(offset, offset + limit - 1);

    return (response as List)
        .map((json) => AppNotification.fromJson(json))
        .toList();
  }

  /// Get unread notification count
  Future<int> getUnreadCount() async {
    final userId = _supabase.auth.currentUser?.id;
    if (userId == null) return 0;

    final response = await _supabase
        .from('notifications')
        .select()
        .eq('user_id', userId)
        .eq('is_read', false)
        .count(CountOption.exact);

    return response.count;
  }

  /// Mark a notification as read
  Future<void> markAsRead(String notificationId) async {
    await _supabase
        .from('notifications')
        .update({'is_read': true})
        .eq('id', notificationId);
  }

  /// Mark all notifications as read
  Future<void> markAllAsRead() async {
    final userId = _supabase.auth.currentUser?.id;
    if (userId == null) return;

    await _supabase
        .from('notifications')
        .update({'is_read': true})
        .eq('user_id', userId)
        .eq('is_read', false);
  }

  /// Delete a notification
  Future<void> deleteNotification(String notificationId) async {
    await _supabase.from('notifications').delete().eq('id', notificationId);
  }

  String _typeToString(NotificationType type) {
    switch (type) {
      case NotificationType.like:
        return 'like';
      case NotificationType.comment:
        return 'comment';
      case NotificationType.follow:
        return 'follow';
      case NotificationType.feedbackUpdate:
        return 'feedback_update';
      case NotificationType.reply:
        return 'reply';
      case NotificationType.repost:
        return 'repost';
    }
  }
}
