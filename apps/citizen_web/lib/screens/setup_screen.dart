import 'package:citisense_core/citisense_core.dart';
import 'package:citizen_web/widgets/citisense_button.dart';
import 'package:citizen_web/widgets/citisense_text_field.dart';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'dart:async';
import 'main_screen.dart';

class SetupScreen extends StatefulWidget {
  const SetupScreen({super.key});

  @override
  State<SetupScreen> createState() => _SetupScreenState();
}

class _SetupScreenState extends State<SetupScreen> {
  final _usernameController = TextEditingController();
  String _selectedAvatar = 'avatar_1.png';
  int? _citizenId;
  bool _isLoading = false;
  bool _isCheckingUsername = false;
  
  // Validation states
  String? _validationMessage;
  bool _isValid = false;
  Timer? _debounce;

  final List<String> _avatars = [
    'avatar_1.png', 'avatar_2.png', 'avatar_3.png',
    'avatar_4.png', 'avatar_5.png', 'avatar_6.png'
  ];

  // Username validation regex: letters and underscores only
  final RegExp _usernameRegex = RegExp(r'^[a-zA-Z_]+$');

  @override
  void initState() {
    super.initState();
    _fetchNextCitizenId();
    _usernameController.addListener(_onUsernameChanged);
  }

  @override
  void dispose() {
    _usernameController.removeListener(_onUsernameChanged);
    _usernameController.dispose();
    _debounce?.cancel();
    super.dispose();
  }

  void _onUsernameChanged() {
    if (_debounce?.isActive ?? false) _debounce!.cancel();
    
    final username = _usernameController.text;
    
    // Immediate local validation (no delay)
    if (username.isEmpty) {
      setState(() {
        _validationMessage = null;
        _isValid = false;
        _isCheckingUsername = false;
      });
      return;
    }
    
    if (username.length < 3) {
      setState(() {
        _validationMessage = "Username must be at least 3 characters";
        _isValid = false;
        _isCheckingUsername = false;
      });
      return;
    }
    
    if (!_usernameRegex.hasMatch(username)) {
      setState(() {
        _validationMessage = "Letters and underscores only please";
        _isValid = false;
        _isCheckingUsername = false;
      });
      return;
    }
    
    // Local validation passed - show checking state and debounce network call
    setState(() {
      _validationMessage = null;
      _isValid = false;
      _isCheckingUsername = true;
    });
    
    _debounce = Timer(const Duration(milliseconds: 400), () {
      _checkUsernameAvailability();
    });
  }

  Future<void> _fetchNextCitizenId() async {
    try {
      final response = await SupabaseService.client
          .from('profiles')
          .select('citizen_id')
          .order('citizen_id', ascending: false)
          .limit(1);

      if (response.isNotEmpty) {
        setState(() {
          _citizenId = (response[0]['citizen_id'] as int) + 1;
        });
      } else {
        setState(() {
          _citizenId = 1; // First user
        });
      }
    } catch (e) {
      setState(() {
        _citizenId = 1; // Fallback
      });
    }
  }

  Future<void> _checkUsernameAvailability() async {
    final username = _usernameController.text.trim().toLowerCase();
    
    try {
      final response = await SupabaseService.client
          .from('profiles')
          .select('username')
          .eq('username', username)
          .limit(1);

      setState(() {
        _isCheckingUsername = false;
        if (response.isEmpty) {
          _validationMessage = "We're ready to know you!";
          _isValid = true;
        } else {
          _validationMessage = "Username is already taken";
          _isValid = false;
        }
      });
    } catch (e) {
      setState(() {
        _isCheckingUsername = false;
        _validationMessage = "We're ready to know you!"; // Assume available if check fails
        _isValid = true;
      });
    }
  }

  Future<void> _handleSaveProfile() async {
    final username = _usernameController.text.trim().toLowerCase();
    
    if (!_isValid) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(_validationMessage ?? 'Please fix username issues'), backgroundColor: Colors.red),
      );
      return;
    }

    setState(() => _isLoading = true);

    try {
      final userId = SupabaseService.client.auth.currentUser?.id;
      if (userId == null) throw 'User not authenticated. Please try logging in again.';

      await SupabaseService.client.from('profiles').insert({
        'id': userId,
        'avatar': _selectedAvatar,
        'username': username,
        'citizen_id': _citizenId,
      });

      if (mounted) {
        Navigator.of(context).pushReplacement(
          MaterialPageRoute(builder: (_) => const MainScreen()),
        );
      }
    } catch (e) {
      if (mounted) {
        String message = _getSetupErrorMessage(e.toString());
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(message), backgroundColor: Colors.red),
        );
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  String _getSetupErrorMessage(String error) {
    if (error.contains('not authenticated')) {
      return 'Session expired. Please log in and try again.';
    }
    if (error.contains('duplicate') || error.contains('unique')) {
      return 'Username is already taken. Please choose another.';
    }
    if (error.contains('network')) {
      return 'Connection error. Please check your internet.';
    }
    return 'Unable to save profile. Please try again.';
  }

  @override
  Widget build(BuildContext context) {
    final formattedCitizenId = _citizenId != null ? '#${_citizenId.toString().padLeft(4, '0')}' : '...';

    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(32.0),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 520),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  // Title
                  Center(
                    child: Text(
                      "Let's setup your account!",
                      style: GoogleFonts.inter(fontSize: 28, fontWeight: FontWeight.w700, color: const Color(0xFF4A72FF)),
                    ),
                  ),
                  const SizedBox(height: 8),
                  Center(
                    child: Text(
                      "Just two more things — to help others recognize you in the community",
                      textAlign: TextAlign.center,
                      style: GoogleFonts.inter(fontSize: 14, color: Colors.grey.shade600),
                    ),
                  ),
                  const SizedBox(height: 48),

                  // Avatar Section
                  Text("Select avatar", style: GoogleFonts.inter(fontWeight: FontWeight.w700, color: Colors.black87)),
                  const SizedBox(height: 16),
                  
                  // Card containing all 6 avatars
                  Card(
                    elevation: 2,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 20),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                        children: _avatars.map((avatar) {
                          final isSelected = _selectedAvatar == avatar;
                          return GestureDetector(
                            onTap: () => setState(() => _selectedAvatar = avatar),
                            child: Container(
                              padding: const EdgeInsets.all(3),
                              decoration: BoxDecoration(
                                shape: BoxShape.circle,
                                border: isSelected
                                    ? Border.all(color: Colors.green, width: 3)
                                    : Border.all(color: Colors.transparent, width: 3),
                              ),
                              child: CircleAvatar(
                                radius: 32,
                                backgroundColor: Colors.grey.shade200,
                                // backgroundImage: AssetImage('assets/images/$avatar'), // Uncomment when assets exist
                                child: const Icon(Icons.person, size: 28, color: Colors.grey),
                              ),
                            ),
                          );
                        }).toList(),
                      ),
                    ),
                  ),

                  const SizedBox(height: 32),

                  // Username Section
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text("Choose your username", style: GoogleFonts.inter(fontWeight: FontWeight.w700, color: Colors.black87)),
                      Text("Citi ID", style: GoogleFonts.inter(fontWeight: FontWeight.w700, color: Colors.grey.shade600)),
                    ],
                  ),
                  const SizedBox(height: 8),

                  Row(
                    crossAxisAlignment: CrossAxisAlignment.center,
                    children: [
                      Expanded(
                        child: CitisenseTextField(
                          controller: _usernameController,
                          hintText: 'Enter username',
                        ),
                      ),
                      const SizedBox(width: 12),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
                        decoration: BoxDecoration(
                          color: Colors.grey.shade200,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Text(
                          formattedCitizenId,
                          style: GoogleFonts.inter(fontWeight: FontWeight.w600, color: Colors.grey.shade600),
                        ),
                      ),
                    ],
                  ),
                  
                  // Validation message row
                  const SizedBox(height: 8),
                  _buildValidationRow(),

                  const SizedBox(height: 16),
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Icon(Icons.lightbulb, color: Colors.amber, size: 16),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          "You can update these anytime in profile tab, except for Citi ID.",
                          style: GoogleFonts.inter(fontSize: 12, color: Colors.grey.shade600),
                        ),
                      ),
                    ],
                  ),

                  const SizedBox(height: 48),
                  CitisenseButton(
                    text: 'Get started',
                    onPressed: _handleSaveProfile,
                    isLoading: _isLoading,
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildValidationRow() {
    if (_isCheckingUsername) {
      return Row(
        children: [
          const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2)),
          const SizedBox(width: 8),
          Text("Checking availability...", style: GoogleFonts.inter(fontSize: 12, color: Colors.grey)),
        ],
      );
    }
    
    if (_validationMessage != null) {
      return Row(
        children: [
          Icon(
            _isValid ? Icons.check_circle : Icons.cancel,
            size: 16,
            color: _isValid ? Colors.green : Colors.red,
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Text(
              _validationMessage!,
              style: GoogleFonts.inter(fontSize: 12, color: _isValid ? Colors.green : Colors.red),
            ),
          ),
        ],
      );
    }
    
    return const SizedBox.shrink();
  }
}
