import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:citisense/theme/app_colors.dart';

enum FeedbackModalView {
  main,
  feedbackType,
  serviceCategory,
  location,
}

class CreateFeedbackModal extends ConsumerStatefulWidget {
  final FeedbackModalView initialView;
  final bool autoPickPhoto;

  const CreateFeedbackModal({
    super.key, 
    this.initialView = FeedbackModalView.main,
    this.autoPickPhoto = false,
  });

  @override
  ConsumerState<CreateFeedbackModal> createState() => _CreateFeedbackModalState();
}

class _CreateFeedbackModalState extends ConsumerState<CreateFeedbackModal> {
  late FeedbackModalView _currentView;

  // Selections
  String? _selectedFeedbackType;
  String? _selectedServiceCategory;
  String? _selectedLocation;
  String _locationSearch = "";
  
  // Text controller for the feedback input
  final TextEditingController _captionController = TextEditingController();
  
  // Check if there's any content to discard
  bool get _hasContent {
    return _captionController.text.trim().isNotEmpty ||
        _selectedFeedbackType != null ||
        _selectedServiceCategory != null ||
        _selectedLocation != null;
  }
  // Full Urdaneta City Barangays
  final List<String> _locations = [
    "Pick location", "My location", "City Hall", "Anonas", "Bactad East", "Bayaoas", "Bolaoen", "Cabaruan", "Cabuloan", "Camanang", 
    "Camantiles", "Casantaan", "Catablan", "Cayambanan", "Consolacion", "Dilan-Paurido", "Dr. Pedro T. Orata", "Labit Proper", 
    "Labit West", "Mabanogbog", "Macalong", "Nancalobazaar", "Nancamaliran East", "Nancamaliran West", "Nancayasan", "Oltama", 
    "Palina East", "Palina West", "Pedro T. Orata", "Pinmaludpod", "Poblacion", "San Jose", "San Vicente", "Santa Lucia", 
    "Santo Domingo", "Sugcong", "Tipaso", "Tulong"
  ];

  List<String> get _filteredLocations {
    if (_locationSearch.trim().isEmpty) return _locations;
    final q = _locationSearch.trim().toLowerCase();
    return _locations.where((loc) => loc.toLowerCase().contains(q)).toList();
  }

  @override
  void initState() {
    super.initState();
    _currentView = widget.initialView;
    if (widget.autoPickPhoto) {
      // Defer the pick photo action until after build
      WidgetsBinding.instance.addPostFrameCallback((_) {
        _simulatePickPhoto();
      });
    }
  }

  @override
  void dispose() {
    _captionController.dispose();
    super.dispose();
  }

  void _navigateTo(FeedbackModalView view) {
    setState(() {
      _currentView = view;
    });
  }

  void _simulatePickPhoto() {
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text("Opens File/Photo Picker...")),
    );
  }

  void _showConfirmationDialog({
    required String title, 
    required String content, 
    required VoidCallback onConfirm,
    String confirmText = "Confirm",
    bool isPost = false,
    String? actionMessage,
  }) {
    final colors = ref.read(appColorsProvider);
    showDialog(
      context: context,
      builder: (ctx) => Dialog(
        backgroundColor: Colors.transparent,
        insetPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
        child: Container(
          width: 400,
          decoration: BoxDecoration(
            color: colors.card,
            borderRadius: BorderRadius.circular(16),
             boxShadow: [
              BoxShadow(
                color: colors.shadow,
                blurRadius: 10,
                offset: const Offset(0, 4),
              ),
            ],
          ),
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(title, style: AppFonts.heading3(color: colors.textPrimary)),
                const SizedBox(height: 16),
                Text(content, style: AppFonts.bodyMedium(color: colors.textSecondary), textAlign: TextAlign.center),
                const SizedBox(height: 24),
                Row(
                  children: [
                    Expanded(
                      child: TextButton(
                        onPressed: () => Navigator.of(ctx).pop(),
                        style: TextButton.styleFrom(
                          backgroundColor: colors.primary.withValues(alpha: 0.1),
                          foregroundColor: colors.primary,
                          padding: const EdgeInsets.symmetric(vertical: 16),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                          textStyle: AppFonts.bodyMedium(color: colors.primary),
                        ),
                        child: const Text("Cancel"),
                      ),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: TextButton(
                        style: TextButton.styleFrom(
                          backgroundColor: colors.accent,
                          foregroundColor: Colors.white,
                          padding: const EdgeInsets.symmetric(vertical: 16),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                          textStyle: AppFonts.bodyMedium(color: Colors.white),
                        ),
                        onPressed: () async {
                          Navigator.of(ctx).pop();
                          // Use rootNavigator to close the modal, like post
                          Navigator.of(context, rootNavigator: true).pop();
                          await Future.delayed(const Duration(milliseconds: 100));
                          _showFloatingConfirmation(actionMessage ?? "Action completed");
                          onConfirm();
                        },
                        child: Text(confirmText, style: const TextStyle(color: Colors.white)),
                      ),
                    ),
                  ],
                )
              ],
            ),
          ),
        ),
      ),
    );
  }

  void _showFloatingConfirmation(String message) {
    final colors = ref.read(appColorsProvider);
    final overlay = Overlay.of(context);
    late OverlayEntry entry;
    entry = OverlayEntry(
      builder: (context) => _FloatingConfirmationCard(
        message: message,
        onFinish: () => entry.remove(),
        colors: colors,
      ),
    );
    overlay.insert(entry);
  }

  void _handleDiscard(VoidCallback action) {
    _showConfirmationDialog(
      title: "Discard changes?",
      content: "Your thoughts will vanish into the void... Are you sure? 🌀",
      onConfirm: action,
      confirmText: "Discard",
      actionMessage: "The feedback has been discarded",
    );
  }

  void _handleDraft() {
   _showConfirmationDialog(
      title: "Save Draft",
      content: "We'll keep your thoughts safe for later! 📝",
      onConfirm: () {},
      confirmText: "Save",
      actionMessage: "The feedback has been saved as draft",
    );
  }
  
  void _handlePost() {
    _showConfirmationDialog(
      title: "Post Feedback",
      content: "Ready to share your voice with the community? 🎉",
      onConfirm: () {},
      confirmText: "Post",
      isPost: true,
      actionMessage: "The feedback has been posted",
    );
  }
  
  void _handleCloseVariant() {
    if (_hasContent) {
      _handleDiscard(() {});
    } else {
      Navigator.of(context, rootNavigator: true).pop();
    }
  }

  @override
  Widget build(BuildContext context) {
    final colors = ref.watch(appColorsProvider);
    
    return Dialog(
      backgroundColor: Colors.transparent,
      insetPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
      child: Container(
        width: 600,
        height: 500,
        decoration: BoxDecoration(
          color: colors.card,
          borderRadius: BorderRadius.circular(16),
          boxShadow: [
            BoxShadow(
              color: colors.shadow,
              blurRadius: 10,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        child: ClipRRect(
          borderRadius: BorderRadius.circular(16),
          child: AnimatedSwitcher(
            duration: const Duration(milliseconds: 300),
            transitionBuilder: (Widget child, Animation<double> animation) {
              final inAnimation = Tween<Offset>(
                begin: const Offset(1.0, 0.0),
                end: Offset.zero,
              ).animate(animation);
              
              final outAnimation = Tween<Offset>(
                begin: const Offset(-1.0, 0.0),
                end: Offset.zero,
              ).animate(animation);

              if (child.key == ValueKey(_currentView)) {
                return SlideTransition(position: inAnimation, child: child);
              } else {
                 return SlideTransition(position: outAnimation, child: child);
              }
            },
            child: _buildCurrentView(),
          ),
        ),
      ),
    );
  }

  Widget _buildCurrentView() {
    final colors = ref.watch(appColorsProvider);
    
    switch (_currentView) {
      case FeedbackModalView.main:
        return _buildMainView();
      case FeedbackModalView.feedbackType:
        return _FeedbackTypeSelector(
          onBack: () => _navigateTo(FeedbackModalView.main),
          onClose: _handleCloseVariant,
          onSelect: (val) => setState(() => _selectedFeedbackType = _selectedFeedbackType == val ? null : val),
          selected: _selectedFeedbackType,
          colors: colors,
        );
      case FeedbackModalView.serviceCategory:
        return _ServiceCategorySelector(
           onBack: () => _navigateTo(FeedbackModalView.main),
           onClose: _handleCloseVariant,
           onSelect: (val) => setState(() => _selectedServiceCategory = _selectedServiceCategory == val ? null : val),
          selected: _selectedServiceCategory,
          colors: colors,
        );
      case FeedbackModalView.location:
        return _LocationSelector(
           locations: _filteredLocations,
           onBack: () => _navigateTo(FeedbackModalView.main),
           onClose: _handleCloseVariant,
           onSelect: (val) => setState(() => _selectedLocation = _selectedLocation == val ? null : val),
           selected: _selectedLocation,
           onSearch: (q) => setState(() => _locationSearch = q),
           colors: colors,
        );
    }
  }

  // ================= MAIN VIEW =================
  Widget _buildMainView() {
    final colors = ref.watch(appColorsProvider);
    
    return KeyedSubtree(
      key: const ValueKey(FeedbackModalView.main),
      child: Column(
        children: [
          // Header
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const SizedBox(width: 18),
                Text("Create feedback", style: AppFonts.heading3(color: colors.textPrimary)),
                GestureDetector(
                  onTap: _handleCloseVariant,
                  child: FaIcon(FontAwesomeIcons.xmark, color: colors.textTertiary, size: 20),
                ),
              ],
            ),
          ),
          Divider(height: 1, color: colors.divider),
          
          // Body - Text Area
          Expanded(
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: TextField(
                controller: _captionController,
                maxLines: null,
                expands: true,
                textAlignVertical: TextAlignVertical.top,
                decoration: InputDecoration(
                  hintText: "Share your experience with us",
                  hintStyle: AppFonts.bodyMedium(color: colors.textHint),
                  border: InputBorder.none,
                  contentPadding: EdgeInsets.zero,
                ),
                style: AppFonts.bodyMedium(color: colors.textPrimary),
              ),
            ),
          ),

          // Footer Section
          Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              children: [
                // Add + Icons Row
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                  decoration: BoxDecoration(
                    border: Border.all(color: colors.divider),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Row(
                    children: [
                      Text("+ Add", style: AppFonts.heading3(color: colors.textPrimary)),
                      const Spacer(),
                      _actionIcon(Icons.image, colors.success, onTap: _simulatePickPhoto),
                      const SizedBox(width: 16),
                      _actionIcon(Icons.location_on, colors.error, onTap: () => _navigateTo(FeedbackModalView.location)),
                      const SizedBox(width: 16),
                      _actionIcon(FontAwesomeIcons.bullhorn, colors.amber, onTap: () => _navigateTo(FeedbackModalView.feedbackType)),
                      const SizedBox(width: 16),
                      _actionIcon(Icons.grid_view_rounded, colors.primary, onTap: () => _navigateTo(FeedbackModalView.serviceCategory)),
                    ],
                  ),
                ),
                
                const SizedBox(height: 20),

                // Action Buttons
                Row(
                  children: [
                    Expanded(
                      child: TextButton.icon(
                        onPressed: _handleDraft,
                        icon: Icon(Icons.edit, size: 16, color: colors.primary),
                        label: const Text("Drafts"),
                        style: TextButton.styleFrom(
                          backgroundColor: colors.primary.withValues(alpha: 0.1),
                          foregroundColor: colors.primary,
                          padding: const EdgeInsets.symmetric(vertical: 16),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                          textStyle: AppFonts.bodyMedium(color: colors.primary),
                        ),
                      ),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: TextButton.icon(
                        onPressed: _handlePost,
                        icon: const Icon(Icons.upload, size: 16, color: Colors.white),
                        label: const Text("Post"),
                        style: TextButton.styleFrom(
                          backgroundColor: colors.accent,
                          foregroundColor: Colors.white,
                          padding: const EdgeInsets.symmetric(vertical: 16),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                          textStyle: AppFonts.bodyMedium(color: Colors.white),
                        ),
                      ),
                    ),
                  ],
                )
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _actionIcon(IconData icon, Color color, {VoidCallback? onTap}) {
    return GestureDetector(
      onTap: onTap,
      child: MouseRegion(
        cursor: SystemMouseCursors.click,
        child: Icon(icon, color: color, size: 20),
      ),
    );
  }
}

// ================= FEEDBACK TYPE SCREEN =================
class _FeedbackTypeSelector extends StatelessWidget {
  final VoidCallback onBack;
  final VoidCallback onClose;
  final ValueChanged<String> onSelect;
  final String? selected;
  final AppColorScheme colors;

  const _FeedbackTypeSelector({required this.onBack, required this.onClose, required this.onSelect, this.selected, required this.colors});

  @override
  Widget build(BuildContext context) {
    return KeyedSubtree(
      key: const ValueKey(FeedbackModalView.feedbackType),
      child: Column(
        children: [
          _Header(title: "Select feedback type", onBack: onBack, onClose: onClose, colors: colors),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                Text("Select all that applies.\nPost displays the type with the highest importance.", 
                  style: AppFonts.bodySmall(color: colors.textSecondary)),
                const SizedBox(height: 20),
                _OptionItem(
                  label: "COMPLAINT", 
                  color: colors.error, 
                  isSelected: selected == "COMPLAINT",
                  onTap: () => onSelect("COMPLAINT"),
                  colors: colors,
                ),
                _OptionItem(
                  label: "SUGGESTION", 
                  color: colors.primary, 
                  isSelected: selected == "SUGGESTION",
                  onTap: () => onSelect("SUGGESTION"),
                  colors: colors,
                ),
                _OptionItem(
                  label: "COMPLIMENT", 
                  color: colors.success, 
                  isSelected: selected == "COMPLIMENT",
                  onTap: () => onSelect("COMPLIMENT"),
                  colors: colors,
                ),
              ],
            ),
          )
        ],
      ),
    );
  }
}

class _OptionItem extends StatelessWidget {
  final String label;
  final Color color;
  final bool isSelected;
  final VoidCallback onTap;
  final AppColorScheme colors;

  const _OptionItem({required this.label, required this.color, required this.isSelected, required this.onTap, required this.colors});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(8),
        child: Row(
          children: [
            Container(
              width: 24, height: 24,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(color: isSelected ? colors.primary : colors.textTertiary),
                color: isSelected ? colors.primary : Colors.transparent,
              ),
              child: isSelected ? const Icon(Icons.check, size: 16, color: Colors.white) : null,
            ),
            const SizedBox(width: 12),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: BoxDecoration(
                color: color,
                borderRadius: BorderRadius.circular(4),
              ),
              child: Text(label, style: AppFonts.button(color: Colors.white).copyWith(fontSize: 14)),
            )
          ],
        ),
      ),
    );
  }
}

// ================= SERVICE CATEGORY SCREEN =================
class _ServiceCategorySelector extends StatelessWidget {
  final VoidCallback onBack;
  final VoidCallback onClose;
  final ValueChanged<String> onSelect;
  final String? selected;
  final AppColorScheme colors;

  const _ServiceCategorySelector({required this.onBack, required this.onClose, required this.onSelect, this.selected, required this.colors});

  @override
  Widget build(BuildContext context) {
    final categories = [
      {"icon": FontAwesomeIcons.heartPulse, "label": "Health", "color": colors.primary},
      {"icon": FontAwesomeIcons.earthAsia, "label": "Economic Services", "color": colors.textTertiary},
      {"icon": FontAwesomeIcons.building, "label": "Infrastructure", "color": colors.textTertiary},
      {"icon": FontAwesomeIcons.tractor, "label": "Agriculture", "color": colors.textTertiary},
      {"icon": FontAwesomeIcons.handsHoldingChild, "label": "Social Welfare", "color": colors.textTertiary},
      {"icon": FontAwesomeIcons.bookOpen, "label": "Education", "color": colors.textTertiary},
      {"icon": FontAwesomeIcons.trashCan, "label": "Environment", "color": colors.textTertiary},
      {"icon": FontAwesomeIcons.house, "label": "Housing", "color": colors.textTertiary},
      {"icon": FontAwesomeIcons.shieldHalved, "label": "Peace and Order", "color": colors.textTertiary},
      {"icon": FontAwesomeIcons.locationDot, "label": "Tourism", "color": colors.textTertiary},
      {"icon": FontAwesomeIcons.store, "label": "Public Facilities", "color": colors.textTertiary},
      {"icon": FontAwesomeIcons.bus, "label": "Transportation", "color": colors.textTertiary},
    ];

    return KeyedSubtree(
      key: const ValueKey(FeedbackModalView.serviceCategory),
      child: Column(
        children: [
          _Header(title: "Select service category", onBack: onBack, onClose: onClose, colors: colors),
          Expanded(
            child: GridView.builder(
              padding: const EdgeInsets.all(20),
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                childAspectRatio: 5.5, // More compact height
                crossAxisSpacing: 20, // Equal spacing to margin
                mainAxisSpacing: 20,  // Equal spacing to margin
              ),
              itemCount: categories.length,
              itemBuilder: (context, index) {
                final cat = categories[index];
                final isSelected = selected == cat["label"];
                // Outline only for selected state as requested
                final border = isSelected ? Border.all(color: colors.primary, width: 2) : null;
                final bg = colors.inputBackground;
                final fg = colors.textPrimary;
                
                return InkWell(
                  onTap: () => onSelect(cat["label"] as String),
                  borderRadius: BorderRadius.circular(8),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6), // Reduce vertical padding
                    decoration: BoxDecoration(
                      color: bg,
                      border: border,
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Row(
                      children: [
                        FaIcon(cat["icon"] as IconData, size: 16, color: fg),
                        const SizedBox(width: 8),
                        Expanded(child: Text(cat["label"] as String, style: AppFonts.caption(color: fg).copyWith(fontWeight: FontWeight.w700, fontSize: 13))),
                      ],
                    ),
                  ),
                );
              },
            ),
          )
        ],
      ),
    );
  }
}

// ================= LOCATION SCREEN =================
class _LocationSelector extends StatelessWidget {
  final VoidCallback onBack;
  final VoidCallback onClose;
  final ValueChanged<String> onSelect;
  final String? selected;
  final List<String> locations;
  final ValueChanged<String>? onSearch;
  final AppColorScheme colors;

  const _LocationSelector({
    required this.locations,
    required this.onBack, 
    required this.onClose,
    required this.onSelect, 
    this.selected,
    this.onSearch,
    required this.colors,
  });

  @override
  Widget build(BuildContext context) {
    return KeyedSubtree(
      key: const ValueKey(FeedbackModalView.location),
      child: Column(
        children: [
          _Header(title: "Select location", onBack: onBack, onClose: onClose, colors: colors),
          Padding(
            padding: const EdgeInsets.all(16),
            child: TextField(
              decoration: InputDecoration(
                hintText: "Search",
                hintStyle: AppFonts.bodySmall(color: colors.textHint),
                prefixIcon: Icon(Icons.search, size: 20, color: colors.textTertiary),
                filled: true,
                fillColor: colors.inputBackground,
                border: OutlineInputBorder(borderRadius: BorderRadius.circular(8), borderSide: BorderSide.none),
                contentPadding: const EdgeInsets.symmetric(vertical: 0),
              ),
              style: AppFonts.bodySmall(color: colors.textPrimary),
              onChanged: onSearch,
            ),
          ),
          Expanded(
            child: ListView.separated(
              itemCount: locations.length,
              separatorBuilder: (context, index) => const SizedBox(height: 16),
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 0),
              itemBuilder: (context, index) {
                final loc = locations[index];
                final isSelected = selected == loc;
                return InkWell(
                  onTap: () => onSelect(loc),
                  child: Row(
                    children: [
                      Container(
                        width: 24, height: 24,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          border: Border.all(color: isSelected ? colors.primary : colors.textTertiary),
                          color: isSelected ? colors.primary : Colors.transparent,
                        ),
                        child: isSelected ? const Icon(Icons.check, size: 16, color: Colors.white) : null,
                      ),
                      const SizedBox(width: 12),
                      Text(loc, style: AppFonts.bodyMedium(color: colors.textPrimary)),
                    ],
                  ),
                );
              },
            ),
          )
        ],
      ),
    );
  }
}

class _Header extends StatelessWidget {
  final String title;
  final VoidCallback onBack;
  final VoidCallback? onClose;
  final AppColorScheme colors;

  const _Header({required this.title, required this.onBack, this.onClose, required this.colors});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
          child: Row(
            children: [
              GestureDetector(
                onTap: onBack,
                child: Icon(Icons.chevron_left, color: colors.textTertiary, size: 24),
              ),
              Expanded(
                child: Center(child: Text(title, style: AppFonts.heading3(color: colors.textPrimary))),
              ),
              if (onClose != null) 
                GestureDetector(
                  onTap: onClose,
                  child: FaIcon(FontAwesomeIcons.xmark, color: colors.textTertiary, size: 20),
                )
              else 
                const SizedBox(width: 24), // Balance the chevron if no close icon
            ],
          ),
        ),
        Divider(height: 1, color: colors.divider),
      ],
    );
  }
}

// Floating confirmation card with slide up from bottom animation
class _FloatingConfirmationCard extends StatefulWidget {
  final String message;
  final VoidCallback onFinish;
  final AppColorScheme colors;
  const _FloatingConfirmationCard({required this.message, required this.onFinish, required this.colors});

  @override
  State<_FloatingConfirmationCard> createState() => _FloatingConfirmationCardState();
}

class _FloatingConfirmationCardState extends State<_FloatingConfirmationCard> with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _fade;
  late Animation<Offset> _slideUp;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this, duration: const Duration(milliseconds: 400));
    _fade = CurvedAnimation(parent: _controller, curve: Curves.easeOut);
    _slideUp = Tween<Offset>(begin: const Offset(0, 0.5), end: Offset.zero).animate(_fade);
    _controller.forward();
    Future.delayed(const Duration(seconds: 2), () async {
      await _controller.reverse();
      widget.onFinish();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final colors = widget.colors;
    
    return Positioned(
      bottom: 32,
      right: 32,
      child: SlideTransition(
        position: _slideUp,
        child: FadeTransition(
          opacity: _fade,
          child: Material(
            color: Colors.transparent,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
              decoration: BoxDecoration(
                color: colors.card,
                borderRadius: BorderRadius.circular(12),
                boxShadow: [
                  BoxShadow(
                    color: colors.shadow,
                    blurRadius: 16,
                    offset: const Offset(0, 8),
                  ),
                ],
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    decoration: BoxDecoration(
                      color: colors.success,
                      shape: BoxShape.circle,
                    ),
                    padding: const EdgeInsets.all(6),
                    child: const Icon(Icons.check, color: Colors.white, size: 20),
                  ),
                  const SizedBox(width: 12),
                  Text(widget.message, style: AppFonts.bodyMedium(color: colors.textPrimary)),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
