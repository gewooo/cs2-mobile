import 'package:citisense/widgets/citisense_button.dart';
import 'package:citisense/widgets/citisense_text_field.dart';
import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:citisense/providers/app_providers.dart';
import 'dart:math' as math;
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:google_fonts/google_fonts.dart';
import 'main_screen.dart';
import 'setup_screen.dart';

enum AuthMode { login, register, forgotPassword, otpVerification, resetPassword, success }

class AuthScreen extends ConsumerStatefulWidget {
  const AuthScreen({super.key});

  @override
  ConsumerState<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends ConsumerState<AuthScreen> {
  // Logic State
  AuthMode _authMode = AuthMode.login;
  bool _isLoading = false;
  bool _rememberMe = false; // Kept for Login

  // Controllers
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _confirmPasswordController = TextEditingController(); // For Reset
  // final _otpController = TextEditingController(); // For OTP code (unused for now)



  // Transitions
  void _switchAuthMode(AuthMode mode) {
    setState(() {
      _authMode = mode;
    });
  }

  // --- Auth Handlers ---
  Future<void> _handleLogin() async {
    setState(() => _isLoading = true);
    final email = _emailController.text.trim();
    final password = _passwordController.text;
    if (email.isEmpty || password.isEmpty) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Please enter email and password.'), backgroundColor: Colors.red));
        setState(() => _isLoading = false);
      }
      return;
    }
    try {
      await ref.read(signInControllerProvider.notifier).signInWithEmail(email, password);
      if (mounted) {
        setState(() => _isLoading = false);
        Navigator.of(context).pushReplacement(MaterialPageRoute(builder: (_) => const MainScreen()));
      }
    } catch (e) {
      if (mounted) {
        setState(() => _isLoading = false);
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Login failed: $e'), backgroundColor: Colors.red));
      }
    }
  }


  Future<void> _handleRegister() async {
    setState(() => _isLoading = true);
    final email = _emailController.text.trim();
    final password = _passwordController.text;
    if (email.isEmpty || password.isEmpty) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Please enter email and password.'), backgroundColor: Colors.red));
        setState(() => _isLoading = false);
      }
      return;
    }
    try {
      await ref.read(signUpControllerProvider.notifier).signUpWithEmail(email, password);
      if (mounted) {
        setState(() => _isLoading = false);
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Account created! Proceeding to setup.')));
        Navigator.of(context).pushReplacement(MaterialPageRoute(builder: (_) => const SetupScreen()));
      }
    } catch (e) {
      if (mounted) {
        setState(() => _isLoading = false);
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Sign up failed: $e'), backgroundColor: Colors.red));
      }
    }
  }




  Future<void> _handleSendResetCode() async {
    _switchAuthMode(AuthMode.otpVerification);
  }

  Future<void> _handleVerifyOtp() async {
    _switchAuthMode(AuthMode.resetPassword);
  }

  Future<void> _handleChangePassword() async {
    _switchAuthMode(AuthMode.success);
  }

  // --- UI Builders ---
  @override
  Widget build(BuildContext context) {
    // Determine modal sizing/padding per AuthMode to match Figma modal variants
    final bool isWeb = kIsWeb;
    double cardMaxWidth;
    double cardInnerPadding;
    BorderRadius cardRadius = BorderRadius.circular(14);

    switch (_authMode) {
      case AuthMode.login:
      case AuthMode.register:
        cardMaxWidth = isWeb ? 480 : 420;
        cardInnerPadding = isWeb ? 24 : 20;
        break;
      case AuthMode.forgotPassword:
      case AuthMode.resetPassword:
      case AuthMode.otpVerification:
        cardMaxWidth = isWeb ? 440 : 420;
        cardInnerPadding = isWeb ? 20 : 20;
        break;
      case AuthMode.success:
        cardMaxWidth = isWeb ? 340 : 360;
        cardInnerPadding = isWeb ? 16 : 16;
        break;
      // no default needed; all enum cases handled above
    }

    // Responsive scale based on a design viewport (1440x900). Clamp to avoid extreme scaling.
    final size = MediaQuery.of(context).size;
    final width = size.width;
    final height = size.height;
    final scaleW = width / 1440.0;
    final scaleH = height / 900.0;
    final uiScale = isWeb ? math.min(scaleW, scaleH).clamp(0.75, 1.15) : 1.0;

    // Apply scale to card dimensions and padding
    cardMaxWidth = math.min(cardMaxWidth * uiScale, width * 0.9);
    cardInnerPadding = cardInnerPadding * uiScale;


    return Scaffold(
      backgroundColor: const Color(0xFF2A78FF).withValues(alpha: 0.08),
      body: Center(
        child: kIsWeb
            ? SizedBox(
                height: MediaQuery.of(context).size.height,
                child: Center(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      // Logo: Chat Icon + Text
                      Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const FaIcon(FontAwesomeIcons.comment, size: 40, color: Color(0xFF2A78FF)),
                          const SizedBox(width: 12),
                          Text(
                            'CitiSense',
                            style: GoogleFonts.nunito(
                              fontSize: 32,
                              fontWeight: FontWeight.w700,
                              color: const Color(0xFF2A78FF),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 32),
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 16),
                        child: ConstrainedBox(
                          constraints: BoxConstraints(maxWidth: cardMaxWidth),
                          child: Card(
                            elevation: 2,
                            shape: RoundedRectangleBorder(borderRadius: cardRadius),
                            color: Colors.white,
                            shadowColor: Colors.grey.withValues(alpha: 0.1),
                            child: Padding(
                              padding: EdgeInsets.all(cardInnerPadding),
                              child: AnimatedSize(
                                duration: const Duration(milliseconds: 300),
                                curve: Curves.easeInOut,
                                child: AnimatedSwitcher(
                                  duration: const Duration(milliseconds: 300),
                                  transitionBuilder: (Widget child, Animation<double> animation) {
                                    return FadeTransition(opacity: animation, child: child);
                                  },
                                  layoutBuilder: (currentChild, previousChildren) {
                                    return Stack(
                                      alignment: Alignment.topCenter,
                                      children: <Widget>[
                                        ...previousChildren,
                                        if (currentChild != null) currentChild,
                                      ],
                                    );
                                  },
                                  child: _buildCurrentAuthWidget(uiScale),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              )
            : SingleChildScrollView(
                padding: const EdgeInsets.all(24.0),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    // Logo: Chat Icon + Text
                    Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const FaIcon(FontAwesomeIcons.comment, size: 32, color: Color(0xFF2A78FF)),
                        const SizedBox(width: 8),
                        Text(
                          'CitiSense',
                          style: GoogleFonts.nunito(
                            fontSize: 24,
                            fontWeight: FontWeight.w700,
                            color: const Color(0xFF2A78FF),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 32),
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 16),
                      child: ConstrainedBox(
                        constraints: BoxConstraints(maxWidth: cardMaxWidth),
                        child: Card(
                          elevation: 2,
                          shape: RoundedRectangleBorder(borderRadius: cardRadius),
                          color: Colors.white,
                          shadowColor: Colors.grey.withValues(alpha: 0.1),
                          child: Padding(
                            padding: EdgeInsets.all(cardInnerPadding),
                            child: AnimatedSize(
                              duration: const Duration(milliseconds: 300),
                              curve: Curves.easeInOut,
                              child: AnimatedSwitcher(
                                duration: const Duration(milliseconds: 300),
                                transitionBuilder: (Widget child, Animation<double> animation) {
                                  return FadeTransition(opacity: animation, child: child);
                                },
                                layoutBuilder: (currentChild, previousChildren) {
                                  return Stack(
                                    alignment: Alignment.topCenter,
                                    children: <Widget>[
                                      ...previousChildren,
                                      if (currentChild != null) currentChild,
                                    ],
                                  );
                                },
                                child: _buildCurrentAuthWidget(uiScale),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
      ),
    );
  }

  Widget _buildCurrentAuthWidget(double uiScale) {
    switch (_authMode) {
      case AuthMode.login:
        return _buildLoginView(key: const ValueKey('login'), uiScale: uiScale);
      case AuthMode.register:
        return _buildRegisterView(key: const ValueKey('register'), uiScale: uiScale);
      case AuthMode.forgotPassword:
        return _buildForgotPasswordView(key: const ValueKey('forgot'), uiScale: uiScale);
      case AuthMode.otpVerification:
        return _buildOtpView(key: const ValueKey('otp'), uiScale: uiScale);
       case AuthMode.resetPassword:
        return _buildResetPasswordView(key: const ValueKey('reset'), uiScale: uiScale);
      case AuthMode.success:
        return _buildSuccessView(key: const ValueKey('success'), uiScale: uiScale);
    }
  }

  // 1. LOGIN VIEW
  Widget _buildLoginView({required Key key, required double uiScale}) {
    return Padding(
      key: key,
      padding: EdgeInsets.all(32.0 * uiScale),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text('Login', style: GoogleFonts.nunito(fontSize: 27 * uiScale, fontWeight: FontWeight.w700, color: const Color(0xFF2a78ff))),
          SizedBox(height: 8.0 * uiScale),
          Text("You've been missed. Welcome back, CitiSense!", style: GoogleFonts.nunito(fontSize: 14 * uiScale, color: Colors.grey.shade600)),
          SizedBox(height: 24.0 * uiScale),
          CitisenseTextField(
            controller: _emailController,
            hintText: 'Enter your username or email',
            prefixWidget: const FaIcon(FontAwesomeIcons.at, size: 18, color: Colors.grey),
            fillColor: kIsWeb ? const Color.fromRGBO(42,120,255,0.08) : null,
            borderRadius: kIsWeb ? 12 : null,
            fontSize: 14 * uiScale,
            hintFontSize: 14 * uiScale,
          ),
          SizedBox(height: 16.0 * uiScale),
          CitisenseTextField(
            controller: _passwordController,
            hintText: 'Enter your password',
            prefixWidget: const FaIcon(FontAwesomeIcons.key, size: 18, color: Colors.grey),
            isPassword: true,
            fillColor: kIsWeb ? const Color.fromRGBO(42,120,255,0.08) : null,
            borderRadius: kIsWeb ? 12 : null,
            fontSize: 14 * uiScale,
            hintFontSize: 14 * uiScale,
          ),
          
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
               Row(children: [
                 SizedBox(
                   width: 24 * uiScale,
                   height: 24 * uiScale,
                   child: Transform.scale(
                     scale: 0.8,
                     child: Checkbox(
                       value: _rememberMe, 
                       onChanged: (v) => setState(() => _rememberMe = v ?? false),
                       materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
                     ),
                   ),
                 ),
                 const SizedBox(width: 4),
                 Text('Remember Me', style: GoogleFonts.nunito(fontSize: 12 * uiScale, color: Colors.grey.shade600))
               ]),
               TextButton(
                 onPressed: () => _switchAuthMode(AuthMode.forgotPassword),
                 child: Text('Forgot Password?', style: GoogleFonts.nunito(fontSize: 12 * uiScale, fontWeight: FontWeight.w600, color: Colors.blue.shade600)),
               )
            ],
          ),
          SizedBox(height: 16.0 * uiScale),

          CitisenseButton(text: 'Login', onPressed: _handleLogin, isLoading: _isLoading, backgroundColor: const Color(0xFF2a78ff), fontSize: 16 * uiScale, verticalPadding: 16 * uiScale),
          SizedBox(height: 24.0 * uiScale),
          _buildDivider(uiScale),
          SizedBox(height: 24.0 * uiScale),
          _buildSocialButtons(uiScale),
          SizedBox(height: 24.0 * uiScale),
          _buildToggleLink(text: "Don't have an account?", actionText: 'Register now', onTap: () => _switchAuthMode(AuthMode.register), uiScale: uiScale),
        ],
      ),
    );
  }

  // 2. REGISTER VIEW
  Widget _buildRegisterView({required Key key, required double uiScale}) {
      return Padding(
      key: key,
      padding: EdgeInsets.all(32.0 * uiScale),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text('Create Account', style: GoogleFonts.nunito(fontSize: 24 * uiScale, fontWeight: FontWeight.w700, color: Colors.blue.shade900)),
          SizedBox(height: 8.0 * uiScale),
          Text("Join CitiSense and start contributing!", style: GoogleFonts.nunito(fontSize: 14 * uiScale, color: Colors.grey.shade600)),
          SizedBox(height: 24.0 * uiScale),

          CitisenseTextField(controller: _emailController, hintText: 'Enter your username or email', prefixWidget: const FaIcon(FontAwesomeIcons.at, size: 18, color: Colors.grey), fontSize: 14 * uiScale, hintFontSize: 14 * uiScale),
          SizedBox(height: 16.0 * uiScale),
          CitisenseTextField(controller: _passwordController, hintText: 'Create a password', prefixWidget: const FaIcon(FontAwesomeIcons.key, size: 18, color: Colors.grey), isPassword: true, fontSize: 14 * uiScale, hintFontSize: 14 * uiScale),
          SizedBox(height: 24.0 * uiScale),

          CitisenseButton(text: 'Sign Up', onPressed: _handleRegister, isLoading: _isLoading, fontSize: 16 * uiScale, verticalPadding: 16 * uiScale),
          SizedBox(height: 24.0 * uiScale),
           _buildDivider(uiScale),
          SizedBox(height: 24.0 * uiScale),
          _buildSocialButtons(uiScale),
          SizedBox(height: 24.0 * uiScale),
          _buildToggleLink(text: "Already have an account?", actionText: 'Login now', onTap: () => _switchAuthMode(AuthMode.login), uiScale: uiScale),
        ],
      ),
    );
  }

  // 3. FORGOT PASSWORD VIEW
  Widget _buildForgotPasswordView({required Key key, required double uiScale}) {
    return Padding(
      key: key,
      padding: EdgeInsets.all(32.0 * uiScale),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Forget Password?', style: GoogleFonts.nunito(fontSize: 24 * uiScale, fontWeight: FontWeight.w700, color: const Color(0xFF4A72FF))),
          SizedBox(height: 8.0 * uiScale),
          Text("No worries. We always got you!", style: GoogleFonts.nunito(fontSize: 14 * uiScale, color: Colors.grey.shade600)),
          SizedBox(height: 32.0 * uiScale),

          CitisenseTextField(
            controller: _emailController, 
            hintText: 'Enter your username or email', 
            prefixWidget: const FaIcon(FontAwesomeIcons.at, size: 18, color: Colors.grey),
            suffixIcon: TextButton(
               onPressed: _handleSendResetCode,
               child: Text('Send code', style: GoogleFonts.nunito(fontWeight: FontWeight.w600, color: const Color(0xFF4A72FF), fontSize: 13 * uiScale)),
            ),
            fontSize: 14 * uiScale,
            hintFontSize: 14 * uiScale,
          ),
          
          SizedBox(height: 24.0 * uiScale),
          _buildOtpPlaceholders(uiScale),
           SizedBox(height: 16.0 * uiScale),
           Center(
             child: Wrap(
               crossAxisAlignment: WrapCrossAlignment.center,
               children: [
                 Text("Didn't receive the code? ", style: GoogleFonts.nunito(color: Colors.grey.shade600, fontSize: 13 * uiScale)),
                 GestureDetector(
                   onTap: () { ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Resend code (stub)'))); },
                   child: Text("Send Again", style: GoogleFonts.nunito(color: const Color(0xFF4A72FF), fontWeight: FontWeight.w600, fontSize: 13 * uiScale)),
                 )
               ],
             ),
           ),

          SizedBox(height: 24.0 * uiScale),
          CitisenseButton(text: 'Next', onPressed: _handleVerifyOtp, fontSize: 16 * uiScale, verticalPadding: 14 * uiScale),
          
          SizedBox(height: 16.0 * uiScale),
          Center(
            child: TextButton(
              onPressed: () => _switchAuthMode(AuthMode.login),
              child: Text('Back to Login', style: GoogleFonts.nunito(color: Colors.grey)),
            ),
          ),
        ],
      ),
    );
  }

  // 4. OTP VIEW (Reusing logic for now)
    Widget _buildOtpView({required Key key, required double uiScale}) {
      return _buildForgotPasswordView(key: key, uiScale: uiScale); 
    }

  // 5. RESET PASSWORD VIEW
  Widget _buildResetPasswordView({required Key key, required double uiScale}) {
    return Padding(
      key: key,
      padding: EdgeInsets.all(32.0 * uiScale),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Change Password', style: GoogleFonts.nunito(fontSize: 24 * uiScale, fontWeight: FontWeight.w700, color: const Color(0xFF4A72FF))),
          SizedBox(height: 8.0 * uiScale),
          Text("We're almost there. Just some small changes...", style: GoogleFonts.nunito(fontSize: 14 * uiScale, color: Colors.grey.shade600)),
          SizedBox(height: 32.0 * uiScale),

          CitisenseTextField(controller: _passwordController, hintText: 'Enter your password', prefixWidget: const FaIcon(FontAwesomeIcons.key, size: 18, color: Colors.grey), isPassword: true, fontSize: 14 * uiScale, hintFontSize: 14 * uiScale),
          SizedBox(height: 12.0 * uiScale),
          // Validation Hints
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const FaIcon(FontAwesomeIcons.circleCheck, color: Colors.green, size: 14),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  "8+ characters, lowercase, UPPERCASE, 123, !@#, no spaces", 
                  style: GoogleFonts.nunito(fontSize: 12 * uiScale, color: Colors.grey.shade600),
                ),
              ),
            ],
          ),
          SizedBox(height: 16.0 * uiScale),
          CitisenseTextField(controller: _confirmPasswordController, hintText: 'Re-enter your password', prefixWidget: const FaIcon(FontAwesomeIcons.key, size: 18, color: Colors.grey), isPassword: true, fontSize: 14 * uiScale, hintFontSize: 14 * uiScale),
          
          SizedBox(height: 32.0 * uiScale),
          CitisenseButton(text: 'Change password', onPressed: _handleChangePassword, fontSize: 16 * uiScale, verticalPadding: 16 * uiScale),
        ],
      ),
    );
  }

  // 6. SUCCESS VIEW
  Widget _buildSuccessView({required Key key, required double uiScale}) {
    return Padding(
      key: key,
      padding: EdgeInsets.all(32.0 * uiScale),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
           Icon(Icons.check_circle, color: Colors.green, size: 64 * uiScale),
           SizedBox(height: 24.0 * uiScale),
           Text('Success', style: GoogleFonts.nunito(fontSize: 24 * uiScale, fontWeight: FontWeight.w700, color: const Color(0xFF4A72FF))),
           SizedBox(height: 8.0 * uiScale),
           Text(
             "Your password has been changed.\nRedirecting to login in 5 seconds...", 
             textAlign: TextAlign.center,
             style: GoogleFonts.nunito(fontSize: 14 * uiScale, color: Colors.grey.shade600)
           ),
           SizedBox(height: 32.0 * uiScale),
           CitisenseButton(text: 'Proceed to login', onPressed: () => _switchAuthMode(AuthMode.login), fontSize: 16 * uiScale, verticalPadding: 14 * uiScale),
        ],
      ),
    );
  }



  // --- Helpers ---
  // Replaced buildTextField and buildPrimaryButton with Citisense widgets

  Widget _buildDivider(double uiScale) {
    return Row(children: [
      Expanded(child: Divider()),
      Padding(padding: EdgeInsets.symmetric(horizontal: 16 * uiScale), child: Text('or', style: GoogleFonts.nunito(color: Colors.grey.shade600, fontSize: 12 * uiScale))),
      Expanded(child: Divider()),
    ]);
  }

  Widget _buildOtpPlaceholders(double uiScale) {
    final size = 40.0 * uiScale;
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: List.generate(6, (index) => Container(
        width: size, height: size,
        decoration: BoxDecoration(
          color: Colors.grey.shade100,
          borderRadius: BorderRadius.circular(8 * uiScale),
          border: Border.all(color: Colors.grey.shade300),
        ),
        alignment: Alignment.center,
        child: Text('-', style: GoogleFonts.nunito(fontSize: 18 * uiScale, color: Colors.grey)), 
      )),
    );
  }
  
  Widget _buildSocialButtons(double uiScale) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
        children: [
        SizedBox(width: 48 * uiScale, height: 48 * uiScale, child: _SocialButton(icon: FontAwesomeIcons.google, color: Colors.red, onTap: () { ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Google sign-in (stub)'))); })),
        SizedBox(width: 16 * uiScale),
        SizedBox(width: 48 * uiScale, height: 48 * uiScale, child: _SocialButton(icon: FontAwesomeIcons.facebookF, color: const Color(0xFF1877F2), onTap: () { ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Facebook sign-in (stub)'))); })),
        SizedBox(width: 16 * uiScale),
        SizedBox(width: 48 * uiScale, height: 48 * uiScale, child: _SocialButton(icon: FontAwesomeIcons.apple, color: Colors.black, onTap: () { ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Apple sign-in (stub)'))); })),
      ],
    );
  }

  Widget _buildToggleLink({required String text, required String actionText, required VoidCallback onTap, required double uiScale}) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Text('$text ', style: GoogleFonts.nunito(fontSize: 13 * uiScale, color: Colors.grey.shade600)),
        GestureDetector(
          onTap: onTap,
          child: Text(actionText, style: GoogleFonts.nunito(fontSize: 13 * uiScale, fontWeight: FontWeight.w600, color: const Color(0xFF4A72FF))),
        ),
      ],
    );
  }
} // End State

class _SocialButton extends StatelessWidget {
  final IconData icon;
  final Color color;
  final VoidCallback onTap;

  const _SocialButton({
    required this.icon,
    required this.color,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        customBorder: const CircleBorder(),
        child: Container(
          width: 48,
          height: 48,
          decoration: BoxDecoration(
            border: Border.all(color: Colors.grey.shade300),
            shape: BoxShape.circle,
          ),
          child: Center(
            child: FaIcon(icon, size: 20, color: color),
          ),
        ),
      ),
    );
  }
}
