import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:google_fonts/google_fonts.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key, this.onFinished});

  final VoidCallback? onFinished;

  static const String imgProperty1Default =
      "http://localhost:3845/assets/fc31dfac2c88ab62cf3ba711004165869079956d.svg";
  static const String imgProperty1Default1 =
      "http://localhost:3845/assets/fc973c1a3c94011dd6b4aadd2f9d434fd5d22275.svg";
  static const String imgFrame37 =
      "http://localhost:3845/assets/8ee9e6357af516d6743d40a7979a6c5d31ad7ab2.svg";

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _fade;
  late final Animation<double> _scale;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 800),
    );

    _fade = CurvedAnimation(parent: _controller, curve: Curves.easeOut);
    _scale = Tween<double>(begin: 0.9, end: 1.0)
        .animate(CurvedAnimation(parent: _controller, curve: Curves.easeOutBack));

    _controller.forward();

    // After the animation plus a small hold, notify caller
    Future.delayed(const Duration(milliseconds: 1600), () {
      widget.onFinished?.call();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF2a78ff),
      body: SafeArea(
        child: Column(
          children: [
            // Status bar
            Padding(
              padding: const EdgeInsets.all(24.0),
              child: Row(
                children: [
                  Expanded(
                    child: Text(
                      '8:00 AM',
                      style: GoogleFonts.nunito(
                        fontSize: 15,
                        fontWeight: FontWeight.normal,
                        color: Colors.white,
                      ),
                      textAlign: TextAlign.center,
                    ),
                  ),
                  SizedBox(
                    height: 11.333,
                    width: 79.02,
                    child: SvgPicture.network(SplashScreen.imgFrame37),
                  ),
                ],
              ),
            ),
            // Centered content with animation
            Expanded(
              child: Center(
                child: SizedBox(
                  width: 226,
                  height: 226,
                  child: Stack(
                    children: [
                      SvgPicture.network(SplashScreen.imgProperty1Default1),
                      Positioned(
                        left: 226 * 0.2367, // 23.67%
                        top: 226 * 0.2389, // 23.89%
                        right: 226 * 0.2279, // 22.79%
                        bottom: 226 * 0.2257, // 22.57%
                        child: SizedBox(
                          width: 121,
                          height: 121,
                          child: AnimatedBuilder(
                            animation: _controller,
                            builder: (context, child) {
                              return FadeTransition(
                                opacity: _fade,
                                child: ScaleTransition(
                                  scale: _scale,
                                  child: child,
                                ),
                              );
                            },
                            child: Stack(
                              children: [
                                Positioned(
                                  left: 121 * 0.4969, // 49.69%
                                  right: 121 * 0.5, // 50% (since right-1/2)
                                  top: 121 * 0.825, // 82.5%
                                  bottom: 0,
                                  child: SvgPicture.network(SplashScreen.imgProperty1Default),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
