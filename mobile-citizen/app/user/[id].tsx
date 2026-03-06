import React, { useState, useRef, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import Svg, { Path, Circle, Ellipse } from 'react-native-svg';
import { Colors } from '@/constants/colors';
import { useFeedback } from '@/contexts/FeedbackContext';
import { useActivity } from '@/contexts/ActivityContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Icons
function BackIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#374151" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function MoreIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={1} fill="#374151" />
      <Circle cx={12} cy={5} r={1} fill="#374151" />
      <Circle cx={12} cy={19} r={1} fill="#374151" />
    </Svg>
  );
}

// Cute tarsier avatar illustration
function TarsierAvatar({ size = 70 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      {/* Background circle */}
      <Circle cx={60} cy={60} r={60} fill="#E8F4FD" />
      {/* Body */}
      <Ellipse cx={60} cy={85} rx={35} ry={25} fill="#8B7355" />
      {/* Face */}
      <Circle cx={60} cy={55} r={30} fill="#A0866C" />
      {/* Inner face */}
      <Ellipse cx={60} cy={60} rx={22} ry={18} fill="#C4AA8C" />
      {/* Big eyes - left */}
      <Circle cx={48} cy={52} r={14} fill="#FFFFFF" />
      <Circle cx={48} cy={52} r={12} fill="#2C1810" />
      <Circle cx={51} cy={49} r={4} fill="#FFFFFF" />
      {/* Big eyes - right */}
      <Circle cx={72} cy={52} r={14} fill="#FFFFFF" />
      <Circle cx={72} cy={52} r={12} fill="#2C1810" />
      <Circle cx={75} cy={49} r={4} fill="#FFFFFF" />
      {/* Nose */}
      <Ellipse cx={60} cy={65} rx={4} ry={3} fill="#6B4D3A" />
      {/* Mouth */}
      <Path d="M55 72 Q60 76 65 72" stroke="#6B4D3A" strokeWidth={2} fill="none" strokeLinecap="round" />
      {/* Ears */}
      <Ellipse cx={30} cy={45} rx={10} ry={12} fill="#A0866C" />
      <Ellipse cx={30} cy={45} rx={6} ry={8} fill="#DEB8A0" />
      <Ellipse cx={90} cy={45} rx={10} ry={12} fill="#A0866C" />
      <Ellipse cx={90} cy={45} rx={6} ry={8} fill="#DEB8A0" />
    </Svg>
  );
}

const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill={filled ? '#EF4444' : 'none'}>
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke={filled ? '#EF4444' : '#6B7280'} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CommentIcon = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ShareIcon = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const BookmarkIcon = ({ filled = false }: { filled?: boolean }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill={filled ? Colors.primary : 'none'}>
    <Path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" stroke={filled ? Colors.primary : Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// Category icons
const ComplaintIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M12 9v4M12 17h.01" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const SuggestionIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={5} stroke="#6B7280" strokeWidth={2} />
    <Path d="M12 1v6M12 17v6M23 12h-6M7 12H1" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const ComplimentIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const LocationPinIconSmall = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx={12} cy={10} r={3} stroke="#6B7280" strokeWidth={2} />
  </Svg>
);

const categoryIcons: Record<string, string> = {
  Complaint: '🔧',
  Suggestion: '💡',
  Compliment: '⭐',
};

const CategoryIconComponent = ({ category }: { category: string }) => {
  switch (category) {
    case 'Complaint':
      return <ComplaintIcon />;
    case 'Suggestion':
      return <SuggestionIcon />;
    case 'Compliment':
      return <ComplimentIcon />;
    default:
      return null;
  }
};

const subcategoryIcons: Record<string, string> = {
  Health: '🏥',
  Infrastructure: '🏗️',
  'Social Welfare': '🤝',
  Environment: '🌳',
  'Peace and Order': '👮',
  'Public Facilities': '🏢',
  'Economic Services': '💼',
  Agriculture: '🌾',
  Education: '📚',
  Housing: '🏠',
  Tourism: '✈️',
  Transportation: '🚌',
};

// Image Carousel Component
function ImageCarousel({ images }: { images: string[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: any) => {
    const slideWidth = SCREEN_WIDTH;
    const offset = event.nativeEvent.contentOffset.x;
    const index = Math.round(offset / slideWidth);
    setActiveIndex(index);
  };

  return (
    <View style={styles.carouselContainer}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {images.map((image, index) => (
          <Image key={index} source={{ uri: image }} style={styles.carouselImage} resizeMode="cover" />
        ))}
      </ScrollView>
      {images.length > 1 && (
        <View style={styles.dotsContainer}>
          {images.map((_, index) => (
            <View key={index} style={[styles.dot, index === activeIndex ? styles.dotActive : styles.dotInactive]} />
          ))}
        </View>
      )}
    </View>
  );
}

// Mock user data
const mockUsers: Record<string, any> = {
  'user-1': {
    id: 'user-1',
    name: 'shytarsier',
    citiId: '#0816',
    posts: 12,
    followers: 45,
    following: 23,
    isFollowing: false,
  },
  'user-2': {
    id: 'user-2',
    name: 'bravetamaraw',
    citiId: '#0408',
    posts: 8,
    followers: 32,
    following: 18,
    isFollowing: true,
  },
  'user-3': {
    id: 'user-3',
    name: 'pinkpanther',
    citiId: '#1234',
    posts: 15,
    followers: 67,
    following: 31,
    isFollowing: false,
  },
};

type TabType = 'feedback' | 'reposts' | 'likes';

export default function UserProfileScreen() {
  const { id } = useLocalSearchParams();
  const userId = Array.isArray(id) ? id[0] : id || 'user-1';
  const user = mockUsers[userId] || mockUsers['user-1'];
  const { feedbacks, likeFeedback, saveFeedback } = useFeedback();
  const { addActivity } = useActivity();
  
  const [selectedTab, setSelectedTab] = useState<TabType>('feedback');
  const [isFollowing, setIsFollowing] = useState(user.isFollowing);

  const handleFollow = () => {
    const newFollowState = !isFollowing;
    setIsFollowing(newFollowState);
    
    // Log activity
    if (newFollowState) {
      addActivity({
        type: 'follow',
        title: 'Followed a user',
        description: `Started following ${user.name} ${user.citiId}`,
        relatedId: userId,
      });
    } else {
      addActivity({
        type: 'unfollow',
        title: 'Unfollowed a user',
        description: `Unfollowed ${user.name} ${user.citiId}`,
        relatedId: userId,
      });
    }
  };

  // Get user's posts with memoization
  const userPosts = useMemo(() => {
    return feedbacks
      .filter(f => f.author.id === userId)
      .map(f => ({
        id: f.id,
        author: {
          name: f.author.name,
          citiId: f.author.citiId,
          avatar: f.author.avatar || '',
        },
        timestamp: f.timestamp,
        category: f.category,
        subcategory: f.subcategory,
        location: f.location,
        isVerifiedPost: f.isVerifiedPost,
        content: f.content,
        images: f.images,
        verificationStatus: f.verificationStatus,
        resolutionStatus: f.resolutionStatus,
        likes: f.likes,
        comments: f.comments,
        shares: f.shares,
        isLiked: f.isLiked,
        isSaved: f.isSaved,
      }));
  }, [feedbacks, userId]);

  // Get posts liked by this user (not their own posts that are liked)
  const likedPosts = useMemo(() => {
    return feedbacks
      .filter(f => f.isLiked) // All posts that current user has liked
      .map(f => ({
        id: f.id,
        author: {
          name: f.author.name,
          citiId: f.author.citiId,
          avatar: f.author.avatar || '',
        },
        timestamp: f.timestamp,
        category: f.category,
        subcategory: f.subcategory,
        location: f.location,
        isVerifiedPost: f.isVerifiedPost,
        content: f.content,
        images: f.images,
        verificationStatus: f.verificationStatus,
        resolutionStatus: f.resolutionStatus,
        likes: f.likes,
        comments: f.comments,
        shares: f.shares,
        isLiked: f.isLiked,
        isSaved: f.isSaved,
      }));
  }, [feedbacks]);

  // Calculate actual stats
  const actualStats = useMemo(() => ({
    posts: userPosts.length,
    followers: user.followers, // Would come from backend
    following: user.following, // Would come from backend
  }), [userPosts.length, user.followers, user.following]);

  const displayPosts = selectedTab === 'feedback' ? userPosts : selectedTab === 'likes' ? likedPosts : [];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1} ellipsizeMode="tail">
          {user.name} {user.citiId}'s profile
        </Text>
        <TouchableOpacity style={styles.moreButton}>
          <MoreIcon />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Section - Horizontal Layout */}
        <View style={styles.profileSection}>
          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <TarsierAvatar size={70} />
          </View>
          
          {/* Info */}
          <View style={styles.profileInfo}>
            <Text style={styles.username}>
              {user.name} <Text style={styles.userTag}>{user.citiId}</Text>
            </Text>
            
            {/* Stats - Using actual counts */}
            <View style={styles.statsRow}>
              <Text style={styles.statText}><Text style={styles.statNumber}>{actualStats.posts}</Text> posts</Text>
              <Text style={styles.statText}><Text style={styles.statNumber}>{actualStats.followers}</Text> followers</Text>
              <Text style={styles.statText}><Text style={styles.statNumber}>{actualStats.following}</Text> following</Text>
            </View>
          </View>
          
          {/* Follow Button */}
          <View style={styles.profileActions}>
            <TouchableOpacity
              style={[styles.followButton, isFollowing && styles.followingButton]}
              onPress={handleFollow}
            >
              <Text style={[styles.followButtonText, isFollowing && styles.followingButtonText]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsRow}>
          <TouchableOpacity 
            style={[styles.tabButton, selectedTab === 'feedback' && styles.tabButtonActive]}
            onPress={() => setSelectedTab('feedback')}
          >
            <Text style={[styles.tabText, selectedTab === 'feedback' && styles.tabTextActive]}>Feedback</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tabButton, selectedTab === 'reposts' && styles.tabButtonActive]}
            onPress={() => setSelectedTab('reposts')}
          >
            <Text style={[styles.tabText, selectedTab === 'reposts' && styles.tabTextActive]}>Reposts</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tabButton, selectedTab === 'likes' && styles.tabButtonActive]}
            onPress={() => setSelectedTab('likes')}
          >
            <Text style={[styles.tabText, selectedTab === 'likes' && styles.tabTextActive]}>Likes</Text>
          </TouchableOpacity>
        </View>

        {/* Feed Posts */}
        <View style={styles.feedSection}>
          {displayPosts.length > 0 ? (
            displayPosts.map((post) => (
              <View key={post.id} style={styles.feedPostCard}>
                {/* Header Row */}
                <View style={styles.feedPostHeader}>
                  <TouchableOpacity 
                    style={styles.feedAvatarContainer}
                    onPress={() => router.push(`/user/${post.author.name === user.name ? userId : 'user-1'}`)}
                  >
                    <View style={styles.feedAvatar}>
                      <Text style={styles.feedAvatarText}>{post.author.name[0].toUpperCase()}</Text>
                    </View>
                  </TouchableOpacity>
                  <View style={styles.feedHeaderInfo}>
                    <View style={styles.feedAuthorRow}>
                      <TouchableOpacity onPress={() => router.push(`/user/${post.author.name === user.name ? userId : 'user-1'}`)}>
                        <Text style={styles.feedAuthorName}>{post.author.name}</Text>
                      </TouchableOpacity>
                      <Text style={styles.feedCitiId}>{post.author.citiId}</Text>
                    </View>
                    <View style={styles.feedMetaRow}>
                      <Text style={styles.feedMetaText}>{post.timestamp}</Text>
                      <Text style={styles.feedMetaText}>·</Text>
                      <View style={styles.metaTag}>
                        <CategoryIconComponent category={post.category} />
                        <Text style={styles.metaTagText}>{post.category}</Text>
                      </View>
                      <View style={styles.metaTag}>
                        <Text style={styles.metaTagText}>{subcategoryIcons[post.subcategory] || '📋'} {post.subcategory}</Text>
                      </View>
                      <View style={styles.metaTag}>
                        <LocationPinIconSmall />
                        <Text style={styles.metaTagText}>{post.location}</Text>
                      </View>
                      {post.isVerifiedPost && (
                        <View style={styles.verifiedTag}>
                          <Text style={styles.verifiedTagText}>✓ Verified post</Text>
                        </View>
                      )}
                    </View>
                  </View>
                  <TouchableOpacity style={styles.feedBookmarkButton} onPress={() => saveFeedback(post.id)}>
                    <BookmarkIcon filled={post.isSaved} />
                  </TouchableOpacity>
                </View>

                {/* Content */}
                <Text style={styles.feedPostContent} numberOfLines={3}>{post.content}</Text>

                {/* Image Carousel */}
                {post.images && post.images.length > 0 && <ImageCarousel images={post.images} />}

                {/* Resolution Section - Only show if verified */}
                {post.isVerifiedPost && post.resolutionStatus === 'resolved' && (
                  <View style={styles.feedResolutionRow}>
                    <Text style={styles.feedResolutionText}>This feedback is resolved.</Text>
                    <TouchableOpacity style={styles.feedViewDetailsButton}>
                      <Text style={styles.feedViewDetailsText}>View details</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* In Progress Section - Only show if verified */}
                {post.isVerifiedPost && post.resolutionStatus === 'in-progress' && (
                  <View style={styles.feedResolutionRow}>
                    <Text style={styles.feedResolutionText}>This feedback is being addressed.</Text>
                    <TouchableOpacity style={styles.feedViewDetailsButton}>
                      <Text style={styles.feedViewDetailsText}>View details</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* Actions Row */}
                <View style={styles.feedActionsRow}>
                  <TouchableOpacity style={styles.feedActionButton} onPress={() => likeFeedback(post.id)}>
                    <HeartIcon filled={post.isLiked} />
                    <Text style={[styles.feedActionText, post.isLiked && styles.feedActionTextLiked]}>{post.likes}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.feedActionButton}>
                    <CommentIcon />
                    <Text style={styles.feedActionText}>{post.comments}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.feedActionButton}>
                    <ShareIcon />
                    <Text style={styles.feedActionText}>{post.shares}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                {selectedTab === 'feedback' && "No feedback posts yet."}
                {selectedTab === 'reposts' && "No reposts yet."}
                {selectedTab === 'likes' && "No liked posts yet."}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  moreButton: {
    padding: 4,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  avatarContainer: {
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  username: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  userTag: {
    fontSize: 14,
    fontWeight: '400',
    color: '#6B7280',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statText: {
    fontSize: 13,
    color: '#6B7280',
  },
  statNumber: {
    fontWeight: '700',
    color: '#1F2937',
  },
  profileActions: {
    alignItems: 'flex-end',
  },
  followButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    minWidth: 100,
  },
  followingButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  followButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  followingButtonText: {
    color: Colors.primary,
  },
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabButtonActive: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#6B7280',
  },
  tabTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  feedSection: {
    paddingBottom: 16,
  },
  feedPostCard: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  feedPostHeader: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  feedAvatarContainer: {
    marginRight: 12,
  },
  feedAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedAvatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  feedHeaderInfo: {
    flex: 1,
  },
  feedAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  feedAuthorName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  feedCitiId: {
    fontSize: 14,
    color: '#6B7280',
  },
  feedMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  feedMetaText: {
    fontSize: 12,
    color: '#6B7280',
  },
  metaTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  metaTagText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  categoryTag: {
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  categoryTagText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  verifiedTag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.primary,
    backgroundColor: 'transparent',
  },
  verifiedTagText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
  },
  feedVerifiedText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '500',
  },
  feedBookmarkButton: {
    padding: 4,
  },
  feedPostContent: {
    fontSize: 15,
    lineHeight: 22,
    color: '#1F2937',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  carouselContainer: {
    marginBottom: 12,
    position: 'relative',
  },
  carouselImage: {
    width: SCREEN_WIDTH,
    height: 280,
    backgroundColor: '#F3F4F6',
  },
  dotsContainer: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    backgroundColor: '#FFFFFF',
  },
  dotInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  feedResolutionRow: {
    backgroundColor: '#E0F2FE',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  feedResolutionText: {
    fontSize: 13,
    color: '#075985',
  },
  feedViewDetailsButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  feedViewDetailsText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
  feedActionsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 24,
  },
  feedActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  feedActionText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  feedActionTextLiked: {
    color: '#EF4444',
  },
  emptyState: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 15,
    color: '#9CA3AF',
  },
});
