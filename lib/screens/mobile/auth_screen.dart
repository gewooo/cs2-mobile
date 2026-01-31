import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/providers/app_providers.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:citisense/screens/web/main_screen.dart';
import 'setup_screen.dart';
import 'forgot_password_screen.dart';

enum AuthMode { login, register }

class AuthScreen extends ConsumerStatefulWidget {
  final AuthMode initialMode;

  const AuthScreen({super.key, this.initialMode = AuthMode.login});

  @override
  ConsumerState<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends ConsumerState<AuthScreen> {
  late AuthMode _authMode;
  bool _isLoading = false;
  bool _rememberMe = false;
  bool _obscurePassword = true;
  bool _obscureConfirmPassword = true;

  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _confirmPasswordController = TextEditingController();

  static const Color primaryBlue = Color(0xFF2A78FF);
  static const Color inputFillColor = Color(0xFFE8F1FF);
  static const Color textGrey = Color(0xFF6B7280);

  @override
  void initState() {
    super.initState();
    _authMode = widget.initialMode;
  }

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    _confirmPasswordController.dispose();
    super.dispose();
  }

  void _switchAuthMode(AuthMode mode) {
    setState(() {
      _authMode = mode;
      _emailController.clear();
      _passwordController.clear();
      _confirmPasswordController.clear();
    });
  }

  Future<void> _handleLogin() async {
    setState(() => _isLoading = true);
    final email = _emailController.text.trim();
    final password = _passwordController.text;

    if (email.isEmpty || password.isEmpty) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Please enter email and password.'),
            backgroundColor: Colors.red,
          ),
        );
        setState(() => _isLoading = false);
      }
      return;
    }

    try {
      await ref
          .read(signInControllerProvider.notifier)
          .signInWithEmail(email, password);
      if (mounted) {
        setState(() => _isLoading = false);
        Navigator.of(context).pushReplacement(
          MaterialPageRoute(builder: (_) => const MainScreen()),
        );
      }
    } catch (e) {
      if (mounted) {
        setState(() => _isLoading = false);
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Login failed: $e'),
            backgroundColor: Colors.red,
          ),
        );
      }
    }
  }

  Future<void> _handleRegister() async {
    setState(() => _isLoading = true);
    final email = _emailController.text.trim();
    final password = _passwordController.text;
    final confirmPassword = _confirmPasswordController.text;

    if (email.isEmpty || password.isEmpty) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Please enter email and password.'),
            backgroundColor: Colors.red,
          ),
        );
        setState(() => _isLoading = false);
      }
      return;
    }

    if (password != confirmPassword) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Passwords do not match.'),
            backgroundColor: Colors.red,
          ),
        );
        setState(() => _isLoading = false);
      }
      return;
    }

    try {
      await ref
          .read(signUpControllerProvider.notifier)
          .signUpWithEmail(email, password);
      if (mounted) {
        setState(() => _isLoading = false);
        Navigator.of(context).pushReplacement(
          MaterialPageRoute(builder: (_) => const SetupScreen()),
        );
      }
    } catch (e) {
      if (mounted) {
        setState(() => _isLoading = false);
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Sign up failed: $e'),
            backgroundColor: Colors.red,
          ),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: SingleChildScrollView(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const SizedBox(height: 16),

                // Back button (circular with light blue background)
                GestureDetector(
                  onTap: () => Navigator.of(context).pop(),
                  child: Container(
                    width: 44,
                    height: 44,
                    decoration: const BoxDecoration(
                      color: inputFillColor,
                      shape: BoxShape.circle,
                    ),
                    child: const Center(
                      child: Icon(
                        Icons.chevron_left,
                        color: primaryBlue,
                        size: 28,
                      ),
                    ),
                  ),
                ),

                const SizedBox(height: 32),

                // Title
                Text(
                  _authMode == AuthMode.login ? 'Login' : 'Register',
                  style: GoogleFonts.nunito(
                    fontSize: 32,
                    fontWeight: FontWeight.w800,
                    color: primaryBlue,
                    decorationColor: primaryBlue,
                    decorationThickness: 2,
                  ),
                ),

                const SizedBox(height: 8),

                // Subtitle
                Text(
                  _authMode == AuthMode.login
                      ? "You've been missed.\nWelcome back, CitiSense!"
                      : "Start to make difference\nby joining CitiSense!",
                  style: GoogleFonts.nunito(
                    fontSize: 16,
                    fontWeight: FontWeight.w600,
                    color: Colors.black87,
                    height: 1.4,
                  ),
                ),

                const SizedBox(height: 28),

                // Email field
                _buildInputField(
                  controller: _emailController,
                  hintText: 'Enter your email',
                  prefixIcon: FontAwesomeIcons.solidEnvelope,
                ),

                const SizedBox(height: 16),

                // Password field
                _buildInputField(
                  controller: _passwordController,
                  hintText: 'Enter your password',
                  prefixIcon: FontAwesomeIcons.key,
                  isPassword: true,
                  obscureText: _obscurePassword,
                  onToggleObscure: () {
                    setState(() => _obscurePassword = !_obscurePassword);
                  },
                ),

                // Password requirements (only for register)
                if (_authMode == AuthMode.register) ...[
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      const Icon(
                        Icons.check_circle,
                        color: Color(0xFF22C55E),
                        size: 18,
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          '8+ characters, lowercase, UPPERCASE, 123, !@#, no spaces',
                          style: GoogleFonts.nunito(
                            fontSize: 12,
                            color: textGrey,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),

                  // Re-enter password field
                  _buildInputField(
                    controller: _confirmPasswordController,
                    hintText: 'Re-enter your password',
                    prefixIcon: FontAwesomeIcons.key,
                    isPassword: true,
                    obscureText: _obscureConfirmPassword,
                    onToggleObscure: () {
                      setState(
                        () =>
                            _obscureConfirmPassword = !_obscureConfirmPassword,
                      );
                    },
                  ),
                ],

                // Remember me and Forgot password (only for login)
                if (_authMode == AuthMode.login) ...[
                  const SizedBox(height: 12),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        children: [
                          SizedBox(
                            width: 20,
                            height: 20,
                            child: Checkbox(
                              value: _rememberMe,
                              onChanged: (v) =>
                                  setState(() => _rememberMe = v ?? false),
                              materialTapTargetSize:
                                  MaterialTapTargetSize.shrinkWrap,
                              activeColor: primaryBlue,
                              side: BorderSide(color: Colors.grey.shade400),
                            ),
                          ),
                          const SizedBox(width: 8),
                          Text(
                            'Remember Me',
                            style: GoogleFonts.nunito(
                              fontSize: 14,
                              color: textGrey,
                            ),
                          ),
                        ],
                      ),
                      GestureDetector(
                        onTap: () {
                          Navigator.of(context).push(
                            MaterialPageRoute(
                              builder: (_) => const ForgotPasswordScreen(),
                            ),
                          );
                        },
                        child: Text(
                          'Forgot Password?',
                          style: GoogleFonts.nunito(
                            fontSize: 14,
                            fontWeight: FontWeight.w600,
                            color: primaryBlue,
                          ),
                        ),
                      ),
                    ],
                  ),
                ],

                // Remember me for register
                if (_authMode == AuthMode.register) ...[
                  const SizedBox(height: 20),
                  Row(
                    children: [
                      SizedBox(
                        width: 20,
                        height: 20,
                        child: Checkbox(
                          value: _rememberMe,
                          onChanged: (v) =>
                              setState(() => _rememberMe = v ?? false),
                          materialTapTargetSize:
                              MaterialTapTargetSize.shrinkWrap,
                          activeColor: primaryBlue,
                          side: BorderSide(color: Colors.grey.shade400),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(
                        'Remember Me',
                        style: GoogleFonts.nunito(
                          fontSize: 14,
                          color: textGrey,
                        ),
                      ),
                    ],
                  ),
                ],

                const SizedBox(height: 24),

                // Primary action button
                SizedBox(
                  width: double.infinity,
                  height: 54,
                  child: ElevatedButton(
                    onPressed: _isLoading
                        ? null
                        : (_authMode == AuthMode.login
                              ? _handleLogin
                              : _handleRegister),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: primaryBlue,
                      foregroundColor: Colors.white,
                      elevation: 0,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(14),
                      ),
                    ),
                    child: _isLoading
                        ? const SizedBox(
                            width: 24,
                            height: 24,
                            child: CircularProgressIndicator(
                              color: Colors.white,
                              strokeWidth: 2,
                            ),
                          )
                        : Text(
                            _authMode == AuthMode.login ? 'Login' : 'Register',
                            style: GoogleFonts.nunito(
                              fontSize: 16,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                  ),
                ),

                const SizedBox(height: 24),

                // "or" divider
                Center(
                  child: Text(
                    'or',
                    style: GoogleFonts.nunito(fontSize: 14, color: textGrey),
                  ),
                ),

                const SizedBox(height: 24),

                // Social login buttons
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    _SocialButton(
                      child: const _GoogleIcon(),
                      onTap: () {
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(
                            content: Text('Google sign-in coming soon!'),
                          ),
                        );
                      },
                    ),
                    const SizedBox(width: 24),
                    _SocialButton(
                      child: const FaIcon(
                        FontAwesomeIcons.facebookF,
                        size: 24,
                        color: Color(0xFF1877F2),
                      ),
                      onTap: () {
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(
                            content: Text('Facebook sign-in coming soon!'),
                          ),
                        );
                      },
                    ),
                    const SizedBox(width: 24),
                    _SocialButton(
                      child: const FaIcon(
                        FontAwesomeIcons.apple,
                        size: 26,
                        color: Colors.black,
                      ),
                      onTap: () {
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(
                            content: Text('Apple sign-in coming soon!'),
                          ),
                        );
                      },
                    ),
                  ],
                ),

                const SizedBox(height: 60),

                // Toggle link at bottom
                Center(
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text(
                        _authMode == AuthMode.login
                            ? "Don't have an account? "
                            : 'Already have an account? ',
                        style: GoogleFonts.nunito(
                          fontSize: 14,
                          color: textGrey,
                        ),
                      ),
                      GestureDetector(
                        onTap: () => _switchAuthMode(
                          _authMode == AuthMode.login
                              ? AuthMode.register
                              : AuthMode.login,
                        ),
                        child: Text(
                          _authMode == AuthMode.login
                              ? 'Register now'
                              : 'Login now',
                          style: GoogleFonts.nunito(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: primaryBlue,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),

                const SizedBox(height: 32),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildInputField({
    required TextEditingController controller,
    required String hintText,
    required IconData prefixIcon,
    bool isPassword = false,
    bool obscureText = false,
    VoidCallback? onToggleObscure,
  }) {
    return Container(
      height: 54,
      decoration: BoxDecoration(
        color: inputFillColor,
        borderRadius: BorderRadius.circular(14),
      ),
      child: TextField(
        controller: controller,
        obscureText: isPassword ? obscureText : false,
        style: GoogleFonts.nunito(fontSize: 15, color: Colors.black87),
        decoration: InputDecoration(
          hintText: hintText,
          hintStyle: GoogleFonts.nunito(fontSize: 15, color: textGrey),
          prefixIcon: Padding(
            padding: const EdgeInsets.only(left: 16, right: 12),
            child: FaIcon(prefixIcon, size: 18, color: textGrey),
          ),
          prefixIconConstraints: const BoxConstraints(minWidth: 0),
          suffixIcon: isPassword
              ? GestureDetector(
                  onTap: onToggleObscure,
                  child: Padding(
                    padding: const EdgeInsets.only(right: 16),
                    child: Icon(
                      obscureText
                          ? Icons.visibility_off_outlined
                          : Icons.visibility_outlined,
                      color: textGrey,
                      size: 22,
                    ),
                  ),
                )
              : null,
          suffixIconConstraints: const BoxConstraints(minWidth: 0),
          border: InputBorder.none,
          contentPadding: const EdgeInsets.symmetric(
            horizontal: 16,
            vertical: 16,
          ),
        ),
      ),
    );
  }
}

class _SocialButton extends StatelessWidget {
  final Widget child;
  final VoidCallback onTap;

  const _SocialButton({required this.child, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 52,
        height: 52,
        decoration: BoxDecoration(
          color: Colors.white,
          shape: BoxShape.circle,
          border: Border.all(color: Colors.grey.shade200, width: 1),
        ),
        child: Center(child: child),
      ),
    );
  }
}

/// Google icon with proper colors
class _GoogleIcon extends StatelessWidget {
  const _GoogleIcon();

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 24,
      height: 24,
      child: CustomPaint(painter: _GoogleLogoPainter()),
    );
  }
}

class _GoogleLogoPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final double w = size.width;
    final double h = size.height;

    // Red part
    final redPaint = Paint()..color = const Color(0xFFEA4335);
    final redPath = Path()
      ..moveTo(w * 0.95, h * 0.42)
      ..lineTo(w * 0.5, h * 0.42)
      ..lineTo(w * 0.5, h * 0.58)
      ..lineTo(w * 0.79, h * 0.58)
      ..cubicTo(w * 0.74, h * 0.75, w * 0.62, h * 0.85, w * 0.5, h * 0.85)
      ..cubicTo(w * 0.3, h * 0.85, w * 0.15, h * 0.7, w * 0.15, h * 0.5)
      ..cubicTo(w * 0.15, h * 0.3, w * 0.3, h * 0.15, w * 0.5, h * 0.15)
      ..cubicTo(w * 0.62, h * 0.15, w * 0.72, h * 0.22, w * 0.78, h * 0.32)
      ..lineTo(w * 0.9, h * 0.2)
      ..cubicTo(w * 0.8, h * 0.08, w * 0.66, h * 0, w * 0.5, h * 0)
      ..cubicTo(w * 0.22, h * 0, 0, h * 0.22, 0, h * 0.5)
      ..cubicTo(0, h * 0.78, w * 0.22, h, w * 0.5, h)
      ..cubicTo(w * 0.78, h, w, h * 0.78, w, h * 0.5)
      ..cubicTo(w, h * 0.47, w * 0.98, h * 0.44, w * 0.95, h * 0.42)
      ..close();

    canvas.drawPath(redPath, redPaint);

    // Yellow part
    final yellowPaint = Paint()..color = const Color(0xFFFBBC05);
    final yellowPath = Path()
      ..moveTo(w * 0.06, h * 0.31)
      ..cubicTo(w * 0.13, h * 0.13, w * 0.3, h * 0, w * 0.5, h * 0)
      ..cubicTo(w * 0.66, h * 0, w * 0.8, h * 0.08, w * 0.9, h * 0.2)
      ..lineTo(w * 0.78, h * 0.32)
      ..cubicTo(w * 0.72, h * 0.22, w * 0.62, h * 0.15, w * 0.5, h * 0.15)
      ..cubicTo(w * 0.35, h * 0.15, w * 0.22, h * 0.24, w * 0.15, h * 0.36)
      ..close();

    canvas.drawPath(yellowPath, yellowPaint);

    // Green part
    final greenPaint = Paint()..color = const Color(0xFF34A853);
    final greenPath = Path()
      ..moveTo(w * 0.5, h)
      ..cubicTo(w * 0.3, h, w * 0.13, h * 0.87, w * 0.06, h * 0.69)
      ..lineTo(w * 0.18, h * 0.58)
      ..cubicTo(w * 0.24, h * 0.73, w * 0.36, h * 0.85, w * 0.5, h * 0.85)
      ..cubicTo(w * 0.62, h * 0.85, w * 0.74, h * 0.75, w * 0.79, h * 0.58)
      ..lineTo(w * 0.92, h * 0.69)
      ..cubicTo(w * 0.85, h * 0.87, w * 0.7, h, w * 0.5, h)
      ..close();

    canvas.drawPath(greenPath, greenPaint);

    // Blue part
    final bluePaint = Paint()..color = const Color(0xFF4285F4);
    final bluePath = Path()
      ..moveTo(w * 0.95, h * 0.42)
      ..lineTo(w * 0.5, h * 0.42)
      ..lineTo(w * 0.5, h * 0.58)
      ..lineTo(w * 0.79, h * 0.58)
      ..lineTo(w * 0.92, h * 0.69)
      ..cubicTo(w * 0.98, h * 0.6, w, h * 0.55, w, h * 0.5)
      ..cubicTo(w, h * 0.47, w * 0.98, h * 0.44, w * 0.95, h * 0.42)
      ..close();

    canvas.drawPath(bluePath, bluePaint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
