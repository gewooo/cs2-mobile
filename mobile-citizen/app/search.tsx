import React, { useState, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Modal, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { Colors } from '@/constants/colors';
import { useFeedback, type Feedback } from '@/contexts/FeedbackContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Filter options data
const timeRangeOptions = ['All time', 'Last 24 hours', 'Last 7 days', 'Last 30 days', 'Custom range'];
const feedbackTypeOptions = ['All', 'Complaint', 'Suggestion', 'Compliment'];
const serviceCategoryOptions = [
  'All',
  'Health',
  'Infrastructure',
  'Social Welfare',
  'Environment',
  'Peace and Order',
  'Public Facilities',
  'Economic Services',
  'Agriculture',
  'Education',
  'Housing',
  'Tourism',
  'Transportation',
];
const locationOptions = [
  'All locations',
  'Anonas',
  'Bactad East',
  'Bayaoas',
  'Bolaoen',
  'Cabaruan',
  'Cabuloan',
  'Camanang',
  'Camantiles',
  'Casantaan',
  'Catablan',
  'Cayambanan',
  'Consolacion',
  'Dilan Paurido',
  'Labit Proper',
  'Labit West',
  'Mabanogbog',
  'Macalong',
  'Nancalobasaan',
  'Oltama',
  'Palina East',
  'Palina West',
  'Pinmaludpod',
  'Poblacion',
  'Pedro T. Orata',
  'San Jose',
  'San Vicente',
  'Santa Lucia',
  'Santo Domingo',
  'Sugcong',
  'Tipuso',
  'Tulong',
];
const verificationStatusOptions = ['All', 'LGU Verified', 'Unverified'];
const resolutionStatusOptions = ['All statuses', 'Pending', 'In Progress', 'On Hold', 'Resolved'];
const activeStatusOptions = ['All', 'Active', 'Dismissed'];

// Mock user data for search results
const allUsers = [
  { id: 'user-1', name: 'shytarsier', tag: '#0816', avatar: null, posts: 12, followers: 45, following: 23, accountStatus: 'active' },
  { id: 'user-2', name: 'bravetamaraw', tag: '#0408', avatar: null, posts: 8, followers: 32, following: 18, accountStatus: 'active' },
  { id: 'user-3', name: 'pinkpanther', tag: '#1234', avatar: null, posts: 15, followers: 67, following: 31, accountStatus: 'active' },
  { id: 'user-4', name: 'lonemaya', tag: '#0143', avatar: null, posts: 8, followers: 4, following: 2, accountStatus: 'active' },
  { id: 'user-5', name: 'kulotsquad', tag: '#5678', avatar: null, posts: 22, followers: 89, following: 45, accountStatus: 'active' },
  { id: 'user-6', name: 'pangilinan_juan', tag: '#9012', avatar: null, posts: 5, followers: 12, following: 8, accountStatus: 'active' },
  { id: 'user-7', name: 'mariatessa', tag: '#3456', avatar: null, posts: 18, followers: 156, following: 42, accountStatus: 'active' },
  { id: 'user-8', name: 'tekong_rider', tag: '#7890', avatar: null, posts: 25, followers: 234, following: 67, accountStatus: 'active' },
  { id: 'user-9', name: 'nanay_luz', tag: '#2345', avatar: null, posts: 6, followers: 28, following: 15, accountStatus: 'active' },
  { id: 'user-10', name: 'fisher_boy', tag: '#6789', avatar: null, posts: 14, followers: 78, following: 34, accountStatus: 'active' },
  { id: 'user-11', name: 'ate_nene', tag: '#4567', avatar: null, posts: 31, followers: 312, following: 89, accountStatus: 'active' },
  { id: 'user-12', name: 'tatay_bert', tag: '#8901', avatar: null, posts: 9, followers: 45, following: 21, accountStatus: 'active' },
  { id: 'user-13', name: 'Account disabled', tag: '#1230', avatar: null, posts: 8, followers: 4, following: 2, accountStatus: 'disabled' },
];

// Mock search history
const mockSearchHistory = [
  'health services',
  'lubak daan',
  'basura bayaoas',
  'baha anonas',
  'medical mission',
];

// User type
interface User {
  id: string;
  name: string;
  tag: string;
  avatar: string | null;
  posts: number;
  followers: number;
  following: number;
  accountStatus: string;
}

// Icons
function BackIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#374151" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function SearchIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Circle cx={11} cy={11} r={8} stroke="#9CA3AF" strokeWidth={2} />
      <Path d="M21 21l-4.35-4.35" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

function FilterIcon({ color = Colors.primary }: { color?: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function HistoryIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={10} stroke="#9CA3AF" strokeWidth={2} />
      <Path d="M12 6v6l4 2" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function RemoveIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path d="M18 6L6 18M6 6l12 12" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function TrendingIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M23 6l-9.5 9.5-5-5L1 18" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M17 6h6v6" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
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

function WhatsHappeningIcon() {
  return (
    <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#E0EDFF', alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" />
      </Svg>
    </View>
  );
}

// Category icons
const ComplaintIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M12 9v4M12 17h.01" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const SuggestionIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18h6M10 22h4M15 2a5 5 0 015 5c0 4-3 6-5 8-2-2-5-4-5-8a5 5 0 015-5z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M12 2v5" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ComplimentIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const LocationPinIconSmall = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx={12} cy={10} r={3} stroke="#6B7280" strokeWidth={2} />
  </Svg>
);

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

const categoryIcons: Record<string, string> = {
  Complaint: '🔧',
  Suggestion: '💡',
  Compliment: '⭐',
};

// Generic subcategory icon (using a simple square icon for all)
const SubcategoryIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Rect x={3} y={3} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
    <Rect x={14} y={3} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
    <Rect x={3} y={14} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
    <Rect x={14} y={14} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
  </Svg>
);

function ImageCarousel({ images }: { images: string[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: any) => {
    const slideWidth = SCREEN_WIDTH - 32; // Account for padding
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

// Mock What's Happening data
const whatsHappeningData = [
  { id: '1', topic: 'Lubak na daan sa Pinmaludpod', count: 54 },
  { id: '2', topic: 'Free medical mission sa Santo Domingo', count: 67 },
  { id: '3', topic: 'Basura sa Bayaoas', count: 32 },
  { id: '4', topic: 'Drainage at baha sa Anonas', count: 24 },
  { id: '5', topic: 'Waiting shed para sa mga bata', count: 42 },
];

function CloseIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M18 6L6 18M6 6l12 12" stroke="#374151" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function DefaultAvatar() {
  return (
    <View style={styles.defaultAvatar}>
      <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
        <Circle cx={12} cy={8} r={4} fill="#D1D5DB" />
        <Path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="#D1D5DB" />
      </Svg>
    </View>
  );
}

interface FilterState {
  timeRange: string;
  feedbackType: string;
  serviceCategory: string;
  location: string;
  verificationStatus: string;
  resolutionStatus: string;
  activeStatus: string;
}

const defaultFilters: FilterState = {
  timeRange: 'All time',
  feedbackType: 'All',
  serviceCategory: 'All',
  location: 'All locations',
  verificationStatus: 'All',
  resolutionStatus: 'All statuses',
  activeStatus: 'All',
};

// Filter Chip Component
function FilterChip({ 
  label, 
  selected, 
  onPress 
}: { 
  label: string; 
  selected: boolean; 
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.filterChip, selected && styles.filterChipSelected]}
      onPress={onPress}
    >
      <Text style={[styles.filterChipText, selected && styles.filterChipTextSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

// Filter Section Component
function FilterSection({ 
  title, 
  options, 
  selectedValue, 
  onSelect 
}: { 
  title: string; 
  options: string[]; 
  selectedValue: string; 
  onSelect: (value: string) => void;
}) {
  return (
    <View style={styles.filterSection}>
      <Text style={styles.filterSectionTitle}>{title}</Text>
      <View style={styles.filterChipsContainer}>
        {options.map((option) => (
          <FilterChip
            key={option}
            label={option}
            selected={selectedValue === option}
            onPress={() => onSelect(option)}
          />
        ))}
      </View>
    </View>
  );
}

// Filter Modal Component
function FilterModal({ 
  visible, 
  onClose, 
  filters, 
  onApplyFilters 
}: { 
  visible: boolean; 
  onClose: () => void; 
  filters: FilterState; 
  onApplyFilters: (filters: FilterState) => void;
}) {
  const [tempFilters, setTempFilters] = useState<FilterState>(filters);

  const handleApply = () => {
    onApplyFilters(tempFilters);
    onClose();
  };

  const handleReset = () => {
    setTempFilters(defaultFilters);
  };

  const updateFilter = (key: keyof FilterState, value: string) => {
    setTempFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.filterModalContainer}>
          <View style={styles.filterModalHeader}>
            <View style={styles.filterModalTitleRow}>
              <FilterIcon color="#374151" />
              <Text style={styles.filterModalTitle}>Filters</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <CloseIcon />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.filterModalContent} showsVerticalScrollIndicator={false}>
            <FilterSection
              title="TIME RANGE"
              options={timeRangeOptions}
              selectedValue={tempFilters.timeRange}
              onSelect={(value) => updateFilter('timeRange', value)}
            />

            <FilterSection
              title="FEEDBACK TYPE"
              options={feedbackTypeOptions}
              selectedValue={tempFilters.feedbackType}
              onSelect={(value) => updateFilter('feedbackType', value)}
            />

            <FilterSection
              title="SERVICE CATEGORY"
              options={serviceCategoryOptions}
              selectedValue={tempFilters.serviceCategory}
              onSelect={(value) => updateFilter('serviceCategory', value)}
            />

            <FilterSection
              title="LOCATION"
              options={locationOptions}
              selectedValue={tempFilters.location}
              onSelect={(value) => updateFilter('location', value)}
            />

            <FilterSection
              title="VERIFICATION STATUS"
              options={verificationStatusOptions}
              selectedValue={tempFilters.verificationStatus}
              onSelect={(value) => updateFilter('verificationStatus', value)}
            />

            <FilterSection
              title="RESOLUTION STATUS"
              options={resolutionStatusOptions}
              selectedValue={tempFilters.resolutionStatus}
              onSelect={(value) => updateFilter('resolutionStatus', value)}
            />

            <FilterSection
              title="ACTIVE STATUS"
              options={activeStatusOptions}
              selectedValue={tempFilters.activeStatus}
              onSelect={(value) => updateFilter('activeStatus', value)}
            />

            <View style={styles.filterModalButtons}>
              <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
                <Text style={styles.resetButtonText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
                <Text style={styles.applyButtonText}>Apply Filters</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// User Result Card
function UserResultCard({ user }: { user: User }) {
  const isDisabled = user.accountStatus === 'disabled';
  
  return (
    <TouchableOpacity 
      style={styles.userCard} 
      disabled={isDisabled}
      onPress={() => router.push(`/user/${user.id}`)}
    >
      <View style={styles.userAvatarContainer}>
        {user.avatar ? (
          <Image source={{ uri: user.avatar }} style={styles.userAvatar} />
        ) : (
          <DefaultAvatar />
        )}
      </View>
      <View style={styles.userInfo}>
        <Text style={[styles.userName, isDisabled && styles.userNameDisabled]}>
          {user.name}
        </Text>
        <Text style={styles.userTag}>{user.tag}</Text>
      </View>
      <View style={styles.userStats}>
        <View style={styles.userStatItem}>
          <Text style={styles.userStatValue}>{user.posts}</Text>
          <Text style={styles.userStatLabel}>posts</Text>
        </View>
        <View style={styles.userStatItem}>
          <Text style={styles.userStatValue}>{user.followers}</Text>
          <Text style={styles.userStatLabel}>followers</Text>
        </View>
        <View style={styles.userStatItem}>
          <Text style={styles.userStatValue}>{user.following}</Text>
          <Text style={styles.userStatLabel}>following</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// Feedback Result Card - matching home feed PostCard
function FeedbackResultCard({ 
  feedback,
  onLike,
  onSave,
  onComment,
  onShare,
}: { 
  feedback: Feedback;
  onLike: () => void;
  onSave: () => void;
  onComment: () => void;
  onShare: () => void;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showExpandButton, setShowExpandButton] = useState(false);

  return (
    <View style={styles.postCard}>
      {/* Header Row */}
      <View style={styles.postHeader}>
        <TouchableOpacity 
          style={styles.avatarContainer}
          onPress={() => router.push(`/user/${feedback.author.id || 'user-1'}`)}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{feedback.author.name[0].toUpperCase()}</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <View style={styles.authorRow}>
            <TouchableOpacity onPress={() => router.push(`/user/${feedback.author.id || 'user-1'}`)}>
              <Text style={styles.authorName}>{feedback.author.name}</Text>
            </TouchableOpacity>
            <Text style={styles.citiId}>{feedback.author.citiId}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{feedback.timestamp}</Text>
            <Text style={styles.metaText}>·</Text>
            <View style={styles.metaTag}>
              <CategoryIconComponent category={feedback.category} />
              <Text style={styles.metaTagText}>{feedback.category}</Text>
            </View>
            <View style={styles.metaTag}>
              <SubcategoryIcon />
              <Text style={styles.metaTagText}>{feedback.subcategory}</Text>
            </View>
            <View style={styles.metaTag}>
              <LocationPinIconSmall />
              <Text style={styles.metaTagText}>{feedback.location}</Text>
            </View>
            {feedback.isVerifiedPost && (
              <View style={styles.verifiedTag}>
                <Text style={styles.verifiedTagText}>✓ Verified post</Text>
              </View>
            )}
          </View>
        </View>
        <TouchableOpacity style={styles.bookmarkButton} onPress={onSave}>
          <BookmarkIcon filled={feedback.isSaved} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>
        <Text 
          style={styles.postContent} 
          numberOfLines={isExpanded ? undefined : 2}
          onTextLayout={(e) => {
            if (e.nativeEvent.lines.length > 2) {
              setShowExpandButton(true);
            }
          }}
        >
          {feedback.content}
        </Text>
        {showExpandButton && (
          <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
            <Text style={styles.showMoreText}>
              {isExpanded ? 'Show less' : 'Show more'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Image Carousel */}
      {feedback.images && feedback.images.length > 0 && <ImageCarousel images={feedback.images} />}

      {/* Verification Section */}
      {feedback.verificationStatus === 'pending' && (
        <View style={styles.verificationRow}>
          <Text style={styles.verificationText}>Help us verify this information</Text>
        </View>
      )}

      {/* Confirmed Message */}
      {feedback.verificationStatus === 'confirmed' && (
        <View style={styles.confirmedRow}>
          <Text style={styles.confirmedText}>✓ Confirmed by community</Text>
        </View>
      )}

      {/* Resolution Section - Only show if verified */}
      {feedback.isVerifiedPost && feedback.resolutionStatus === 'resolved' && (
        <View style={styles.resolutionRow}>
          <Text style={styles.resolutionText}>This feedback is resolved.</Text>
        </View>
      )}

      {/* In Progress Section - Only show if verified */}
      {feedback.isVerifiedPost && feedback.resolutionStatus === 'in-progress' && (
        <View style={styles.resolutionRow}>
          <Text style={styles.resolutionText}>This feedback is being addressed.</Text>
        </View>
      )}

      {/* Actions Row */}
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionButton} onPress={onLike}>
          <HeartIcon filled={feedback.isLiked} />
          <Text style={[styles.actionText, feedback.isLiked && styles.actionTextLiked]}>{feedback.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={onComment}>
          <CommentIcon />
          <Text style={styles.actionText}>{feedback.comments}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={onShare}>
          <ShareIcon />
          <Text style={styles.actionText}>{feedback.shares}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function SearchScreen() {
  const { feedbacks, likeFeedback, saveFeedback } = useFeedback();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>(mockSearchHistory);

  // Filter users based on search query
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return allUsers.filter(user => 
      user.name.toLowerCase().includes(query) || 
      user.tag.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Filter feedbacks based on search query and filters
  const filteredFeedbacks = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    
    return feedbacks.filter(feedback => {
      // Search in content, author name, location
      const matchesQuery = 
        feedback.content.toLowerCase().includes(query) ||
        feedback.author.name.toLowerCase().includes(query) ||
        feedback.location.toLowerCase().includes(query) ||
        feedback.subcategory.toLowerCase().includes(query);
      
      if (!matchesQuery) return false;

      // Apply filters
      if (filters.feedbackType !== 'All' && feedback.category !== filters.feedbackType) {
        return false;
      }
      if (filters.serviceCategory !== 'All' && feedback.subcategory !== filters.serviceCategory) {
        return false;
      }
      if (filters.location !== 'All locations' && feedback.location !== filters.location) {
        return false;
      }
      if (filters.verificationStatus !== 'All') {
        if (filters.verificationStatus === 'LGU Verified' && !feedback.isVerifiedPost) {
          return false;
        }
        if (filters.verificationStatus === 'Unverified' && feedback.isVerifiedPost) {
          return false;
        }
      }
      if (filters.resolutionStatus !== 'All statuses') {
        const statusMap: Record<string, string | null> = {
          'Pending': 'pending',
          'In Progress': 'in-progress',
          'Resolved': 'resolved',
          'On Hold': null,
        };
        if (statusMap[filters.resolutionStatus] !== undefined && 
            feedback.resolutionStatus !== statusMap[filters.resolutionStatus]) {
          return false;
        }
      }
      // Time range filter
      if (filters.timeRange !== 'All time') {
        const now = new Date();
        const feedbackDate = new Date(feedback.createdAt);
        const diffMs = now.getTime() - feedbackDate.getTime();
        const diffHours = diffMs / (1000 * 60 * 60);
        
        if (filters.timeRange === 'Last 24 hours' && diffHours > 24) return false;
        if (filters.timeRange === 'Last 7 days' && diffHours > 24 * 7) return false;
        if (filters.timeRange === 'Last 30 days' && diffHours > 24 * 30) return false;
      }

      return true;
    });
  }, [searchQuery, feedbacks, filters]);

  // Get feedbacks with images for grid display
  const feedbacksWithImages = useMemo(() => {
    return filteredFeedbacks.filter(f => f.images && f.images.length > 0);
  }, [filteredFeedbacks]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.timeRange !== 'All time') count++;
    if (filters.feedbackType !== 'All') count++;
    if (filters.serviceCategory !== 'All') count++;
    if (filters.location !== 'All locations') count++;
    if (filters.verificationStatus !== 'All') count++;
    if (filters.resolutionStatus !== 'All statuses') count++;
    if (filters.activeStatus !== 'All') count++;
    return count;
  }, [filters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim().length > 0) {
      setHasSearched(true);
    }
  };

  const handleSubmitSearch = () => {
    if (searchQuery.trim().length > 0) {
      setHasSearched(true);
      // Add to search history if not already there
      if (!searchHistory.includes(searchQuery.trim())) {
        setSearchHistory(prev => [searchQuery.trim(), ...prev.slice(0, 4)]);
      }
    }
  };

  const handleHistoryItemPress = (item: string) => {
    setSearchQuery(item);
    setHasSearched(true);
  };

  const handleRemoveHistoryItem = (item: string) => {
    setSearchHistory(prev => prev.filter(h => h !== item));
  };

  const handleClearHistory = () => {
    setSearchHistory([]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <BackIcon />
        </TouchableOpacity>
        <View style={styles.searchContainer}>
          <SearchIcon />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#9CA3AF"
            underlineColorAndroid="transparent"
            value={searchQuery}
            onChangeText={handleSearch}
            onSubmitEditing={handleSubmitSearch}
            returnKeyType="search"
            autoFocus
          />
        </View>
        {hasSearched && (
          <TouchableOpacity 
            style={styles.filterButton} 
            onPress={() => setFilterModalVisible(true)}
          >
            <FilterIcon />
            {activeFiltersCount > 0 && (
              <View style={styles.filterBadge}>
                <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      </View>

      {/* Search Results */}
      {hasSearched ? (
        <ScrollView style={styles.resultsContainer} showsVerticalScrollIndicator={false}>
          {/* User Results */}
          {filteredUsers.length > 0 && (
            <View style={styles.usersSection}>
              <Text style={styles.resultsSectionTitle}>Users</Text>
              {filteredUsers.map((user) => (
                <UserResultCard key={user.id} user={user} />
              ))}
            </View>
          )}

          {/* Feedback Results */}
          {filteredFeedbacks.length > 0 && (
            <View style={styles.feedbacksSection}>
              <Text style={styles.resultsSectionTitle}>Feedbacks</Text>
              {filteredFeedbacks.map((feedback) => (
                <FeedbackResultCard
                  key={feedback.id}
                  feedback={feedback}
                  onLike={() => likeFeedback(feedback.id)}
                  onSave={() => saveFeedback(feedback.id)}
                  onComment={() => {
                    // Navigate to post detail or open discussion
                    console.log('Open discussion for', feedback.id);
                  }}
                  onShare={() => {
                    // Open share modal
                    console.log('Share', feedback.id);
                  }}
                />
              ))}
            </View>
          )}

          {/* No Results */}
          {filteredUsers.length === 0 && filteredFeedbacks.length === 0 && (
            <View style={styles.noResults}>
              <Text style={styles.noResultsText}>No results found for "{searchQuery}"</Text>
              <Text style={styles.noResultsSubtext}>Try different keywords or adjust your filters</Text>
            </View>
          )}
        </ScrollView>
      ) : (
        <ScrollView style={styles.resultsContainer} showsVerticalScrollIndicator={false}>
          {/* Recent Searches */}
          {searchHistory.length > 0 && (
            <View style={styles.historySection}>
              <View style={styles.historySectionHeader}>
                <Text style={styles.historySectionTitle}>Recent</Text>
                <TouchableOpacity onPress={handleClearHistory}>
                  <Text style={styles.clearHistoryText}>Clear</Text>
                </TouchableOpacity>
              </View>
              {searchHistory.map((item, index) => (
                <View key={`history-${index}`} style={styles.historyItem}>
                  <TouchableOpacity 
                    style={styles.historyItemContent}
                    onPress={() => handleHistoryItemPress(item)}
                  >
                    <HistoryIcon />
                    <Text style={styles.historyItemText} numberOfLines={1}>{item}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.removeHistoryButton}
                    onPress={() => handleRemoveHistoryItem(item)}
                  >
                    <RemoveIcon />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {/* What's Happening */}
          <View style={styles.whatsHappeningSection}>
            <View style={styles.whatsHappeningSectionHeader}>
              <View style={styles.whatsHappeningTitleRow}>
                <WhatsHappeningIcon />
                <Text style={styles.whatsHappeningTitle}>What's happening</Text>
              </View>
              <TouchableOpacity>
                <Text style={styles.showMoreText}>Show more</Text>
              </TouchableOpacity>
            </View>
            {whatsHappeningData.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.trendingItem}
                onPress={() => handleHistoryItemPress(item.topic)}
              >
                <TrendingIcon />
                <View style={styles.trendingItemContent}>
                  <Text style={styles.trendingItemText} numberOfLines={1}>{item.topic}</Text>
                  <Text style={styles.trendingItemCount}>{item.count} feedbacks</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Empty state if no history and no trending */}
          {searchHistory.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>Search for feedbacks, users, or topics</Text>
            </View>
          )}
        </ScrollView>
      )}

      {/* Filter Modal */}
      <FilterModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        filters={filters}
        onApplyFilters={setFilters}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  filterBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  filterBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  resultsContainer: {
    flex: 1,
  },
  historySection: {
    paddingBottom: 8,
  },
  historySectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  historySectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  clearHistoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.primary,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  historyItemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  historyItemText: {
    flex: 1,
    fontSize: 15,
    color: '#374151',
  },
  removeHistoryButton: {
    padding: 4,
  },
  whatsHappeningSection: {
    paddingTop: 8,
  },
  whatsHappeningSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  whatsHappeningTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  whatsHappeningTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  showMoreText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.primary,
  },
  trendingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  trendingItemContent: {
    flex: 1,
  },
  trendingItemText: {
    fontSize: 15,
    color: '#374151',
    fontWeight: '500',
  },
  trendingItemCount: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 2,
  },
  usersSection: {
    paddingVertical: 8,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  userAvatarContainer: {
    marginRight: 12,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  defaultAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  userNameDisabled: {
    color: '#9CA3AF',
  },
  userTag: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  userStats: {
    flexDirection: 'row',
    gap: 16,
  },
  userStatItem: {
    alignItems: 'center',
  },
  userStatValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  userStatLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  filterModalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
  },
  filterModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  filterModalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  filterModalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  closeButton: {
    padding: 4,
  },
  filterModalContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  filterSection: {
    marginBottom: 24,
  },
  filterSectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  filterChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  filterChipSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#EBF5FF',
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  filterChipTextSelected: {
    color: Colors.primary,
  },
  filterModalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    paddingBottom: 20,
  },
  resetButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  applyButton: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  resultsSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  feedbacksSection: {
    paddingBottom: 16,
  },
  // PostCard styles matching home feed
  postCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  headerInfo: {
    flex: 1,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  authorName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  citiId: {
    fontSize: 14,
    color: '#6B7280',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
  },
  metaTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  metaTagText: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '500',
  },
  verifiedTag: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary,
    backgroundColor: 'transparent',
  },
  verifiedTagText: {
    fontSize: 10,
    color: Colors.primary,
    fontWeight: '600',
  },
  verifiedText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '500',
  },
  bookmarkButton: {
    padding: 4,
  },
  contentContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  postContent: {
    fontSize: 15,
    lineHeight: 22,
    color: '#1F2937',
  },
  carouselContainer: {
    marginBottom: 12,
    position: 'relative',
  },
  carouselImage: {
    width: SCREEN_WIDTH - 32,
    height: 280,
    marginHorizontal: 16,
    borderRadius: 12,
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
  verificationRow: {
    backgroundColor: '#FEF3C7',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  verificationText: {
    fontSize: 13,
    color: '#92400E',
  },
  confirmedRow: {
    backgroundColor: '#D1FAE5',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  confirmedText: {
    fontSize: 13,
    color: '#065F46',
    fontWeight: '500',
  },
  resolutionRow: {
    backgroundColor: '#E0F2FE',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  resolutionText: {
    fontSize: 13,
    color: '#075985',
  },
  actionsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 24,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  actionTextLiked: {
    color: '#EF4444',
  },
  // Old feedback card styles - removed
  feedbackCard: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  feedbackHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  feedbackAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  feedbackAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedbackAvatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  feedbackAuthorName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  feedbackMeta: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  feedbackBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
  },
  feedbackBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  complaintBadge: {
    backgroundColor: '#FEE2E2',
  },
  complaintBadgeText: {
    color: '#DC2626',
  },
  suggestionBadge: {
    backgroundColor: '#FEF3C7',
  },
  suggestionBadgeText: {
    color: '#D97706',
  },
  complimentBadge: {
    backgroundColor: '#D1FAE5',
  },
  complimentBadgeText: {
    color: '#059669',
  },
  feedbackContent: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
    marginBottom: 12,
  },
  feedbackImage: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#F3F4F6',
  },
  feedbackStats: {
    flexDirection: 'row',
    gap: 16,
  },
  feedbackStatText: {
    fontSize: 13,
    color: '#6B7280',
  },
  noResults: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  noResultsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
