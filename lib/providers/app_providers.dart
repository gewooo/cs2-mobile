import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:citisense/models/index.dart';
import 'package:citisense/services/auth_service.dart';
import 'package:citisense/repositories/index.dart';

// Initialize Supabase client
final supabaseProvider = Provider((ref) => Supabase.instance.client);

// Repositories
final userRepositoryProvider = Provider((ref) {
  final supabase = ref.watch(supabaseProvider);
  return UserRepository(supabase);
});

final feedbackRepositoryProvider = Provider((ref) {
  final supabase = ref.watch(supabaseProvider);
  return FeedbackRepository(supabase);
});

final locationRepositoryProvider = Provider((ref) {
  final supabase = ref.watch(supabaseProvider);
  return LocationRepository(supabase);
});

final serviceCategoryRepositoryProvider = Provider((ref) {
  final supabase = ref.watch(supabaseProvider);
  return ServiceCategoryRepository(supabase);
});

// Notification Repository
final notificationRepositoryProvider = Provider((ref) {
  final supabase = ref.watch(supabaseProvider);
  return NotificationRepository(supabase);
});

// Auth Service
final authServiceProvider = Provider((ref) {
  final supabase = ref.watch(supabaseProvider);
  final userRepository = ref.watch(userRepositoryProvider);
  return AuthService(supabase, userRepository);
});

// Auth State - listen to Supabase auth changes
final authStateProvider = StreamProvider((ref) {
  final authService = ref.watch(authServiceProvider);
  return authService.authStateChanges();
});

// Current User - fetch user profile when authenticated
final currentUserProvider = FutureProvider<CitiUser?>((ref) async {
  final authState = await ref.watch(authStateProvider.future);
  final userRepository = ref.watch(userRepositoryProvider);

  final user = authState.session?.user;
  if (user != null) {
    return userRepository.getUserById(user.id);
  }

  return null;
});

// Current Auth User
final currentAuthUserProvider = Provider((ref) {
  final authService = ref.watch(authServiceProvider);
  return authService.currentAuthUser;
});

// Is Authenticated
final isAuthenticatedProvider = Provider((ref) {
  final authService = ref.watch(authServiceProvider);
  return authService.isAuthenticated;
});

// Locations
final locationsProvider = FutureProvider<List<Location>>((ref) async {
  final locationRepository = ref.watch(locationRepositoryProvider);
  return locationRepository.getAllLocations();
});

// Service Categories
final serviceCategoriesProvider = FutureProvider<List<ServiceCategory>>((ref) async {
  final categoryRepository = ref.watch(serviceCategoryRepositoryProvider);
  return categoryRepository.getAllCategories();
});

// Notifications - all notifications
final notificationsProvider = FutureProvider<List<AppNotification>>((ref) async {
  final notificationRepository = ref.watch(notificationRepositoryProvider);
  return notificationRepository.getNotifications();
});

// Notifications by type
final notificationsByTypeProvider = FutureProvider.family<List<AppNotification>, NotificationType?>((ref, type) async {
  final notificationRepository = ref.watch(notificationRepositoryProvider);
  return notificationRepository.getNotifications(type: type);
});

// Unread notifications count
final unreadNotificationsCountProvider = FutureProvider<int>((ref) async {
  final notificationRepository = ref.watch(notificationRepositoryProvider);
  return notificationRepository.getUnreadCount();
});

// Sign up controller
final signUpControllerProvider =
    StateNotifierProvider<SignUpController, AsyncValue<void>>((ref) {
  final authService = ref.watch(authServiceProvider);
  return SignUpController(authService);
});

// Sign in controller
final signInControllerProvider =
    StateNotifierProvider<SignInController, AsyncValue<void>>((ref) {
  final authService = ref.watch(authServiceProvider);
  return SignInController(authService);
});

// Sign out controller
final signOutControllerProvider = Provider((ref) {
  final authService = ref.watch(authServiceProvider);
  return SignOutController(authService, ref);
});

// ============ Controllers ============

class SignUpController extends StateNotifier<AsyncValue<void>> {
  final AuthService _authService;

  SignUpController(this._authService) : super(const AsyncValue.data(null));

  bool get isLoading => state.isLoading;

  Future<void> signUpWithEmail(String email, String password) async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() => _authService.signUpWithEmail(
      email: email,
      password: password,
      username: email.split('@')[0],
      citiId: email.split('@')[0],
    ).then((_) => null));
  }

  Future<void> signUp({
    required String email,
    required String password,
    required String username,
    required String citiId,
  }) async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() => _authService.signUpWithEmail(
      email: email,
      password: password,
      username: username,
      citiId: citiId,
    ).then((_) => null));
  }
}

class SignInController extends StateNotifier<AsyncValue<void>> {
  final AuthService _authService;

  SignInController(this._authService) : super(const AsyncValue.data(null));

  bool get isLoading => state.isLoading;

  Future<void> signInWithEmail(String email, String password) async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() => _authService.signInWithEmail(
      email: email,
      password: password,
    ).then((_) => null));
  }

  Future<void> signIn({
    required String email,
    required String password,
  }) async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() => _authService.signInWithEmail(
      email: email,
      password: password,
    ).then((_) => null));
  }

  Future<void> signInWithGoogle() async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() =>
        _authService.signInWithGoogle().then((_) => null));
  }

  Future<void> signInWithFacebook() async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() =>
        _authService.signInWithFacebook().then((_) => null));
  }
}

class SignOutController {
  final AuthService _authService;
  final Ref _ref;

  SignOutController(this._authService, this._ref);

  Future<void> signOut() async {
    await _authService.signOut();
    // Invalidate providers to reset state
    _ref.invalidate(currentUserProvider);
    _ref.invalidate(currentAuthUserProvider);
  }
}
