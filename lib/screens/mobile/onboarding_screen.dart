import 'dart:async';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';

/// Data class for onboarding page content
class OnboardingPageData {
  final String title;
  final String subtitle;
  final String imagePath;

  const OnboardingPageData({
    required this.title,
    required this.subtitle,
    required this.imagePath,
  });
}

class OnboardingScreen extends StatefulWidget {
  final VoidCallback onLoginPressed;
  final VoidCallback onRegisterPressed;

  const OnboardingScreen({
    super.key,
    required this.onLoginPressed,
    required this.onRegisterPressed,
  });

  @override
  State<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends State<OnboardingScreen> {
  // Start at a high number so we can always go "forward" (right-to-left)
  static const int _initialPage = 1000;
  late final PageController _pageController;
  int _currentPage = 0;
  Timer? _autoAdvanceTimer;

  final List<OnboardingPageData> _pages = const [
    OnboardingPageData(
      title: 'Contribute',
      subtitle: 'Help improve your locality with your feedback.',
      imagePath: 'assets/images/onboarding_contribute.png',
    ),
    OnboardingPageData(
      title: 'Discover',
      subtitle: 'See what issues matter to your community.',
      imagePath: 'assets/images/onboarding_discover.png',
    ),
    OnboardingPageData(
      title: 'Transform',
      subtitle: 'Be part of building\nbetter local services!',
      imagePath: 'assets/images/onboarding_transform.png',
    ),
  ];

  @override
  void initState() {
    super.initState();
    _pageController = PageController(initialPage: _initialPage);
    _currentPage = 0; // Start displaying first page
    _startAutoAdvance();
  }

  void _startAutoAdvance() {
    _autoAdvanceTimer?.cancel();
    _autoAdvanceTimer = Timer.periodic(const Duration(seconds: 2), (timer) {
      // Always go to next page (right-to-left animation)
      _pageController.nextPage(
        duration: const Duration(milliseconds: 400),
        curve: Curves.easeInOut,
      );
    });
  }

  void _resetAutoAdvance() {
    _startAutoAdvance();
  }

  @override
  void dispose() {
    _autoAdvanceTimer?.cancel();
    _pageController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final size = MediaQuery.of(context).size;
    const primaryBlue = Color(0xFF2A78FF);

    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: Stack(
          children: [
            // Logo at top (rendered first, behind everything)
            Positioned(
              top: 32,
              left: 0,
              right: 0,
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const FaIcon(
                    FontAwesomeIcons.solidComment,
                    size: 32,
                    color: primaryBlue,
                  ),
                  const SizedBox(width: 10),
                  Text(
                    'CitiSense',
                    style: GoogleFonts.nunito(
                      fontSize: 28,
                      fontWeight: FontWeight.w700,
                      color: primaryBlue,
                    ),
                  ),
                ],
              ),
            ),

            // Illustration - BEHIND the blue curved background
            Positioned(
              top: 80,
              left: 0,
              right: 0,
              height: size.height * 0.42,
              child: PageView.builder(
                controller: _pageController,
                onPageChanged: (index) {
                  setState(() {
                    _currentPage = index % _pages.length;
                  });
                  _resetAutoAdvance();
                },
                itemBuilder: (context, index) {
                  final actualIndex = index % _pages.length;

                  // Per-illustration sizing and positioning
                  // Contribute: bigger, positioned higher
                  // Discover: normal, partially hidden behind blue
                  // Transform: smaller, positioned higher
                  double scale;
                  double topPadding;

                  switch (actualIndex) {
                    case 0: // Contribute - bigger, higher
                      scale = 1.1;
                      topPadding = 30;
                      break;
                    case 1: // Discover - normal, lower (partially hidden)
                      scale = 1.0;
                      topPadding = 0;
                      break;
                    case 2: // Transform - smaller, higher
                      scale = 1.0;
                      topPadding = 60;
                      break;
                    default:
                      scale = 1.0;
                      topPadding = 0;
                  }

                  // Fade transition based on page position
                  return AnimatedBuilder(
                    animation: _pageController,
                    builder: (context, child) {
                      double opacity = 1.0;
                      double dynamicScale = 1.0;
                      double slideOffset = 0.0;

                      if (_pageController.position.haveDimensions) {
                        final page = _pageController.page ?? index.toDouble();
                        // Calculate distance from current page
                        final distance = (index - page);
                        final absDistance = distance.abs();

                        // More aggressive fade - fully fades at 0.7 distance
                        opacity = (1.0 - (absDistance * 1.4)).clamp(0.0, 1.0);

                        // Scale down as it fades (shrink effect when leaving)
                        dynamicScale = (1.0 - (absDistance * 0.15)).clamp(
                          0.85,
                          1.0,
                        );

                        // Slight vertical slide up when fading out
                        slideOffset = absDistance * -20;
                      }

                      return Opacity(
                        opacity: opacity,
                        child: Transform.translate(
                          offset: Offset(0, slideOffset),
                          child: Transform.scale(
                            scale: dynamicScale,
                            child: child,
                          ),
                        ),
                      );
                    },
                    child: Padding(
                      padding: EdgeInsets.only(
                        left: 32,
                        right: 32,
                        top: topPadding,
                      ),
                      child: Transform.scale(
                        scale: scale,
                        child: Image.asset(
                          _pages[actualIndex].imagePath,
                          fit: BoxFit.contain,
                        ),
                      ),
                    ),
                  );
                },
              ),
            ),

            // Blue curved background at bottom - ON TOP of illustration
            Positioned(
              left: 0,
              right: 0,
              bottom: 0,
              height: size.height * 0.55,
              child: CustomPaint(
                painter: _CurvedBackgroundPainter(primaryBlue),
              ),
            ),

            // Bottom decorative circles
            Positioned(
              left: -50,
              bottom: -50,
              child: Container(
                width: 180,
                height: 180,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  border: Border.all(
                    color: Colors.white.withValues(alpha: 0.15),
                    width: 40,
                  ),
                ),
              ),
            ),
            Positioned(
              right: -50,
              bottom: -50,
              child: Container(
                width: 180,
                height: 180,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  border: Border.all(
                    color: Colors.white.withValues(alpha: 0.15),
                    width: 40,
                  ),
                ),
              ),
            ),

            // Content on blue section (text, indicators, buttons)
            Positioned(
              left: 0,
              right: 0,
              bottom: 0,
              height: size.height * 0.50,
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 40),
                child: Column(
                  children: [
                    const SizedBox(height: 24),

                    // Page indicators
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: List.generate(
                        _pages.length,
                        (index) => AnimatedContainer(
                          key: ValueKey('indicator_$index'),
                          duration: const Duration(milliseconds: 300),
                          margin: const EdgeInsets.symmetric(horizontal: 4),
                          width: _currentPage == index ? 10 : 8,
                          height: _currentPage == index ? 10 : 8,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            color: _currentPage == index
                                ? Colors.white
                                : Colors.white.withValues(alpha: 0.4),
                          ),
                        ),
                      ),
                    ),

                    const SizedBox(height: 16),

                    // Title
                    AnimatedSwitcher(
                      duration: const Duration(milliseconds: 300),
                      child: Text(
                        _pages[_currentPage].title,
                        key: ValueKey('title_$_currentPage'),
                        style: GoogleFonts.nunito(
                          fontSize: 42,
                          fontWeight: FontWeight.w800,
                          color: Colors.white,
                        ),
                      ),
                    ),

                    const SizedBox(height: 8),

                    // Subtitle
                    AnimatedSwitcher(
                      duration: const Duration(milliseconds: 300),
                      child: Text(
                        _pages[_currentPage].subtitle,
                        key: ValueKey('subtitle_$_currentPage'),
                        textAlign: TextAlign.center,
                        style: GoogleFonts.nunito(
                          fontSize: 16,
                          fontWeight: FontWeight.w400,
                          color: Colors.white.withValues(alpha: 0.9),
                        ),
                      ),
                    ),

                    const SizedBox(height: 50),
                    // Login button (white)
                    SizedBox(
                      width: double.infinity,
                      height: 54,
                      child: ElevatedButton(
                        onPressed: widget.onLoginPressed,
                        style: ElevatedButton.styleFrom(
                          backgroundColor: Colors.white,
                          foregroundColor: primaryBlue,
                          elevation: 0,
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(14),
                          ),
                        ),
                        child: Text(
                          'Login to my account',
                          style: GoogleFonts.nunito(
                            fontSize: 16,
                            fontWeight: FontWeight.w700,
                            color: primaryBlue,
                          ),
                        ),
                      ),
                    ),

                    const SizedBox(height: 12),

                    // Register button (transparent with border)
                    SizedBox(
                      width: double.infinity,
                      height: 54,
                      child: OutlinedButton(
                        onPressed: widget.onRegisterPressed,
                        style: OutlinedButton.styleFrom(
                          backgroundColor: const Color(0xFF5F9AFF),
                          side: BorderSide.none,
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(14),
                          ),
                        ),
                        child: Text(
                          "I don't have an account",
                          style: GoogleFonts.nunito(
                            fontSize: 16,
                            fontWeight: FontWeight.w600,
                            color: Colors.white.withValues(alpha: 0.9),
                          ),
                        ),
                      ),
                    ),

                    const SizedBox(height: 32),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// Custom painter for the curved blue background
class _CurvedBackgroundPainter extends CustomPainter {
  final Color color;

  _CurvedBackgroundPainter(this.color);

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;

    final path = Path();

    // Start from bottom left
    path.moveTo(0, size.height);

    // Line to top left with curve
    path.lineTo(0, size.height * 0.15);

    // Curved top edge
    path.quadraticBezierTo(
      size.width * 0.5,
      -size.height * 0.08,
      size.width,
      size.height * 0.15,
    );

    // Line to bottom right
    path.lineTo(size.width, size.height);

    // Close path
    path.close();

    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
