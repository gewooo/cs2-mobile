import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class CitisenseTextField extends StatefulWidget {
  final TextEditingController controller;
  final String hintText;
  final IconData? prefixIcon; // Material icon (deprecated, use prefixWidget instead)
  final Widget? prefixWidget; // For custom icons like Font Awesome
  final bool isPassword;
  final Widget? suffixIcon;
  final Color? fillColor;
  final double? borderRadius;
  final double? fontSize;
  final double? hintFontSize;

  const CitisenseTextField({
    super.key,
    required this.controller,
    required this.hintText,
    this.prefixIcon,
    this.prefixWidget,
    this.isPassword = false,
    this.suffixIcon,
    this.fillColor,
    this.borderRadius,
    this.fontSize,
    this.hintFontSize,
  });

  @override
  State<CitisenseTextField> createState() => _CitisenseTextFieldState();
}

class _CitisenseTextFieldState extends State<CitisenseTextField> {
  bool _isObscured = true;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 48,
      child: TextField(
        controller: widget.controller,
        obscureText: widget.isPassword && _isObscured,
        style: GoogleFonts.nunito(fontSize: widget.fontSize),
        decoration: InputDecoration(
          prefixIcon: widget.prefixWidget != null
              ? SizedBox(
                  width: 48,
                  child: Center(child: widget.prefixWidget),
                )
              : (widget.prefixIcon != null 
                  ? SizedBox(
                      width: 48,
                      child: Center(child: Icon(widget.prefixIcon, size: 16)),
                    )
                  : null),
          suffixIcon: widget.isPassword
              ? SizedBox(
                  width: 48,
                  child: Center(
                    child: IconButton(
                      constraints: const BoxConstraints(),
                      padding: EdgeInsets.zero,
                      icon: Icon(
                        _isObscured ? Icons.visibility : Icons.visibility_off,
                        size: 16,
                      ),
                      onPressed: () {
                        setState(() {
                          _isObscured = !_isObscured;
                        });
                      },
                    ),
                  ),
                )
              : widget.suffixIcon,
          hintText: widget.hintText,
          hintStyle: GoogleFonts.nunito(fontSize: widget.hintFontSize),
          filled: true,
          fillColor: widget.fillColor ?? Colors.grey.shade100,
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(widget.borderRadius ?? 14),
            borderSide: BorderSide.none,
          ),
          contentPadding: const EdgeInsets.symmetric(vertical: 16, horizontal: 16),
        ),
      ),
    );
  }
}
