import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

ThemeData buildAppTheme(Color seedColor) {
  final base = ThemeData(
    colorScheme: ColorScheme.fromSeed(seedColor: seedColor),
    useMaterial3: true,
    textTheme: GoogleFonts.nunitoTextTheme(),
  );
  return base;
}
