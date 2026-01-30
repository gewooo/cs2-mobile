import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/models/index.dart';
import 'package:citisense/providers/app_providers.dart';
import 'package:citisense/repositories/feedback_repository.dart';

// Feedbacks feed with pagination
final feedbacksFeedProvider =
    StateNotifierProvider<FeedbacksFeedController, AsyncValue<List<Feedback>>>(
        (ref) {
  final repository = ref.watch(feedbackRepositoryProvider);
  return FeedbacksFeedController(repository);
});

// Feedbacks by category
final feedbacksByCategoryProvider = FutureProvider.family<
    List<Feedback>,
    int>((ref, categoryId) async {
  final repository = ref.watch(feedbackRepositoryProvider);
  return repository.getFeedbacksByCategory(categoryId);
});

// Feedbacks by location
final feedbacksByLocationProvider =
    FutureProvider.family<List<Feedback>, int>((ref, locationId) async {
  final repository = ref.watch(feedbackRepositoryProvider);
  return repository.getFeedbacksByLocation(locationId);
});

// Feedbacks by user
final feedbacksByUserProvider =
    FutureProvider.family<List<Feedback>, String>((ref, userId) async {
  final repository = ref.watch(feedbackRepositoryProvider);
  return repository.getFeedbacksByUserId(userId);
});

// Search feedbacks
final searchFeedbacksProvider =
    FutureProvider.family<List<Feedback>, String>((ref, query) async {
  final repository = ref.watch(feedbackRepositoryProvider);
  if (query.isEmpty) return [];
  return repository.searchFeedbacks(query);
});

// Single feedback details
final feedbackDetailsProvider =
    FutureProvider.family<Feedback?, String>((ref, feedbackId) async {
  final repository = ref.watch(feedbackRepositoryProvider);
  return repository.getFeedbackById(feedbackId);
});

// Create feedback controller
final createFeedbackControllerProvider =
    StateNotifierProvider<CreateFeedbackController, AsyncValue<Feedback?>>((ref) {
  final repository = ref.watch(feedbackRepositoryProvider);
  return CreateFeedbackController(repository, ref);
});

// ============ Controllers ============

class FeedbacksFeedController extends StateNotifier<AsyncValue<List<Feedback>>> {
  final FeedbackRepository _repository;
  int _offset = 0;
  static const int _limit = 20;

  FeedbacksFeedController(this._repository)
      : super(const AsyncValue.loading()) {
    loadMore();
  }

  Future<void> loadMore() async {
    state = await AsyncValue.guard(() async {
      final newFeedbacks =
          await _repository.getAllFeedbacks(limit: _limit, offset: _offset);
      _offset += _limit;

      final previousState = state.maybeWhen(data: (data) => data, orElse: () => <Feedback>[]);
      
      if (_offset == _limit) {
        return newFeedbacks;
      }
      return [...previousState, ...newFeedbacks];
    });
  }

  Future<void> refresh() async {
    _offset = 0;
    state = const AsyncValue.loading();
    await loadMore();
  }
}

class CreateFeedbackController extends StateNotifier<AsyncValue<Feedback?>> {
  final FeedbackRepository _repository;
  final Ref _ref;

  CreateFeedbackController(this._repository, this._ref)
      : super(const AsyncValue.data(null));

  Future<void> createFeedback({
    required String userId,
    required ComplaintType complaintType,
    required int serviceCategoryId,
    int? locationId,
    Geolocation? geolocation,
    required String caption,
  }) async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() => _repository.createFeedback(
      userId: userId,
      complaintType: complaintType,
      serviceCategoryId: serviceCategoryId,
      locationId: locationId,
      geolocation: geolocation,
      caption: caption,
    ));

    // Refresh the feed after creating
    _ref.invalidate(feedbacksFeedProvider);
  }
}
