import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:citisense/theme/app_colors.dart';
import 'package:citisense/providers/app_providers.dart';
import 'package:citisense/models/index.dart';

class CreateFeedbackScreen extends ConsumerStatefulWidget {
  const CreateFeedbackScreen({super.key});

  @override
  ConsumerState<CreateFeedbackScreen> createState() =>
      _CreateFeedbackScreenState();
}

class _CreateFeedbackScreenState extends ConsumerState<CreateFeedbackScreen> {
  final TextEditingController _captionController = TextEditingController();

  // Selections
  String? _selectedFeedbackType;
  String? _selectedServiceCategory;
  String? _selectedLocation;
  List<String> _selectedMedia = [];

  bool get _hasContent {
    return _captionController.text.trim().isNotEmpty ||
        _selectedFeedbackType != null ||
        _selectedServiceCategory != null ||
        _selectedLocation != null ||
        _selectedMedia.isNotEmpty;
  }

  @override
  void dispose() {
    _captionController.dispose();
    super.dispose();
  }

  void _showFeedbackTypeModal() {
    final colors = ref.read(appColorsProvider);
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (context) => _FeedbackTypeModal(
        selected: _selectedFeedbackType,
        onSelect: (value) {
          setState(() => _selectedFeedbackType = value);
          Navigator.pop(context);
        },
        colors: colors,
      ),
    );
  }

  void _showServiceCategoryModal() {
    final colors = ref.read(appColorsProvider);
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (context) => _ServiceCategoryModal(
        selected: _selectedServiceCategory,
        onSelect: (value) {
          setState(() => _selectedServiceCategory = value);
          Navigator.pop(context);
        },
        colors: colors,
      ),
    );
  }

  void _showLocationModal() {
    final colors = ref.read(appColorsProvider);
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (context) => _LocationModal(
        selected: _selectedLocation,
        onSelect: (value) {
          setState(() => _selectedLocation = value);
          Navigator.pop(context);
        },
        colors: colors,
      ),
    );
  }

  void _showMediaModal() {
    final colors = ref.read(appColorsProvider);
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) => _MediaPickerModal(
        onSelect: (source) {
          Navigator.pop(context);
          // TODO: Implement actual media picking
          ScaffoldMessenger.of(
            context,
          ).showSnackBar(SnackBar(content: Text('Opening $source...')));
        },
        colors: colors,
      ),
    );
  }

  void _showBackConfirmation() {
    final colors = ref.read(appColorsProvider);
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) => _DiscardOrDraftModal(
        onDiscard: () {
          Navigator.pop(context);
          Navigator.pop(context);
        },
        onDraft: () {
          Navigator.pop(context);
          _saveDraft();
        },
        colors: colors,
      ),
    );
  }

  void _showPostConfirmation() {
    final colors = ref.read(appColorsProvider);
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) => _ConfirmPostModal(
        onCancel: () => Navigator.pop(context),
        onPost: () {
          Navigator.pop(context);
          _handlePost();
        },
        colors: colors,
      ),
    );
  }

  void _showDraftConfirmation() {
    final colors = ref.read(appColorsProvider);
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) => _ConfirmDraftModal(
        onCancel: () => Navigator.pop(context),
        onSave: () {
          Navigator.pop(context);
          _saveDraft();
        },
        colors: colors,
      ),
    );
  }

  void _saveDraft() {
    // TODO: Implement save draft functionality
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(const SnackBar(content: Text('Feedback saved to drafts!')));
    Navigator.pop(context);
  }

  void _handlePost() {
    // TODO: Implement post functionality
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(const SnackBar(content: Text('Feedback posted!')));
    Navigator.pop(context);
  }

  String _getFeedbackTypeLabel() {
    if (_selectedFeedbackType == null) return 'Feedback type';
    return _selectedFeedbackType!.substring(0, 1) +
        _selectedFeedbackType!.substring(1).toLowerCase();
  }

  String _getServiceCategoryLabel() {
    return _selectedServiceCategory ?? 'Service category';
  }

  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);

    return Scaffold(
      backgroundColor: colors.background,
      body: SafeArea(
        child: Column(
          children: [
            // Header
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              child: Row(
                children: [
                  GestureDetector(
                    onTap: () {
                      if (_hasContent) {
                        _showBackConfirmation();
                      } else {
                        Navigator.pop(context);
                      }
                    },
                    child: Icon(
                      Icons.chevron_left,
                      color: colors.textPrimary,
                      size: 28,
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      'Create feedback',
                      style: TextStyle(
                        fontSize: 20,
                        fontWeight: FontWeight.bold,
                        color: colors.textPrimary,
                      ),
                    ),
                  ),
                ],
              ),
            ),

            // Type & Category Buttons
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              child: Row(
                children: [
                  // Feedback Type Button
                  Expanded(
                    child: GestureDetector(
                      onTap: _showFeedbackTypeModal,
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 10,
                        ),
                        decoration: BoxDecoration(
                          color: colors.surface,
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: colors.divider),
                        ),
                        child: Row(
                          children: [
                            Icon(
                              Icons.chat_bubble,
                              color: colors.primary,
                              size: 18,
                            ),
                            const SizedBox(width: 8),
                            Expanded(
                              child: Text(
                                _getFeedbackTypeLabel(),
                                style: TextStyle(
                                  fontSize: 14,
                                  color: _selectedFeedbackType != null
                                      ? colors.textPrimary
                                      : colors.textTertiary,
                                ),
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                            Icon(
                              Icons.arrow_drop_down,
                              color: colors.textTertiary,
                              size: 20,
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),

                  // Service Category Button
                  Expanded(
                    child: GestureDetector(
                      onTap: _showServiceCategoryModal,
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 10,
                        ),
                        decoration: BoxDecoration(
                          color: colors.surface,
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: colors.divider),
                        ),
                        child: Row(
                          children: [
                            Icon(
                              FontAwesomeIcons.handHoldingHeart,
                              color: colors.primary,
                              size: 16,
                            ),
                            const SizedBox(width: 8),
                            Expanded(
                              child: Text(
                                _getServiceCategoryLabel(),
                                style: TextStyle(
                                  fontSize: 14,
                                  color: _selectedServiceCategory != null
                                      ? colors.textPrimary
                                      : colors.textTertiary,
                                ),
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                            Icon(
                              Icons.arrow_drop_down,
                              color: colors.textTertiary,
                              size: 20,
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),

            // Add Photo/Video Area
            Expanded(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: GestureDetector(
                  onTap: _showMediaModal,
                  child: Container(
                    width: double.infinity,
                    decoration: BoxDecoration(
                      color: colors.primary.withOpacity(0.05),
                      borderRadius: BorderRadius.circular(16),
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(Icons.add, color: colors.primary, size: 28),
                        const SizedBox(height: 8),
                        Text(
                          'Add photo / video',
                          style: TextStyle(
                            fontSize: 16,
                            color: colors.primary,
                            fontWeight: FontWeight.w500,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),

            // Location Button
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: GestureDetector(
                onTap: _showLocationModal,
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 12,
                    vertical: 8,
                  ),
                  decoration: BoxDecoration(
                    color: colors.success.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(Icons.location_on, color: colors.success, size: 18),
                      const SizedBox(width: 6),
                      Text(
                        _selectedLocation ?? 'Select location',
                        style: TextStyle(
                          fontSize: 14,
                          color: colors.success,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
            const SizedBox(height: 12),

            // User Info & Caption
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  CircleAvatar(
                    radius: 20,
                    backgroundColor: colors.primary.withOpacity(0.1),
                    child: Icon(Icons.person, color: colors.primary, size: 22),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Text(
                              'shytarsier',
                              style: TextStyle(
                                fontSize: 14,
                                fontWeight: FontWeight.w600,
                                color: colors.textPrimary,
                              ),
                            ),
                            const SizedBox(width: 4),
                            Text(
                              '#0816',
                              style: TextStyle(
                                fontSize: 14,
                                color: colors.textTertiary,
                              ),
                            ),
                          ],
                        ),
                        TextField(
                          controller: _captionController,
                          maxLines: 3,
                          decoration: InputDecoration(
                            hintText: 'Share your experience with us',
                            hintStyle: TextStyle(
                              fontSize: 16,
                              color: colors.textTertiary,
                            ),
                            border: InputBorder.none,
                            contentPadding: EdgeInsets.zero,
                          ),
                          style: TextStyle(
                            fontSize: 16,
                            color: colors.textPrimary,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),

            const Spacer(),

            // Bottom Action Buttons
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  Divider(color: colors.divider, height: 1),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      // Save Draft Button
                      Expanded(
                        child: GestureDetector(
                          onTap: _hasContent ? _showDraftConfirmation : null,
                          child: Container(
                            padding: const EdgeInsets.symmetric(vertical: 14),
                            decoration: BoxDecoration(
                              color: _hasContent
                                  ? colors.primary.withOpacity(0.1)
                                  : colors.divider,
                              borderRadius: BorderRadius.circular(10),
                            ),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                Icon(
                                  Icons.save_outlined,
                                  color: _hasContent
                                      ? colors.primary
                                      : colors.textTertiary,
                                  size: 20,
                                ),
                                const SizedBox(width: 8),
                                Text(
                                  'Save Draft',
                                  style: TextStyle(
                                    fontSize: 16,
                                    fontWeight: FontWeight.w600,
                                    color: _hasContent
                                        ? colors.primary
                                        : colors.textTertiary,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 16),

                      // Post Button
                      Expanded(
                        child: GestureDetector(
                          onTap: _hasContent ? _showPostConfirmation : null,
                          child: Container(
                            padding: const EdgeInsets.symmetric(vertical: 14),
                            decoration: BoxDecoration(
                              color: colors.primary,
                              borderRadius: BorderRadius.circular(10),
                            ),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                const Icon(
                                  Icons.upload,
                                  color: Colors.white,
                                  size: 20,
                                ),
                                const SizedBox(width: 8),
                                const Text(
                                  'Post',
                                  style: TextStyle(
                                    fontSize: 16,
                                    fontWeight: FontWeight.w600,
                                    color: Colors.white,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// ================= FEEDBACK TYPE MODAL =================
class _FeedbackTypeModal extends StatelessWidget {
  final String? selected;
  final ValueChanged<String> onSelect;
  final AppColorScheme colors;

  const _FeedbackTypeModal({
    required this.selected,
    required this.onSelect,
    required this.colors,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: colors.surface,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Header
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Icon(Icons.chat_bubble, color: colors.textPrimary, size: 22),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Select feedback type',
                        style: TextStyle(
                          fontSize: 18,
                          fontWeight: FontWeight.bold,
                          color: colors.textPrimary,
                        ),
                      ),
                      Text(
                        'Select all that applies',
                        style: TextStyle(
                          fontSize: 13,
                          color: colors.textTertiary,
                        ),
                      ),
                    ],
                  ),
                ),
                GestureDetector(
                  onTap: () => Navigator.pop(context),
                  child: Icon(
                    Icons.close,
                    color: colors.textTertiary,
                    size: 24,
                  ),
                ),
              ],
            ),
          ),
          Divider(height: 1, color: colors.divider),

          // Hint
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                const Icon(Icons.lightbulb, color: Colors.amber, size: 18),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    'Post displays the type with the highest importance',
                    style: TextStyle(fontSize: 13, color: colors.textSecondary),
                  ),
                ),
              ],
            ),
          ),

          // Options
          _FeedbackTypeOption(
            label: 'COMPLAINT',
            color: colors.error,
            isSelected: selected == 'COMPLAINT',
            onTap: () => onSelect('COMPLAINT'),
            colors: colors,
          ),
          _FeedbackTypeOption(
            label: 'SUGGESTION',
            color: colors.primary,
            isSelected: selected == 'SUGGESTION',
            onTap: () => onSelect('SUGGESTION'),
            colors: colors,
          ),
          _FeedbackTypeOption(
            label: 'COMPLIMENT',
            color: colors.success,
            isSelected: selected == 'COMPLIMENT',
            onTap: () => onSelect('COMPLIMENT'),
            colors: colors,
          ),

          // Confirm Button
          Padding(
            padding: const EdgeInsets.all(20),
            child: SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () => Navigator.pop(context),
                style: ElevatedButton.styleFrom(
                  backgroundColor: colors.primary,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(10),
                  ),
                ),
                child: const Text(
                  'Confirm',
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
                ),
              ),
            ),
          ),
          const SizedBox(height: 20),
        ],
      ),
    );
  }
}

class _FeedbackTypeOption extends StatelessWidget {
  final String label;
  final Color color;
  final bool isSelected;
  final VoidCallback onTap;
  final AppColorScheme colors;

  const _FeedbackTypeOption({
    required this.label,
    required this.color,
    required this.isSelected,
    required this.onTap,
    required this.colors,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
        child: Row(
          children: [
            Container(
              width: 24,
              height: 24,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(
                  color: isSelected ? colors.primary : colors.textTertiary,
                  width: 2,
                ),
                color: isSelected ? colors.primary : Colors.transparent,
              ),
              child: isSelected
                  ? const Icon(Icons.check, size: 16, color: Colors.white)
                  : null,
            ),
            const SizedBox(width: 16),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              decoration: BoxDecoration(
                color: color,
                borderRadius: BorderRadius.circular(6),
              ),
              child: Text(
                label,
                style: const TextStyle(
                  fontSize: 14,
                  fontWeight: FontWeight.bold,
                  color: Colors.white,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// ================= SERVICE CATEGORY MODAL =================
class _ServiceCategoryModal extends ConsumerWidget {
  final String? selected;
  final ValueChanged<String> onSelect;
  final AppColorScheme colors;

  const _ServiceCategoryModal({
    required this.selected,
    required this.onSelect,
    required this.colors,
  });

  IconData _getCategoryIcon(String name) {
    final lowerName = name.toLowerCase();
    if (lowerName.contains('health')) return FontAwesomeIcons.heartPulse;
    if (lowerName.contains('infrastructure')) return FontAwesomeIcons.building;
    if (lowerName.contains('social') || lowerName.contains('welfare')) {
      return FontAwesomeIcons.handsHoldingChild;
    }
    if (lowerName.contains('environment')) return FontAwesomeIcons.trashCan;
    if (lowerName.contains('education')) return FontAwesomeIcons.bookOpen;
    if (lowerName.contains('agriculture')) return FontAwesomeIcons.tractor;
    if (lowerName.contains('economic')) return FontAwesomeIcons.earthAsia;
    if (lowerName.contains('housing')) return FontAwesomeIcons.house;
    if (lowerName.contains('peace') || lowerName.contains('order')) {
      return FontAwesomeIcons.shieldHalved;
    }
    if (lowerName.contains('tourism')) return FontAwesomeIcons.locationDot;
    if (lowerName.contains('public') || lowerName.contains('facilities')) {
      return FontAwesomeIcons.store;
    }
    if (lowerName.contains('transport')) return FontAwesomeIcons.bus;
    return FontAwesomeIcons.folder;
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final categoriesAsync = ref.watch(serviceCategoriesProvider);

    return Container(
      height: MediaQuery.of(context).size.height * 0.7,
      decoration: BoxDecoration(
        color: colors.surface,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Header
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Icon(
                  FontAwesomeIcons.handHoldingHeart,
                  color: colors.textPrimary,
                  size: 20,
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    'Select service category',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: colors.textPrimary,
                    ),
                  ),
                ),
                GestureDetector(
                  onTap: () => Navigator.pop(context),
                  child: Icon(
                    Icons.close,
                    color: colors.textTertiary,
                    size: 24,
                  ),
                ),
              ],
            ),
          ),
          Divider(height: 1, color: colors.divider),

          // Categories
          Expanded(
            child: categoriesAsync.when(
              loading: () => Center(
                child: CircularProgressIndicator(color: colors.primary),
              ),
              error: (error, stack) => Center(
                child: Text(
                  'Failed to load categories',
                  style: TextStyle(color: colors.error),
                ),
              ),
              data: (categories) => ListView.builder(
                padding: const EdgeInsets.symmetric(vertical: 8),
                itemCount: categories.length,
                itemBuilder: (context, index) {
                  final category = categories[index];
                  return _ServiceCategoryOption(
                    icon: _getCategoryIcon(category.name),
                    label: category.name,
                    description: category.description ?? '',
                    isSelected: selected == category.name,
                    onTap: () => onSelect(category.name),
                    colors: colors,
                  );
                },
              ),
            ),
          ),

          // Confirm Button
          Padding(
            padding: const EdgeInsets.all(20),
            child: SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () => Navigator.pop(context),
                style: ElevatedButton.styleFrom(
                  backgroundColor: colors.primary,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(10),
                  ),
                ),
                child: const Text(
                  'Confirm',
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _ServiceCategoryOption extends StatelessWidget {
  final IconData icon;
  final String label;
  final String description;
  final bool isSelected;
  final VoidCallback onTap;
  final AppColorScheme colors;

  const _ServiceCategoryOption({
    required this.icon,
    required this.label,
    required this.description,
    required this.isSelected,
    required this.onTap,
    required this.colors,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 6,
                    ),
                    decoration: BoxDecoration(
                      color: isSelected
                          ? colors.primary.withOpacity(0.1)
                          : colors.inputBackground,
                      borderRadius: BorderRadius.circular(6),
                      border: isSelected
                          ? Border.all(color: colors.primary, width: 2)
                          : null,
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        FaIcon(
                          icon,
                          size: 14,
                          color: isSelected
                              ? colors.primary
                              : colors.textPrimary,
                        ),
                        const SizedBox(width: 8),
                        Text(
                          label,
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w600,
                            color: isSelected
                                ? colors.primary
                                : colors.textPrimary,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    description,
                    style: TextStyle(fontSize: 12, color: colors.textTertiary),
                  ),
                ],
              ),
            ),
            if (isSelected)
              Container(
                width: 24,
                height: 24,
                decoration: BoxDecoration(
                  color: colors.primary,
                  borderRadius: BorderRadius.circular(6),
                ),
                child: const Icon(Icons.check, size: 16, color: Colors.white),
              ),
          ],
        ),
      ),
    );
  }
}

// ================= LOCATION MODAL =================
class _LocationModal extends ConsumerStatefulWidget {
  final String? selected;
  final ValueChanged<String> onSelect;
  final AppColorScheme colors;

  const _LocationModal({
    required this.selected,
    required this.onSelect,
    required this.colors,
  });

  @override
  ConsumerState<_LocationModal> createState() => _LocationModalState();
}

class _LocationModalState extends ConsumerState<_LocationModal> {
  final TextEditingController _searchController = TextEditingController();
  String _searchQuery = '';

  List<Location> _filterLocations(List<Location> locations) {
    if (_searchQuery.isEmpty) return locations;
    return locations
        .where((l) => l.name.toLowerCase().contains(_searchQuery.toLowerCase()))
        .toList();
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final colors = widget.colors;
    final locationsAsync = ref.watch(locationsProvider);

    return Container(
      height: MediaQuery.of(context).size.height * 0.6,
      decoration: BoxDecoration(
        color: colors.surface,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Column(
        children: [
          // Header
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Icon(Icons.location_on, color: colors.textPrimary, size: 22),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    'Select location',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: colors.textPrimary,
                    ),
                  ),
                ),
                GestureDetector(
                  onTap: () => Navigator.pop(context),
                  child: Icon(
                    Icons.close,
                    color: colors.textTertiary,
                    size: 24,
                  ),
                ),
              ],
            ),
          ),

          // Search Field
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              decoration: BoxDecoration(
                color: colors.inputBackground,
                borderRadius: BorderRadius.circular(10),
              ),
              child: Row(
                children: [
                  Icon(Icons.search, color: colors.textTertiary, size: 20),
                  const SizedBox(width: 12),
                  Expanded(
                    child: TextField(
                      controller: _searchController,
                      decoration: InputDecoration(
                        hintText: 'Search',
                        hintStyle: TextStyle(color: colors.textTertiary),
                        border: InputBorder.none,
                        contentPadding: const EdgeInsets.symmetric(
                          vertical: 12,
                        ),
                      ),
                      onChanged: (value) {
                        setState(() => _searchQuery = value);
                      },
                    ),
                  ),
                ],
              ),
            ),
          ),
          Divider(height: 24, color: colors.divider),

          // Location List
          Expanded(
            child: locationsAsync.when(
              loading: () => const Center(child: CircularProgressIndicator()),
              error: (error, stack) => Center(
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Text(
                    'Error loading locations: $error',
                    style: TextStyle(color: colors.textSecondary),
                    textAlign: TextAlign.center,
                  ),
                ),
              ),
              data: (locations) {
                final filteredLocations = _filterLocations(locations);
                return ListView.builder(
                  padding: const EdgeInsets.symmetric(horizontal: 20),
                  itemCount: filteredLocations.length,
                  itemBuilder: (context, index) {
                    final location = filteredLocations[index];
                    final isSelected = widget.selected == location.name;

                    return GestureDetector(
                      onTap: () => widget.onSelect(location.name),
                      child: Padding(
                        padding: const EdgeInsets.symmetric(vertical: 12),
                        child: Row(
                          children: [
                            Container(
                              width: 24,
                              height: 24,
                              decoration: BoxDecoration(
                                shape: BoxShape.circle,
                                border: Border.all(
                                  color: isSelected
                                      ? colors.primary
                                      : colors.textTertiary,
                                  width: 2,
                                ),
                                color: isSelected
                                    ? colors.primary
                                    : Colors.transparent,
                              ),
                              child: isSelected
                                  ? const Icon(
                                      Icons.check,
                                      size: 16,
                                      color: Colors.white,
                                    )
                                  : null,
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: Text(
                                location.name,
                                style: TextStyle(
                                  fontSize: 15,
                                  color: colors.textPrimary,
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    );
                  },
                );
              },
            ),
          ),

          // Confirm Button
          Padding(
            padding: const EdgeInsets.all(20),
            child: SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () => Navigator.pop(context),
                style: ElevatedButton.styleFrom(
                  backgroundColor: colors.primary,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(10),
                  ),
                ),
                child: const Text(
                  'Confirm',
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

// ================= MEDIA PICKER MODAL =================
class _MediaPickerModal extends StatelessWidget {
  final ValueChanged<String> onSelect;
  final AppColorScheme colors;

  const _MediaPickerModal({required this.onSelect, required this.colors});

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: colors.surface,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Header
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Expanded(
                  child: Text(
                    'Select media',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: colors.textPrimary,
                    ),
                  ),
                ),
                GestureDetector(
                  onTap: () => Navigator.pop(context),
                  child: Icon(
                    Icons.close,
                    color: colors.textTertiary,
                    size: 24,
                  ),
                ),
              ],
            ),
          ),
          Divider(height: 1, color: colors.divider),

          // Options
          Padding(
            padding: const EdgeInsets.all(24),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: [
                _MediaOption(
                  icon: Icons.photo_library_outlined,
                  label: 'Gallery',
                  onTap: () => onSelect('Gallery'),
                  colors: colors,
                ),
                _MediaOption(
                  icon: Icons.camera_alt_outlined,
                  label: 'Camera',
                  onTap: () => onSelect('Camera'),
                  colors: colors,
                ),
                _MediaOption(
                  icon: Icons.folder_outlined,
                  label: 'File Manager',
                  onTap: () => onSelect('File Manager'),
                  colors: colors,
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
        ],
      ),
    );
  }
}

class _MediaOption extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback onTap;
  final AppColorScheme colors;

  const _MediaOption({
    required this.icon,
    required this.label,
    required this.onTap,
    required this.colors,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Column(
        children: [
          Container(
            width: 64,
            height: 64,
            decoration: BoxDecoration(
              color: colors.primary,
              shape: BoxShape.circle,
            ),
            child: Icon(icon, color: Colors.white, size: 28),
          ),
          const SizedBox(height: 8),
          Text(
            label,
            style: TextStyle(
              fontSize: 13,
              fontWeight: FontWeight.w500,
              color: colors.textPrimary,
            ),
          ),
        ],
      ),
    );
  }
}

// ================= CONFIRM DELETE MODAL =================
// ================= DISCARD OR DRAFT MODAL =================
class _DiscardOrDraftModal extends StatelessWidget {
  final VoidCallback onDiscard;
  final VoidCallback onDraft;
  final AppColorScheme colors;

  const _DiscardOrDraftModal({
    required this.onDiscard,
    required this.onDraft,
    required this.colors,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: colors.surface,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Handle bar
          Container(
            margin: const EdgeInsets.only(top: 12),
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: colors.divider,
              borderRadius: BorderRadius.circular(2),
            ),
          ),

          // Header
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Icon(
                  Icons.warning_amber_rounded,
                  color: colors.warning,
                  size: 24,
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    'Unsaved changes',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: colors.textPrimary,
                    ),
                  ),
                ),
                GestureDetector(
                  onTap: () => Navigator.pop(context),
                  child: Icon(
                    Icons.close,
                    color: colors.textTertiary,
                    size: 24,
                  ),
                ),
              ],
            ),
          ),

          // Content
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Text(
              'You have unsaved changes. Would you like to save this as a draft or discard it?',
              style: TextStyle(fontSize: 15, color: colors.textSecondary),
            ),
          ),

          // Buttons
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Expanded(
                  child: GestureDetector(
                    onTap: onDiscard,
                    child: Container(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      decoration: BoxDecoration(
                        color: colors.error.withValues(alpha: 0.1),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Center(
                        child: Text(
                          'Discard',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w600,
                            color: colors.error,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: GestureDetector(
                    onTap: onDraft,
                    child: Container(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      decoration: BoxDecoration(
                        color: colors.primary,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: const Center(
                        child: Text(
                          'Save Draft',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w600,
                            color: Colors.white,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
        ],
      ),
    );
  }
}

// ================= CONFIRM POST MODAL =================
class _ConfirmPostModal extends StatelessWidget {
  final VoidCallback onCancel;
  final VoidCallback onPost;
  final AppColorScheme colors;

  const _ConfirmPostModal({
    required this.onCancel,
    required this.onPost,
    required this.colors,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: colors.surface,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Handle bar
          Container(
            margin: const EdgeInsets.only(top: 12),
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: colors.divider,
              borderRadius: BorderRadius.circular(2),
            ),
          ),

          // Header
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Icon(Icons.upload, color: colors.primary, size: 24),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    'Post feedback',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: colors.textPrimary,
                    ),
                  ),
                ),
                GestureDetector(
                  onTap: onCancel,
                  child: Icon(
                    Icons.close,
                    color: colors.textTertiary,
                    size: 24,
                  ),
                ),
              ],
            ),
          ),

          // Content
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Text(
              'Are you sure you want to post this feedback? It will be visible to the community.',
              style: TextStyle(fontSize: 15, color: colors.textSecondary),
            ),
          ),

          // Buttons
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Expanded(
                  child: GestureDetector(
                    onTap: onCancel,
                    child: Container(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      decoration: BoxDecoration(
                        color: colors.primary.withValues(alpha: 0.1),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Center(
                        child: Text(
                          'Cancel',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w600,
                            color: colors.primary,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: GestureDetector(
                    onTap: onPost,
                    child: Container(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      decoration: BoxDecoration(
                        color: colors.primary,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: const Center(
                        child: Text(
                          'Post',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w600,
                            color: Colors.white,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
        ],
      ),
    );
  }
}

// ================= CONFIRM DRAFT MODAL =================
class _ConfirmDraftModal extends StatelessWidget {
  final VoidCallback onCancel;
  final VoidCallback onSave;
  final AppColorScheme colors;

  const _ConfirmDraftModal({
    required this.onCancel,
    required this.onSave,
    required this.colors,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: colors.surface,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Handle bar
          Container(
            margin: const EdgeInsets.only(top: 12),
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: colors.divider,
              borderRadius: BorderRadius.circular(2),
            ),
          ),

          // Header
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Icon(Icons.save_outlined, color: colors.primary, size: 24),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    'Save as draft',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: colors.textPrimary,
                    ),
                  ),
                ),
                GestureDetector(
                  onTap: onCancel,
                  child: Icon(
                    Icons.close,
                    color: colors.textTertiary,
                    size: 24,
                  ),
                ),
              ],
            ),
          ),

          // Content
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Text(
              'Your feedback will be saved as a draft. You can continue editing it later.',
              style: TextStyle(fontSize: 15, color: colors.textSecondary),
            ),
          ),

          // Buttons
          Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                Expanded(
                  child: GestureDetector(
                    onTap: onCancel,
                    child: Container(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      decoration: BoxDecoration(
                        color: colors.primary.withValues(alpha: 0.1),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Center(
                        child: Text(
                          'Cancel',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w600,
                            color: colors.primary,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: GestureDetector(
                    onTap: onSave,
                    child: Container(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      decoration: BoxDecoration(
                        color: colors.primary,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: const Center(
                        child: Text(
                          'Save Draft',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w600,
                            color: Colors.white,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
        ],
      ),
    );
  }
}
