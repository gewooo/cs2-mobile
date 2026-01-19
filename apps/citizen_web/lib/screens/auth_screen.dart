import 'package:citisense_core/citisense_core.dart';
import 'package:citizen_web/widgets/citisense_button.dart';
import 'package:citizen_web/widgets/citisense_text_field.dart';
import 'package:flutter/material.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:google_fonts/google_fonts.dart';
import 'main_screen.dart';
import 'setup_screen.dart';

enum AuthMode { login, register, forgotPassword, otpVerification, resetPassword, success }

class AuthScreen extends StatefulWidget {
  const AuthScreen({super.key});

  @override
  State<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends State<AuthScreen> {
  // Logic State
  AuthMode _authMode = AuthMode.login;
  bool _isLoading = false;
  bool _rememberMe = false; // Kept for Login

  // Controllers
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _confirmPasswordController = TextEditingController(); // For Reset
  final _otpController = TextEditingController(); // For OTP code



  // Transitions
  void _switchAuthMode(AuthMode mode) {
    setState(() {
      _authMode = mode;
    });
  }

  // --- Auth Handlers ---
  Future<void> _handleLogin() async {
    setState(() => _isLoading = true);
    try {
      final email = _emailController.text.trim();
      final password = _passwordController.text;

      if (email.isEmpty || password.isEmpty) throw 'Please enter email and password.';

      await SupabaseService.client.auth.signInWithPassword(email: email, password: password);
      
      if (mounted) {
         Navigator.of(context).pushReplacement(MaterialPageRoute(builder: (_) => const MainScreen()));
      }
    } catch (e) {
      if (mounted) {
        String message = _getLoginErrorMessage(e.toString());
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message), backgroundColor: Colors.red));
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  String _getLoginErrorMessage(String error) {
    if (error.contains('Invalid login credentials')) {
      return 'Email or password is incorrect. Please try again.';
    }
    if (error.contains('Email not confirmed')) {
      return 'Please check your email to confirm your account.';
    }
    if (error.contains('User not found')) {
      return 'No account found with this email. Please register first.';
    }
    if (error.contains('network')) {
      return 'Connection error. Please check your internet.';
    }
    return 'Unable to sign in. Please try again later.';
  }

  Future<void> _handleRegister() async {
    setState(() => _isLoading = true);
    try {
      final email = _emailController.text.trim();
      final password = _passwordController.text;

      if (email.isEmpty || password.isEmpty) throw 'Please enter email and password.';

      // Sign up logic
      final response = await SupabaseService.client.auth.signUp(email: email, password: password);
      
      if (response.user != null && response.session != null) {
        // User is signed up AND has a session - proceed to setup
        if (mounted) {
           ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Account created! Let\'s setup your profile.')));
           Navigator.of(context).pushReplacement(MaterialPageRoute(builder: (_) => const SetupScreen()));
        }
      } else if (response.user != null && response.session == null) {
        // User created but needs email confirmation
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('Please check your email to confirm your account, then log in.')),
          );
          _switchAuthMode(AuthMode.login);
        }
      }
    } catch (e) {
      if (mounted) {
        String message = _getRegisterErrorMessage(e.toString());
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message), backgroundColor: Colors.red));
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  String _getRegisterErrorMessage(String error) {
    if (error.contains('already registered') || error.contains('already been registered')) {
      return 'Account already exists. Return to login to sign in.';
    }
    if (error.contains('Password should be')) {
      return 'Password must be at least 6 characters.';
    }
    if (error.contains('Invalid email')) {
      return 'Please enter a valid email address.';
    }
    if (error.contains('network')) {
      return 'Connection error. Please check your internet.';
    }
    return 'Unable to create account. Please try again later.';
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
    return Scaffold(
      body: Stack(
        children: [
          Positioned.fill(child: Image.asset('assets/images/background.png', fit: BoxFit.cover)),
          Center(
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(24.0),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Image.asset('assets/images/logo.png', height: 50),
                  const SizedBox(height: 48),

                  ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 420),
                    child: Card(
                      elevation: 8,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                      color: Colors.white,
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
                          child: _buildCurrentAuthWidget(),
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildCurrentAuthWidget() {
    switch (_authMode) {
      case AuthMode.login:
        return _buildLoginView(key: const ValueKey('login'));
      case AuthMode.register:
        return _buildRegisterView(key: const ValueKey('register'));
      case AuthMode.forgotPassword:
        return _buildForgotPasswordView(key: const ValueKey('forgot'));
      case AuthMode.otpVerification:
        return _buildOtpView(key: const ValueKey('otp'));
       case AuthMode.resetPassword:
        return _buildResetPasswordView(key: const ValueKey('reset'));
      case AuthMode.success:
        return _buildSuccessView(key: const ValueKey('success'));
    }
  }

  // 1. LOGIN VIEW
  Widget _buildLoginView({required Key key}) {
    return Padding(
      key: key,
      padding: const EdgeInsets.all(32.0),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text('Login', style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: Colors.blue.shade900)),
          const SizedBox(height: 8),
          Text("You've been missed. Welcome back, CitiSense!", style: GoogleFonts.inter(fontSize: 14, color: Colors.grey.shade600)),
          const SizedBox(height: 24),

          CitisenseTextField(controller: _emailController, hintText: 'Enter your email', prefixIcon: Icons.email_outlined),
          const SizedBox(height: 16),
          CitisenseTextField(controller: _passwordController, hintText: 'Enter your password', prefixIcon: Icons.vpn_key_outlined, isPassword: true),
          
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
               Row(children: [
                 Checkbox(value: _rememberMe, onChanged: (v) => setState(() => _rememberMe = v ?? false)),
                 Text('Remember Me', style: GoogleFonts.inter(fontSize: 12, color: Colors.grey.shade600))
               ]),
               TextButton(
                 onPressed: () => _switchAuthMode(AuthMode.forgotPassword),
                 child: Text('Forgot Password?', style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w600, color: Colors.blue.shade600)),
               )
            ],
          ),
          const SizedBox(height: 16),

          CitisenseButton(text: 'Login', onPressed: _handleLogin, isLoading: _isLoading),
          const SizedBox(height: 24),
          _buildDivider(),
          const SizedBox(height: 24),
          _buildSocialButtons(),
          const SizedBox(height: 24),
          _buildToggleLink(text: "Don't have an account?", actionText: 'Register now', onTap: () => _switchAuthMode(AuthMode.register)),
        ],
      ),
    );
  }

  // 2. REGISTER VIEW
  Widget _buildRegisterView({required Key key}) {
      return Padding(
      key: key,
      padding: const EdgeInsets.all(32.0),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text('Create Account', style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: Colors.blue.shade900)),
          const SizedBox(height: 8),
          Text("Join CitiSense and start contributing!", style: GoogleFonts.inter(fontSize: 14, color: Colors.grey.shade600)),
          const SizedBox(height: 24),

          CitisenseTextField(controller: _emailController, hintText: 'Enter your email', prefixIcon: Icons.email_outlined),
          const SizedBox(height: 16),
          CitisenseTextField(controller: _passwordController, hintText: 'Create a password', prefixIcon: Icons.vpn_key_outlined, isPassword: true),
          const SizedBox(height: 24),

          CitisenseButton(text: 'Sign Up', onPressed: _handleRegister, isLoading: _isLoading),
          const SizedBox(height: 24),
           _buildDivider(),
          const SizedBox(height: 24),
          _buildSocialButtons(),
          const SizedBox(height: 24),
          _buildToggleLink(text: "Already have an account?", actionText: 'Login now', onTap: () => _switchAuthMode(AuthMode.login)),
        ],
      ),
    );
  }

  // 3. FORGOT PASSWORD VIEW
  Widget _buildForgotPasswordView({required Key key}) {
    return Padding(
      key: key,
      padding: const EdgeInsets.all(32.0),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Forget Password?', style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: const Color(0xFF4A72FF))),
          const SizedBox(height: 8),
          Text("No worries. We always got you!", style: GoogleFonts.inter(fontSize: 14, color: Colors.grey.shade600)),
          const SizedBox(height: 32),

          CitisenseTextField(
            controller: _emailController, 
            hintText: 'Enter your email', 
            prefixIcon: Icons.email_outlined,
            suffixIcon: TextButton(
               onPressed: _handleSendResetCode,
               child: Text('Send code', style: GoogleFonts.inter(fontWeight: FontWeight.w600, color: const Color(0xFF4A72FF))),
            ),
          ),
          
          const SizedBox(height: 24),
          _buildOtpPlaceholders(),
           const SizedBox(height: 16),
           Center(
             child: Wrap(
               crossAxisAlignment: WrapCrossAlignment.center,
               children: [
                 Text("Didn't receive the code? ", style: GoogleFonts.inter(color: Colors.grey.shade600, fontSize: 13)),
                 GestureDetector(
                   onTap: () {}, // Resend logic
                   child: Text("Send Again", style: GoogleFonts.inter(color: const Color(0xFF4A72FF), fontWeight: FontWeight.w600, fontSize: 13)),
                 )
               ],
             ),
           ),

          const SizedBox(height: 24),
          CitisenseButton(text: 'Next', onPressed: _handleVerifyOtp),
          
          const SizedBox(height: 16),
          Center(
            child: TextButton(
              onPressed: () => _switchAuthMode(AuthMode.login),
               child: Text('Back to Login', style: GoogleFonts.inter(color: Colors.grey)),
            ),
          ),
        ],
      ),
    );
  }

  // 4. OTP VIEW (Reusing logic for now)
  Widget _buildOtpView({required Key key}) {
      return _buildForgotPasswordView(key: key); 
  }

  // 5. RESET PASSWORD VIEW
  Widget _buildResetPasswordView({required Key key}) {
    return Padding(
      key: key,
      padding: const EdgeInsets.all(32.0),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Change Password', style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: const Color(0xFF4A72FF))),
          const SizedBox(height: 8),
          Text("We're almost there. Just some small changes...", style: GoogleFonts.inter(fontSize: 14, color: Colors.grey.shade600)),
          const SizedBox(height: 32),

          CitisenseTextField(controller: _passwordController, hintText: 'Enter your password', prefixIcon: Icons.vpn_key_outlined, isPassword: true),
          const SizedBox(height: 12),
          // Validation Hints
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Icon(Icons.check_circle, color: Colors.green, size: 16),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  "8+ characters, lowercase, UPPERCASE, 123, !@#, no spaces", 
                  style: GoogleFonts.inter(fontSize: 12, color: Colors.grey.shade600),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          CitisenseTextField(controller: _confirmPasswordController, hintText: 'Re-enter your password', prefixIcon: Icons.vpn_key_outlined, isPassword: true),
          
          const SizedBox(height: 32),
          CitisenseButton(text: 'Change password', onPressed: _handleChangePassword),
        ],
      ),
    );
  }

  // 6. SUCCESS VIEW
  Widget _buildSuccessView({required Key key}) {
    return Padding(
      key: key,
      padding: const EdgeInsets.all(32.0),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
           const Icon(Icons.check_circle, color: Colors.green, size: 64),
           const SizedBox(height: 24),
           Text('Success', style: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700, color: const Color(0xFF4A72FF))),
           const SizedBox(height: 8),
           Text(
             "Your password has been changed.\nRedirecting to login in 5 seconds...", 
             textAlign: TextAlign.center,
             style: GoogleFonts.inter(fontSize: 14, color: Colors.grey.shade600)
           ),
           const SizedBox(height: 32),
           CitisenseButton(text: 'Proceed to login', onPressed: () => _switchAuthMode(AuthMode.login)),
        ],
      ),
    );
  }



  // --- Helpers ---
  // Replaced buildTextField and buildPrimaryButton with Citisense widgets

  Widget _buildDivider() {
    return Row(children: [
      const Expanded(child: Divider()),
      Padding(padding: const EdgeInsets.symmetric(horizontal: 16), child: Text('or', style: GoogleFonts.inter(color: Colors.grey))),
      const Expanded(child: Divider()),
    ]);
  }

  Widget _buildOtpPlaceholders() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: List.generate(6, (index) => Container(
        width: 40, height: 40,
        decoration: BoxDecoration(
          color: Colors.grey.shade100,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: Colors.grey.shade300),
        ),
        alignment: Alignment.center,
        child: Text('-', style: GoogleFonts.inter(fontSize: 18, color: Colors.grey)), 
      )),
    );
  }
  
  Widget _buildSocialButtons() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        _SocialButton(icon: FontAwesomeIcons.google, color: Colors.red, onTap: () {}),
        const SizedBox(width: 16),
        _SocialButton(icon: FontAwesomeIcons.facebookF, color: const Color(0xFF1877F2), onTap: () {}),
        const SizedBox(width: 16),
        _SocialButton(icon: FontAwesomeIcons.apple, color: Colors.black, onTap: () {}),
      ],
    );
  }

  Widget _buildToggleLink({required String text, required String actionText, required VoidCallback onTap}) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Text('$text ', style: GoogleFonts.inter(fontSize: 13, color: Colors.grey.shade600)),
        GestureDetector(
          onTap: onTap,
          child: Text(actionText, style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600, color: const Color(0xFF4A72FF))),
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
