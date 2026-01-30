import 'package:google_fonts/google_fonts.dart';
import 'package:flutter/material.dart';

/// Centralized font configuration for the entire app
/// All screens should use these TextStyle helpers to maintain consistency

class AppFonts {
  // Heading styles
  static TextStyle heading1({Color color = const Color(0xFF333333)}) {
    return GoogleFonts.nunito(
      fontWeight: FontWeight.w700,
      fontSize: 28,
      color: color,
    );
  }

  static TextStyle heading2({Color color = const Color(0xFF333333)}) {
    return GoogleFonts.nunito(
      fontWeight: FontWeight.w700,
      fontSize: 24,
      color: color,
    );
  }

  static TextStyle heading3({Color color = const Color(0xFF333333)}) {
    return GoogleFonts.nunito(
      fontWeight: FontWeight.w700,
      fontSize: 20,
      color: color,
    );
  }

  // Body styles
  static TextStyle bodyLarge({Color color = const Color(0xFF333333)}) {
    return GoogleFonts.nunito(
      fontWeight: FontWeight.w500,
      fontSize: 18,
      color: color,
    );
  }

  static TextStyle bodyMedium({Color color = const Color(0xFF333333)}) {
    return GoogleFonts.nunito(
      fontWeight: FontWeight.w400,
      fontSize: 16,
      color: color,
    );
  }

  static TextStyle bodySmall({Color color = const Color(0xFF666666)}) {
    return GoogleFonts.nunito(
      fontWeight: FontWeight.w400,
      fontSize: 14,
      color: color,
    );
  }

  // Button styles
  static TextStyle button({Color color = Colors.white}) {
    return GoogleFonts.nunito(
      fontWeight: FontWeight.w600,
      fontSize: 16,
      color: color,
    );
  }

  // Caption styles
  static TextStyle caption({Color color = const Color(0xFF999999)}) {
    return GoogleFonts.nunito(
      fontWeight: FontWeight.w400,
      fontSize: 12,
      color: color,
    );
  }

  // Custom style helper
  static TextStyle custom({
    required double fontSize,
    FontWeight fontWeight = FontWeight.w400,
    Color color = const Color(0xFF333333),
    double letterSpacing = 0,
    double height = 1.5,
  }) {
    return GoogleFonts.nunito(
      fontSize: fontSize,
      fontWeight: fontWeight,
      color: color,
      letterSpacing: letterSpacing,
      height: height,
    );
  }
}
