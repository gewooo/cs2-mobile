import 'package:flutter/material.dart';
import 'package:citisense/theme/app_fonts.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CitiSense',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
        scaffoldBackgroundColor: const Color(0xFFF0F2F5),
        useMaterial3: true,
      ),
      home: const MainScreen(),
    );
  }
}

class MainScreen extends StatelessWidget {
  const MainScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFFAFAFA),
      body: Column(
        children: [
          // ==========================================
          //        FIXED TOP NAVIGATION BAR
          // ==========================================
          const TopNavigationBar(),
          
          const Divider(height: 1, color: Color(0xFFEEEEEE)),

          // ==========================================
          //            MAIN BODY CONTENT
          // ==========================================
          Expanded(
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // --- LEFT COLUMN (Menu Only) ---
                const Expanded(
                  flex: 25, 
                  child: LeftSidebar(),
                ),

                // --- MIDDLE COLUMN (Scrollable Feed) ---
                Expanded(
                  flex: 45,
                  child: const MainFeed(),
                ),

                // --- RIGHT COLUMN (Widgets Only) ---
                const Expanded(
                  flex: 30,
                  child: RightSidebar(),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// ==========================================
//          TOP NAVIGATION BAR
// ==========================================

class TopNavigationBar extends StatelessWidget {
  const TopNavigationBar({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 70, // Fixed height for navbar
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.symmetric(horizontal: 20),
      child: Row(
        children: [
          // LEFT PART: Logo + Search
          Expanded(
            flex: 25,
            child: Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: const BoxDecoration(
                    color: Colors.blue,
                    shape: BoxShape.circle,
                  ),
                  child: const FaIcon(FontAwesomeIcons.comment, color: Colors.white, size: 18),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: SizedBox(
                    height: 48,
                    child: TextField(
                      decoration: InputDecoration(
                        contentPadding: const EdgeInsets.symmetric(vertical: 0, horizontal: 16),
                        hintText: 'shytarsier',
                        hintStyle: TextStyle(color: Colors.grey[600], fontSize: 14),
                        prefixIcon: SizedBox(
                          width: 36,
                          child: Center(
                            child: const FaIcon(FontAwesomeIcons.magnifyingGlass, size: 16, color: Colors.grey),
                          ),
                        ),
                        fillColor: const Color(0xFFEFF3F8),
                        filled: true,
                        border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(14),
                          borderSide: BorderSide.none,
                        ),
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 20), // Spacing buffer
              ],
            ),
          ),

          // MIDDLE PART: Center Tabs (Following, For you, Nearby)
          Expanded(
            flex: 45,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                _topTab("Following", false),
                const SizedBox(width: 20),
                _topTab("For you", true),
                const SizedBox(width: 20),
                _topTab("Nearby", false),
              ],
            ),
          ),

          // RIGHT PART: Icons (Home, Grid, Notif, Profile)
          Expanded(
            flex: 30,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                const FaIcon(FontAwesomeIcons.house, color: Colors.blue, size: 18),
                const SizedBox(width: 24),
                const FaIcon(FontAwesomeIcons.grip, color: Colors.grey, size: 18),
                const SizedBox(width: 24),
                const FaIcon(FontAwesomeIcons.bell, color: Colors.grey, size: 18),
                const SizedBox(width: 24),
                const CircleAvatar(
                  radius: 16,
                  backgroundColor: Colors.blueAccent,
                  child: Icon(Icons.person, size: 20, color: Colors.white),
                )
              ],
            ),
          ),
        ],
      ),
    );
  }

  static Widget _topTab(String text, bool isActive) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      decoration: isActive ? BoxDecoration(
        color: const Color(0xFFEAF6FF),
        borderRadius: BorderRadius.circular(20)
      ) : null,
      child: Text(
        text,
        style: isActive ? AppFonts.bodyMedium(color: Colors.blue) : AppFonts.bodyMedium(color: Colors.grey),
      ),
    );
  }
}

// ==========================================
//           LEFT SIDEBAR (Menu Only)
// ==========================================

class LeftSidebar extends StatefulWidget {
  const LeftSidebar({super.key});

  @override
  State<LeftSidebar> createState() => _LeftSidebarState();
}

class _LeftSidebarState extends State<LeftSidebar> {
  bool _complaintsOpen = false;

  @override
  Widget build(BuildContext context) {
    // Removed Logo & Search from here as they are now in TopNavBar
    return SingleChildScrollView(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // User Profile Mini
          Row(
            children: [
              const CircleAvatar(
                radius: 20,
                backgroundColor: Colors.blueAccent,
                child: Icon(Icons.person, color: Colors.white),
              ),
              const SizedBox(width: 12),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text("shytarsier #0816", style: AppFonts.bodyMedium()),
                ],
              ),
            ],
          ),
          const SizedBox(height: 30),

          // Navigation Menu
          _navItem(FontAwesomeIcons.squarePlus, "Create feedback", color: Colors.blue),
          _navItem(FontAwesomeIcons.compass, "Explore"),
          _navItem(FontAwesomeIcons.user, "Following"),
          _navItem(FontAwesomeIcons.bookmark, "Saved"),

          const SizedBox(height: 30),

          // My Feedbacks Section
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text("My Feedbacks", style: AppFonts.heading3()),
              IconButton(
                onPressed: () {},
                icon: const Icon(Icons.refresh, size: 18, color: Colors.grey),
                padding: EdgeInsets.zero,
                constraints: const BoxConstraints(),
              ),
            ],
          ),
          const SizedBox(height: 15),

          // Collapsible Menu
          GestureDetector(
            onTap: () => setState(() => _complaintsOpen = !_complaintsOpen),
            child: _navItem(FontAwesomeIcons.triangleExclamation, "Complaints", color: Colors.red, isExpanded: true, isOpen: _complaintsOpen),
          ),
          if (_complaintsOpen)
            Padding(
              padding: const EdgeInsets.only(left: 40, bottom: 10),
              child: Column(
                children: [
                  _subNavItem(FontAwesomeIcons.circleCheck, "Resolved", Colors.blue),
                  _subNavItem(FontAwesomeIcons.screwdriverWrench, "In Progress", Colors.green, isActive: true),
                  _subNavItem(FontAwesomeIcons.pause, "On hold", Colors.grey),
                ],
              ),
            ),

          _navItem(FontAwesomeIcons.lightbulb, "Suggestions", color: Colors.amber),
          _navItem(FontAwesomeIcons.thumbsUp, "Compliments", color: Colors.blue),
        ],
      ),
    );
  }

  Widget _navItem(IconData icon, String text, {Color color = Colors.black54, bool isExpanded = false, bool isOpen = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 12),
      child: Row(
        children: [
          Icon(icon, color: color, size: 24),
          const SizedBox(width: 16),
          Expanded(
            child: Text(text, style: AppFonts.bodyMedium()),
          ),
          if (isExpanded) FaIcon(isOpen ? FontAwesomeIcons.chevronUp : FontAwesomeIcons.chevronDown, color: Colors.grey, size: 14),
        ],
      ),
    );
  }

  Widget _subNavItem(IconData icon, String text, Color iconColor, {bool isActive = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(
        children: [
          Icon(icon, color: iconColor, size: 20),
          const SizedBox(width: 12),
          Text(text, style: isActive ? AppFonts.bodyMedium() : AppFonts.bodySmall()),
          if (isActive) ...[
            const Spacer(),
            Container(
              width: 6,
              height: 6,
              decoration: const BoxDecoration(
                color: Colors.green,
                shape: BoxShape.circle,
              ),
            )
          ]
        ],
      ),
    );
  }
}

// ==========================================
//           MIDDLE COLUMN (Feed Only)
// ==========================================

class MainFeed extends StatelessWidget {
  const MainFeed({super.key});

  @override
  Widget build(BuildContext context) {
    // Removed Top Tabs ("Following/For you") as they are now in TopNavBar
    return ScrollConfiguration(
      behavior: ScrollConfiguration.of(context).copyWith(scrollbars: false),
      child: ListView(
        padding: const EdgeInsets.all(0),
        children: [
          // Share your experience card
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: Container(
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(12),
                boxShadow: [
                  BoxShadow(
                    color: Colors.grey.withValues(alpha: 0.08),
                    blurRadius: 8,
                    offset: const Offset(0, 2),
                  )
                ],
              ),
              padding: const EdgeInsets.all(16),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const CircleAvatar(
                    backgroundColor: Colors.blueAccent,
                    child: Icon(Icons.person, color: Colors.white),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                          decoration: BoxDecoration(
                            color: const Color(0xFFF5F7F9),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Row(
                            children: [
                              Text("Share your experience with us", style: AppFonts.bodySmall()),
                              const Spacer(),
                              const FaIcon(FontAwesomeIcons.image, color: Colors.green, size: 18),
                              const SizedBox(width: 8),
                              const FaIcon(FontAwesomeIcons.locationDot, color: Colors.red, size: 18),
                              const SizedBox(width: 8),
                              const FaIcon(FontAwesomeIcons.comment, color: Colors.amber, size: 18),
                              const SizedBox(width: 8),
                              const FaIcon(FontAwesomeIcons.images, color: Colors.blue, size: 18),
                            ],
                          ),
                        ),
                      ],
                    ),
                  )
                ],
              ),
            ),
          ),

          // The Posts
          const PostWidget(),
          PostWidgetNoImageWrapper(),
        ],
      ),
    );
  }
}

class PostWidget extends StatelessWidget {
  const PostWidget({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(12),
        child: Container(
          decoration: BoxDecoration(
            color: Colors.white,
            boxShadow: [
              BoxShadow(
                color: Colors.grey.withValues(alpha: 0.08),
                blurRadius: 8,
                offset: const Offset(0, 2),
              )
            ],
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header and Content with padding
              Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const CircleAvatar(backgroundColor: Colors.blueAccent, child: Icon(Icons.person, color: Colors.white)),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  Text("shytarsier #0816", style: AppFonts.bodyMedium()),
                                  const SizedBox(width: 4),
                                  Text("• Follow", style: AppFonts.bodyMedium(color: Colors.blue)),
                                  const Spacer(),
                                  const Icon(Icons.bookmark, color: Colors.blue, size: 20),
                                ],
                              ),
                              const SizedBox(height: 2),
                              Row(
                                children: [
                                  Text("16h ago", style: AppFonts.caption()),
                                  const SizedBox(width: 8),
                                  _tag(Icons.emoji_objects, "Complaint", Colors.amber),
                                  const SizedBox(width: 8),
                                  _tag(Icons.medical_services, "Health", Colors.blue),
                                  const SizedBox(width: 8),
                                  _tag(Icons.location_on, "San Vicente", Colors.green),
                                  const SizedBox(width: 8),
                                  const Icon(Icons.verified, size: 14, color: Colors.blue),
                                  Text(" Verified post", style: AppFonts.caption()),
                                ],
                              )
                            ],
                          ),
                        )
                      ],
                    ),
                    const SizedBox(height: 12),

                    // Content Text
                    Text(
                      "Nakakapundi na talaga yung health services dito sa amin. Jusko po, kanina pumunta ako sa health center kasi may ubo at lagna...",
                      style: AppFonts.bodyMedium(),
                    ),
                  ],
                ),
              ),
              
              // Image (Full-width, no padding)
              AspectRatio(
                aspectRatio: 1.0,
                child: Container(
                  width: double.infinity,
                  decoration: BoxDecoration(
                    color: Colors.grey[300],
                    image: const DecorationImage(
                      image: NetworkImage("https://images.unsplash.com/photo-1577086663218-9646c311c62b?q=80&w=2831&auto=format&fit=crop"), 
                      fit: BoxFit.cover,
                    ),
                  ),
                ),
              ),

              // Verification Section - Help us verify
              Container(
                width: double.infinity,
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                decoration: BoxDecoration(
                  color: const Color(0xFF00BB3E).withValues(alpha: 0.04),
                  border: Border(
                    left: BorderSide(color: const Color(0xFF00BB3E).withValues(alpha: 0.2), width: 4),
                  ),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("Help us verify this information", style: AppFonts.bodyMedium()),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
                      decoration: BoxDecoration(
                        color: const Color(0xFF00BB3E).withValues(alpha: 0.08),
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Text(
                        "Confirm",
                        style: AppFonts.bodySmall(color: const Color(0xFF00BB3E)),
                      ),
                    ),
                  ],
                ),
              ),

              // Verification Section - Feedback resolved
              Container(
                width: double.infinity,
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                decoration: BoxDecoration(
                  color: const Color(0xFF2A78FF).withValues(alpha: 0.04),
                  border: Border(
                    left: BorderSide(color: const Color(0xFF2A78FF).withValues(alpha: 0.2), width: 4),
                  ),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("This feedback is resolved.", style: AppFonts.bodyMedium()),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
                      decoration: BoxDecoration(
                        color: const Color(0xFF2A78FF).withValues(alpha: 0.08),
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Text(
                        "View details",
                        style: AppFonts.bodySmall(color: const Color(0xFF2A78FF)),
                      ),
                    ),
                  ],
                ),
              ),

              Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const SizedBox(height: 0),

                    // Action Buttons
                    Row(
                      children: [
                        const Icon(Icons.favorite, color: Colors.red, size: 22),
                        const SizedBox(width: 8),
                        Text("168", style: AppFonts.bodyMedium()),
                        
                        const Spacer(),
                        
                        const Icon(Icons.chat_bubble_outline, color: Colors.grey, size: 20),
                        const SizedBox(width: 8),
                        Text("16", style: AppFonts.bodyMedium()),
                        
                        const Spacer(),
                        
                        const Icon(Icons.share, color: Colors.grey, size: 20),
                        const SizedBox(width: 8),
                        Text("32", style: AppFonts.bodyMedium()),
                      ],
                    )
                  ],
                ),
              )
            ],
          ),
        ),
      ),
    );
  }

  static Widget _tag(IconData icon, String text, Color color) {
    return Row(
      children: [
        Icon(icon, size: 10, color: color),
        const SizedBox(width: 2),
        Text(text, style: AppFonts.caption()),
      ],
    );
  }
}

// ==========================================
//    POST WIDGET (No Image - Caption Only)
// ==========================================

class PostWidgetNoImage extends StatelessWidget {
  const PostWidgetNoImage({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: Colors.grey.withValues(alpha: 0.08),
              blurRadius: 8,
              offset: const Offset(0, 2),
            )
          ],
        ),
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const CircleAvatar(
                  backgroundColor: Colors.blueAccent,
                  child: Icon(Icons.person, color: Colors.white),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Text("boldwalker #1234", style: AppFonts.bodyMedium()),
                          const SizedBox(width: 4),
                          Text("• Follow", style: AppFonts.bodyMedium(color: Colors.blue)),
                          const Spacer(),
                          const Icon(Icons.bookmark, color: Colors.blue, size: 20),
                        ],
                      ),
                      const SizedBox(height: 2),
                      Row(
                        children: [
                          Text("8h ago", style: AppFonts.caption()),
                          const SizedBox(width: 8),
                          _tag(Icons.emoji_objects, "Suggestion", Colors.amber),
                          const SizedBox(width: 8),
                          _tag(Icons.public, "Public", Colors.green),
                          const SizedBox(width: 8),
                          const Icon(Icons.verified, size: 14, color: Colors.blue),
                          Text(" Verified post", style: AppFonts.caption()),
                        ],
                      )
                    ],
                  ),
                )
              ],
            ),

            const SizedBox(height: 12),

            // Content Text Only (No Image)
            Text(
              "Great news! Our city just launched a new community program for youth education. This is a wonderful opportunity for our young people to develop new skills and connect with mentors. I encourage everyone to spread the word!",
              style: AppFonts.bodyMedium(),
            ),

            const SizedBox(height: 15),
          ],
        ),
      ),
    );
  }

  static Widget _tag(IconData icon, String text, Color color) {
    return Row(
      children: [
        Icon(icon, size: 10, color: color),
        const SizedBox(width: 2),
        Text(text, style: AppFonts.caption()),
      ],
    );
  }
}

// ==========================================
// POST WIDGET (No Image - With Verification)
// ==========================================

class PostWidgetNoImageWrapper extends StatelessWidget {
  const PostWidgetNoImageWrapper({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: Colors.grey.withValues(alpha: 0.08),
              blurRadius: 8,
              offset: const Offset(0, 2),
            )
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Main content with padding
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Header
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const CircleAvatar(
                        backgroundColor: Colors.blueAccent,
                        child: Icon(Icons.person, color: Colors.white),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Text("boldwalker #1234", style: AppFonts.bodyMedium()),
                                const SizedBox(width: 4),
                                Text("• Follow", style: AppFonts.bodyMedium(color: Colors.blue)),
                                const Spacer(),
                                const Icon(Icons.bookmark, color: Colors.blue, size: 20),
                              ],
                            ),
                            const SizedBox(height: 2),
                            Row(
                              children: [
                                Text("8h ago", style: AppFonts.caption()),
                                const SizedBox(width: 8),
                                _tag(Icons.emoji_objects, "Suggestion", Colors.amber),
                                const SizedBox(width: 8),
                                _tag(Icons.public, "Public", Colors.green),
                                const SizedBox(width: 8),
                                const Icon(Icons.verified, size: 14, color: Colors.blue),
                                Text(" Verified post", style: AppFonts.caption()),
                              ],
                            )
                          ],
                        ),
                      )
                    ],
                  ),

                  const SizedBox(height: 12),

                  // Content Text Only (No Image)
                  Text(
                    "Great news! Our city just launched a new community program for youth education. This is a wonderful opportunity for our young people to develop new skills and connect with mentors. I encourage everyone to spread the word!",
                    style: AppFonts.bodyMedium(),
                  ),

                  const SizedBox(height: 15),
                ],
              ),
            ),

            // Verification Section - Help us verify
            Container(
              width: double.infinity,
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
              decoration: BoxDecoration(
                color: const Color(0xFF00BB3E).withValues(alpha: 0.04),
                border: Border(
                  left: BorderSide(color: const Color(0xFF00BB3E).withValues(alpha: 0.2), width: 4),
                ),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text("Help us verify this information", style: AppFonts.bodyMedium()),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
                    decoration: BoxDecoration(
                      color: const Color(0xFF00BB3E).withValues(alpha: 0.08),
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Text(
                      "Confirm",
                      style: AppFonts.bodySmall(color: const Color(0xFF00BB3E)),
                    ),
                  ),
                ],
              ),
            ),

            // Verification Section - Feedback resolved
            Container(
              width: double.infinity,
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
              decoration: BoxDecoration(
                color: const Color(0xFF2A78FF).withValues(alpha: 0.04),
                border: Border(
                  left: BorderSide(color: const Color(0xFF2A78FF).withValues(alpha: 0.2), width: 4),
                ),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text("This feedback is resolved.", style: AppFonts.bodyMedium()),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
                    decoration: BoxDecoration(
                      color: const Color(0xFF2A78FF).withValues(alpha: 0.08),
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Text(
                      "View details",
                      style: AppFonts.bodySmall(color: const Color(0xFF2A78FF)),
                    ),
                  ),
                ],
              ),
            ),

            // Action Buttons
            Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                children: [
                  const Icon(Icons.favorite, color: Colors.red, size: 22),
                  const SizedBox(width: 8),
                  Text("245", style: AppFonts.bodyMedium()),
                  
                  const Spacer(),
                  
                  const Icon(Icons.chat_bubble_outline, color: Colors.grey, size: 20),
                  const SizedBox(width: 8),
                  Text("32", style: AppFonts.bodyMedium()),
                  
                  const Spacer(),
                  
                  const Icon(Icons.share, color: Colors.grey, size: 20),
                  const SizedBox(width: 8),
                  Text("89", style: AppFonts.bodyMedium()),
                ],
              ),
            )
          ],
        ),
      ),
    );
  }

  static Widget _tag(IconData icon, String text, Color color) {
    return Row(
      children: [
        Icon(icon, size: 10, color: color),
        const SizedBox(width: 2),
        Text(text, style: AppFonts.caption()),
      ],
    );
  }
}

// ==========================================
//           RIGHT SIDEBAR (Widgets Only)
// ==========================================

class RightSidebar extends StatelessWidget {
  const RightSidebar({super.key});

  @override
  Widget build(BuildContext context) {
    // Removed Top Icons (Home/Grid/Notif) as they are now in TopNavBar
    return SingleChildScrollView(
      padding: const EdgeInsets.all(20),
      child: Column(
        children: [
          // "What's happening" Card
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              boxShadow: [
                BoxShadow(
                  color: Colors.grey.withValues(alpha: 0.05),
                  blurRadius: 10,
                  offset: const Offset(0, 4),
                )
              ]
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("What's happening", style: AppFonts.heading3()),
                    IconButton(
                      onPressed: () {},
                      icon: const Icon(Icons.refresh, size: 18, color: Colors.grey),
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                _trendingItem("fire", "bastos na employee sa city hall"),
                _trendingItem("2", "sirang daan anonas"),
                _trendingItem("3", "basura san vicente"),
                _trendingItem("4", "traffic sa 168"),
                const SizedBox(height: 16),
                Row(
                  children: [
                    const SizedBox(
                      width: 16, 
                      height: 16, 
                      child: CircularProgressIndicator(strokeWidth: 2, color: Colors.blueAccent)
                    ),
                    const SizedBox(width: 10),
                    Text("Almost done, looking for buzz...", style: AppFonts.caption()),
                  ],
                )
              ],
            ),
          ),

          const SizedBox(height: 20),

          // "Recent from Following" Card
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
               boxShadow: [
                BoxShadow(
                  color: Colors.grey.withValues(alpha: 0.05),
                  blurRadius: 10,
                  offset: const Offset(0, 4),
                )
              ]
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("Recent from Following", style: AppFonts.heading3()),
                    IconButton(
                      onPressed: () {},
                      icon: const Icon(Icons.refresh, color: Colors.grey, size: 18),
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                _followingItem("pinkpanther", Colors.pink, "2 new posts"),
                _followingItem("bravetamaraw", Colors.brown, "1 new post"),
                _followingItem("timidshark", Colors.purple, "4 new posts"),
              ],
            ),
          ),
        ],
      ),
    );
  }

  static Widget _trendingItem(String iconOrNum, String text) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(
        children: [
          SizedBox(
            width: 24,
            child: iconOrNum == "fire" 
              ? const Icon(Icons.local_fire_department, color: Colors.red, size: 20)
              : Text(iconOrNum, style: AppFonts.heading1(color: Colors.blue)),
          ),
          const SizedBox(width: 12),
          Expanded(child: Text(text, style: AppFonts.bodyMedium())),
          Icon(Icons.north_east, size: 14, color: Colors.grey[400]),
        ],
      ),
    );
  }

  static Widget _followingItem(String name, Color color, String status) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(
        children: [
          CircleAvatar(
            radius: 16,
            backgroundColor: color,
            child: const Icon(Icons.person, color: Colors.white, size: 16),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text("$name #0816", style: AppFonts.bodySmall()),
              ],
            )
          ),
          Container(
            width: 6, 
            height: 6, 
            decoration: const BoxDecoration(color: Colors.green, shape: BoxShape.circle)
          ),
          const SizedBox(width: 6),
          Text(status, style: AppFonts.caption()),
        ],
      ),
    );
  }
}



