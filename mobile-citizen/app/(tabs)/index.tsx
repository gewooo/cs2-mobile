import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  RefreshControl,
  Dimensions,
  ScrollView,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/colors';
import { DiscussionSection, generateMockComments, Comment, getAvatarColor } from '@/components/ui/discussion';
import { useFeedback, type Feedback } from '@/contexts/FeedbackContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Types
interface FeedPost {
  id: string;
  author: {
    name: string;
    citiId: string;
    avatar: string;
  };
  isFollowing?: boolean;
  timestamp: string;
  category: 'Complaint' | 'Suggestion' | 'Compliment';
  subcategory: string;
  location: string;
  isVerifiedPost: boolean;
  content: string;
  images?: string[];
  verificationStatus?: 'pending' | 'confirmed';
  resolutionStatus?: 'resolved' | 'in-progress' | null;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isSaved: boolean;
  commentsList?: Comment[];
  repostedBy?: {
    name: string;
    citiId: string;
    timestamp: string;
  };
}

// Mock data
const mockPosts: FeedPost[] = [
  {
    id: '1',
    author: { name: 'shytarsier', citiId: '#0816', avatar: '' },
    isFollowing: false,
    timestamp: '16h ago',
    category: 'Complaint',
    subcategory: 'Health',
    location: 'San Vicente',
    isVerifiedPost: true,
    content: 'Nakakapundi na talaga yung health services dito sa amin. Jusko po, kanina pumunta ako sa health center kasi may ubo at lagnat yung bunso ko. Aba, 2...',
    images: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
      'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
    ],
    verificationStatus: 'pending',
    resolutionStatus: 'resolved',
    likes: 168,
    comments: 16,
    shares: 32,
    isLiked: true,
    isSaved: false,
    commentsList: generateMockComments(8),
    repostedBy: {
      name: 'number45',
      citiId: '#4545',
      timestamp: '1d ago',
    },
  },
  {
    id: '2',
    author: { name: 'bravetamaraw', citiId: '#0408', avatar: '' },
    isFollowing: true,
    timestamp: '2h ago',
    category: 'Suggestion',
    subcategory: 'Infrastructure',
    location: 'Anonas',
    isVerifiedPost: false,
    content: 'Dapat po maglagay na ng proper drainage system sa area namin. Tuwing umuulan, baha agad dito sa kanto ng Anonas at 168.',
    images: ['https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800'],
    verificationStatus: 'confirmed',
    resolutionStatus: 'in-progress',
    likes: 89,
    comments: 24,
    shares: 12,
    isLiked: false,
    isSaved: false,
    commentsList: generateMockComments(6),
  },
  {
    id: '3',
    author: { name: 'pinkpanther', citiId: '#1234', avatar: '' },
    isFollowing: false,
    timestamp: '5h ago',
    category: 'Compliment',
    subcategory: 'Public Service',
    location: 'City Hall',
    isVerifiedPost: true,
    content: 'Kudos sa mga empleyado ng city hall! Napakabilis ng processing ng documents ko. Akala ko magtatagal pa pero 30 minutes lang tapos na!',
    likes: 245,
    comments: 8,
    shares: 45,
    isLiked: false,
    isSaved: true,
    commentsList: generateMockComments(5),
  },
];

// Icons
const CitiSenseLogo = () => (
  <Svg width={36} height={36} viewBox="0 0 502 502">
    <Path 
      d="M251 0C112.38 0 0 112.38 0 251C0 311.742 21.586 367.464 57.5018 410.864L6.84545 502H251C389.62 502 502 389.62 502 251C502 112.38 389.62 0 251 0ZM167.326 287.509C174.428 303.797 186.129 317.658 200.994 327.393C215.859 337.128 233.242 342.314 251.011 342.314C268.781 342.314 286.163 337.128 301.029 327.393C315.894 317.658 327.595 303.797 334.697 287.509L343.824 266.585L385.65 284.862L376.523 305.764C365.868 330.19 348.318 350.976 326.024 365.574C303.73 380.173 277.66 387.949 251.011 387.949C224.363 387.949 198.293 380.173 175.999 365.574C153.705 350.976 136.154 330.19 125.5 305.764L116.373 284.862L158.176 266.608L167.326 287.509Z" 
      fill={Colors.primary}
    />
  </Svg>
);

const SearchIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Circle cx={11} cy={11} r={7} stroke={Colors.primary} strokeWidth={2} />
    <Path d="M21 21l-4.35-4.35" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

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

const RepostIconSmall = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M17 1l4 4-4 4M3 11V9a4 4 0 014-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 01-4 4H3" stroke="#10B981" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const BookmarkIcon = ({ filled = false }: { filled?: boolean }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill={filled ? Colors.primary : 'none'}>
    <Path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" stroke={filled ? Colors.primary : Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// Share Icons
const RepostIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M17 1l4 4-4 4" stroke="#1F2937" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M3 11V9a4 4 0 014-4h14" stroke="#1F2937" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M7 23l-4-4 4-4" stroke="#1F2937" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M21 13v2a4 4 0 01-4 4H3" stroke="#1F2937" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ReportIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M4 22v-7" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const DeleteIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M10 11v6M14 11v6" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const EditIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const LinkIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const MessengerIcon = () => (
  <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.906 1.445 5.5 3.708 7.2V22l3.4-1.867c.907.252 1.871.388 2.892.388 5.523 0 10-4.145 10-9.243S17.523 2 12 2z" fill="#FFFFFF" />
    <Path d="M13.12 14.32L10.4 11.4 5.2 14.4l5.68-6 2.8 2.88L18.8 8.4l-5.68 5.92z" fill="#0084FF" />
  </Svg>
);

const FacebookIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={10} fill="#1877F2" />
    <Path d="M15.5 8h-2c-.5 0-1 .5-1 1v2h3l-.5 3h-2.5v7h-3v-7H8v-3h1.5V8.5C9.5 6.5 11 5 13 5h2.5v3z" fill="#FFFFFF" />
  </Svg>
);

const InstagramIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Rect x={2} y={2} width={20} height={20} rx={5} stroke="#FFFFFF" strokeWidth={2} />
    <Circle cx={12} cy={12} r={4} stroke="#FFFFFF" strokeWidth={2} />
    <Circle cx={18} cy={6} r={1} fill="#FFFFFF" />
  </Svg>
);

const TikTokIcon = () => (
  <Svg width={20} height={24} viewBox="0 0 20 24" fill="none">
    <Path d="M10 0v17a3 3 0 11-3-3h1v-3H7a6 6 0 106 6V8.5c1.5 1 3.5 1.5 5.5 1.5V7c-3 0-5.5-2-5.5-5V0h-3z" fill="#FFFFFF" />
  </Svg>
);

const XIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" fill="#FFFFFF" />
  </Svg>
);

const IMessageIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2C6.477 2 2 5.917 2 10.667c0 2.594 1.222 4.927 3.167 6.541L4 22l3.833-2.167c1.278.445 2.667.667 4.167.667 5.523 0 10-3.917 10-8.833C22 6.75 17.523 2 12 2z" fill="#FFFFFF" stroke="#22C55E" strokeWidth={0} />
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

// Subcategory icon components
const HealthIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const InfrastructureIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Rect x={4} y={2} width={16} height={20} stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M9 22V12h6v10" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const SocialWelfareIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx={9} cy={7} r={4} stroke="#6B7280" strokeWidth={2} />
    <Path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const EnvironmentIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PeaceOrderIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PublicFacilitiesIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Rect x={3} y={3} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
    <Rect x={14} y={3} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
    <Rect x={3} y={14} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
    <Rect x={14} y={14} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
  </Svg>
);

const EconomicServicesIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M20 12V8H6a2 2 0 01-2-2c0-1.1.9-2 2-2h12v4" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M4 6v12c0 1.1.9 2 2 2h14v-4" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M18 12a2 2 0 100 4h4v-4h-4z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const AgricultureIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M7 22V12M17 22V12M2 12h20M3 7l9-5 9 5M6 12v-2a2 2 0 012-2h8a2 2 0 012 2v2" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const EducationIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M4 19.5A2.5 2.5 0 016.5 17H20" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const HousingIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M9 22V12h6v10" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TourismIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={10} stroke="#6B7280" strokeWidth={2} />
    <Path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M2 12h20" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TransportationIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Rect x={1} y={3} width={15} height={13} rx={2} stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M16 8h5l3 3v5h-2" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx={5.5} cy={18.5} r={2.5} stroke="#6B7280" strokeWidth={2} />
    <Circle cx={18.5} cy={18.5} r={2.5} stroke="#6B7280" strokeWidth={2} />
  </Svg>
);

const SubcategoryIconComponent = ({ subcategory }: { subcategory: string }) => {
  switch (subcategory) {
    case 'Health':
      return <HealthIcon />;
    case 'Infrastructure':
      return <InfrastructureIcon />;
    case 'Social Welfare':
      return <SocialWelfareIcon />;
    case 'Environment':
      return <EnvironmentIcon />;
    case 'Peace and Order':
      return <PeaceOrderIcon />;
    case 'Public Facilities':
      return <PublicFacilitiesIcon />;
    case 'Economic Services':
      return <EconomicServicesIcon />;
    case 'Agriculture':
      return <AgricultureIcon />;
    case 'Education':
      return <EducationIcon />;
    case 'Housing':
      return <HousingIcon />;
    case 'Tourism':
      return <TourismIcon />;
    case 'Transportation':
      return <TransportationIcon />;
    default:
      return <PublicFacilitiesIcon />; // Default icon
  }
};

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

function PostCard({ 
  post, 
  onLike, 
  onSave, 
  onFollow,
  onOpenDiscussion,
  onShare,
  onViewStatus,
  isFollowing,
  onConfirm,
  isConfirmed,
}: { 
  post: FeedPost; 
  onLike: () => void; 
  onSave: () => void; 
  onFollow: () => void;
  onOpenDiscussion: () => void;
  onShare: () => void;
  onViewStatus: () => void;
  isFollowing: boolean;
  onConfirm: () => void;
  isConfirmed: boolean;
}) {
  const [showFullContent, setShowFullContent] = useState(false);
  
  return (
    <View style={styles.postCard}>
      {/* Repost Header */}
      {post.repostedBy && (
        <View style={styles.repostHeader}>
          <RepostIconSmall />
          <Text style={styles.repostText}>
            {post.repostedBy.name} reposted · {post.repostedBy.timestamp}
          </Text>
        </View>
      )}
      
      {/* Header Row */}
      <View style={styles.postHeader}>
        <TouchableOpacity 
          style={styles.avatarContainer}
          onPress={() => router.push(`/user/${post.author.id || 'user-1'}`)}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{post.author.name[0].toUpperCase()}</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <View style={styles.authorRow}>
            <TouchableOpacity onPress={() => router.push(`/user/${post.author.id || 'user-1'}`)}>
              <Text style={styles.authorName}>{post.author.name}</Text>
            </TouchableOpacity>
            <Text style={styles.citiId}>{post.author.citiId}</Text>
            <Text style={styles.dotSeparator}>·</Text>
            <TouchableOpacity onPress={onFollow}>
              <Text style={isFollowing ? styles.unfollowText : styles.followText}>
                {isFollowing ? 'Unfollow' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{post.timestamp}</Text>
            <Text style={styles.metaText}>·</Text>
            <View style={styles.metaTag}>
              <CategoryIconComponent category={post.category} />
              <Text style={styles.metaTagText}>{post.category}</Text>
            </View>
            <View style={styles.metaTag}>
              <SubcategoryIconComponent subcategory={post.subcategory} />
              <Text style={styles.metaTagText}>{post.subcategory}</Text>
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
        <TouchableOpacity style={styles.bookmarkButton} onPress={onSave}>
          <BookmarkIcon filled={post.isSaved} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>
        <Text style={styles.postContent} numberOfLines={showFullContent ? undefined : 2}>
          {post.content}
        </Text>
        {post.content.length > 100 && (
          <TouchableOpacity onPress={() => setShowFullContent(!showFullContent)}>
            <Text style={styles.showMoreText}>
              {showFullContent ? 'Show less' : 'Show more'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Image Carousel */}
      {post.images && post.images.length > 0 && <ImageCarousel images={post.images} />}

      {/* Verification Section - Only show if NOT verified */}
      {!post.isVerifiedPost && post.verificationStatus === 'pending' && !isConfirmed && (
        <View style={styles.verificationRow}>
          <Text style={styles.verificationText}>Help us verify this information</Text>
          <TouchableOpacity style={styles.confirmButton} onPress={onConfirm}>
            <Text style={styles.confirmButtonText}>Confirm</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Confirmed Message - Removed, just hide the section after confirming */}

      {/* Resolution Section - Only show if verified */}
      {post.isVerifiedPost && post.resolutionStatus === 'resolved' && (
        <View style={styles.resolutionRow}>
          <Text style={styles.resolutionText}>This feedback is resolved.</Text>
          <TouchableOpacity style={styles.viewDetailsButton} onPress={onViewStatus}>
            <Text style={styles.viewDetailsText}>View details</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* In Progress Section - Only show if verified */}
      {post.isVerifiedPost && post.resolutionStatus === 'in-progress' && (
        <View style={styles.inProgressRow}>
          <Text style={styles.inProgressText}>This feedback is being addressed.</Text>
          <TouchableOpacity style={styles.viewDetailsButton} onPress={onViewStatus}>
            <Text style={styles.viewDetailsText}>View details</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Actions Row */}
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionButton} onPress={onLike}>
          <HeartIcon filled={post.isLiked} />
          <Text style={[styles.actionText, post.isLiked && styles.actionTextLiked]}>{post.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={onOpenDiscussion}>
          <CommentIcon />
          <Text style={styles.actionText}>{post.comments}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={onShare}>
          <ShareIcon />
          <Text style={styles.actionText}>{post.shares}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const { feedbacks, likeFeedback, saveFeedback, repostFeedback, deleteFeedback, updateFeedback, addComment: addFeedbackComment, likeComment, refreshFeedbacks, isLoading } = useFeedback();
  
  // Map Feedback from context to local FeedPost format for rendering
  const posts: FeedPost[] = feedbacks.map(f => ({
    id: f.id,
    author: {
      name: f.author.name,
      citiId: f.author.citiId,
      avatar: f.author.avatar || '',
    },
    isFollowing: false,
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
    commentsList: f.commentsList.map(c => ({
      id: c.id,
      author: {
        name: c.authorName,
        displayName: c.authorName,
        avatarColor: '#3B82F6',
      },
      content: c.content,
      timestamp: c.timestamp,
      likes: c.likes,
      isLiked: c.isLiked,
    })),
  }));

  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState('For you');
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [discussionModal, setDiscussionModal] = useState<{ visible: boolean; post: FeedPost | null }>({ visible: false, post: null });
  const [shareModal, setShareModal] = useState<{ visible: boolean; post: FeedPost | null }>({ visible: false, post: null });
  const [statusModal, setStatusModal] = useState<{ visible: boolean; post: FeedPost | null }>({ visible: false, post: null });
  const [reportModal, setReportModal] = useState<{ visible: boolean; type: 'post' | 'comment'; itemId: string | null }>({ visible: false, type: 'post', itemId: null });
  const [selectedReportReasons, setSelectedReportReasons] = useState<string[]>([]);
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{ visible: boolean; postId: string | null }>({ visible: false, postId: null });
  const [editModal, setEditModal] = useState<{ visible: boolean; post: FeedPost | null }>({ visible: false, post: null });
  const [editContent, setEditContent] = useState('');
  const [followingState, setFollowingState] = useState<Record<string, boolean>>({});
  const [confirmedPosts, setConfirmedPosts] = useState<Record<string, boolean>>({});
  const [confirmModal, setConfirmModal] = useState<{ visible: boolean; postId: string | null }>({ visible: false, postId: null });
  const tabs = ['For you', 'Following', 'Nearby'];

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshFeedbacks();
    setRefreshing(false);
  };

  const toggleLike = (postId: string) => {
    likeFeedback(postId);
  };

  const toggleSave = (postId: string) => {
    saveFeedback(postId);
  };

  const toggleFollow = (postId: string) => {
    setFollowingState(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const openConfirmModal = (postId: string) => {
    setConfirmModal({ visible: true, postId });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ visible: false, postId: null });
  };

  const handleConfirmVerification = () => {
    if (confirmModal.postId) {
      setConfirmedPosts(prev => ({ ...prev, [confirmModal.postId!]: true }));
      closeConfirmModal();
    }
  };

  const toggleCommentLike = (postId: string, commentId: string) => {
    likeComment(postId, commentId);
  };

  const addComment = (postId: string, content: string) => {
    addFeedbackComment(postId, content);
  };

  const openDiscussion = (post: FeedPost) => {
    setDiscussionModal({ visible: true, post });
  };

  const closeDiscussion = () => {
    setDiscussionModal({ visible: false, post: null });
  };

  const openShare = (post: FeedPost) => {
    setShareModal({ visible: true, post });
  };

  const closeShare = () => {
    setShareModal({ visible: false, post: null });
  };

  const handleShareOption = (option: string) => {
    if (option === 'repost') {
      if (shareModal.post) {
        repostFeedback(shareModal.post.id);
      }
      closeShare();
      return;
    }
    if (option === 'report') {
      closeShare();
      // Small delay to let share modal close first
      setTimeout(() => {
        openReportModal('post', shareModal.post?.id || null);
      }, 300);
      return;
    }
    if (option === 'delete') {
      if (shareModal.post) {
        openDeleteModal(shareModal.post.id);
      }
      return;
    }
    if (option === 'edit') {
      if (shareModal.post) {
        openEditModal(shareModal.post);
      }
      return;
    }
    if (option === 'copy') {
      // Copy link to clipboard
      console.log('Copy link:', shareModal.post?.id);
      closeShare();
      return;
    }
    // Social media sharing
    console.log('Share option selected:', option);
    closeShare();
  };

  const openReportModal = (type: 'post' | 'comment', itemId: string | null) => {
    setSelectedReportReasons([]);
    setReportSubmitted(false);
    setReportModal({ visible: true, type, itemId });
  };

  const closeReportModal = () => {
    setReportModal({ visible: false, type: 'post', itemId: null });
    setSelectedReportReasons([]);
    setReportSubmitted(false);
  };

  const toggleReportReason = (reason: string) => {
    setSelectedReportReasons(prev => 
      prev.includes(reason) 
        ? prev.filter(r => r !== reason)
        : [...prev, reason]
    );
  };

  const submitReport = () => {
    console.log('Report submitted:', { type: reportModal.type, itemId: reportModal.itemId, reasons: selectedReportReasons });
    setReportSubmitted(true);
  };

  const openStatus = (post: FeedPost) => {
    setStatusModal({ visible: true, post });
  };

  const closeStatus = () => {
    setStatusModal({ visible: false, post: null });
  };

  const openDeleteModal = (postId: string) => {
    closeShare();
    setTimeout(() => {
      setDeleteModal({ visible: true, postId });
    }, 300);
  };

  const closeDeleteModal = () => {
    setDeleteModal({ visible: false, postId: null });
  };

  const confirmDelete = async () => {
    if (deleteModal.postId) {
      await deleteFeedback(deleteModal.postId);
      closeDeleteModal();
    }
  };

  const openEditModal = (post: FeedPost) => {
    closeShare();
    setTimeout(() => {
      setEditContent(post.content);
      setEditModal({ visible: true, post });
    }, 300);
  };

  const closeEditModal = () => {
    setEditModal({ visible: false, post: null });
    setEditContent('');
  };

  const confirmEdit = async () => {
    if (editModal.post && editContent.trim()) {
      try {
        await updateFeedback(editModal.post.id, {
          content: editContent.trim(),
        });
        closeEditModal();
        Alert.alert('Success', 'Your feedback has been updated!');
      } catch (error) {
        Alert.alert('Error', 'Failed to update feedback. Please try again.');
      }
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Sticky Header */}
      <View style={styles.stickyHeader}>
        {/* Single Row Header with Logo, Tabs, and Search */}
        <View style={styles.appHeader}>
          <View style={styles.headerLeft}>
            <CitiSenseLogo />
          </View>
          
          {/* Tabs in the middle */}
          <View style={styles.tabsContainerInline}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tabInline, selectedTab === tab && styles.tabInlineActive]}
                onPress={() => setSelectedTab(tab)}
              >
                <Text style={[styles.tabTextInline, selectedTab === tab && styles.tabTextInlineActive]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity style={styles.searchButton} onPress={() => router.push('/search')}>
            <SearchIcon />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={
          selectedTab === 'Nearby' && !locationEnabled 
            ? [] 
            : selectedTab === 'Following'
            ? posts.filter(post => followingState[post.id] ?? post.isFollowing ?? false)
            : posts
        }
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onLike={() => toggleLike(item.id)}
            onSave={() => toggleSave(item.id)}
            onFollow={() => toggleFollow(item.id)}
            onOpenDiscussion={() => openDiscussion(item)}
            onShare={() => openShare(item)}
            onViewStatus={() => openStatus(item)}
            isFollowing={followingState[item.id] ?? item.isFollowing ?? false}
            onConfirm={() => openConfirmModal(item.id)}
            isConfirmed={confirmedPosts[item.id] ?? false}
          />
        )}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          selectedTab === 'Nearby' ? (
            <View style={styles.locationToggleContainer}>
              <View style={styles.locationToggleContent}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke={locationEnabled ? Colors.primary : '#9CA3AF'} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  <Circle cx={12} cy={10} r={3} stroke={locationEnabled ? Colors.primary : '#9CA3AF'} strokeWidth={2} />
                </Svg>
                <Text style={styles.locationToggleText}>Share location to see nearby posts</Text>
              </View>
              <TouchableOpacity
                style={[styles.toggleSwitch, locationEnabled && styles.toggleSwitchActive]}
                onPress={() => setLocationEnabled(!locationEnabled)}
              >
                <View style={[styles.toggleThumb, locationEnabled && styles.toggleThumbActive]} />
              </TouchableOpacity>
            </View>
          ) : null
        }
        ListEmptyComponent={
          selectedTab === 'Nearby' && !locationEnabled ? (
            <View style={styles.emptyState}>
              <Svg width={64} height={64} viewBox="0 0 24 24" fill="none">
                <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="#D1D5DB" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                <Circle cx={12} cy={10} r={3} stroke="#D1D5DB" strokeWidth={2} />
              </Svg>
              <Text style={styles.emptyStateTitle}>Location is turned off</Text>
              <Text style={styles.emptyStateText}>Enable location sharing to see posts from your area</Text>
            </View>
          ) : selectedTab === 'Following' ? (
            <View style={styles.emptyState}>
              <Svg width={64} height={64} viewBox="0 0 24 24" fill="none">
                <Path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#D1D5DB" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                <Circle cx={9} cy={7} r={4} stroke="#D1D5DB" strokeWidth={2} />
                <Path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#D1D5DB" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
              <Text style={styles.emptyStateTitle}>No posts yet</Text>
              <Text style={styles.emptyStateText}>Follow users to see their posts here</Text>
            </View>
          ) : null
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
      />

      {/* Discussion Modal - 50% Bottom Sheet */}
      <Modal
        visible={discussionModal.visible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeDiscussion}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={closeDiscussion} />
          <View style={styles.modalContainer}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Discussions</Text>
              <View style={styles.modalHeaderRight}>
                <TouchableOpacity style={styles.headerIconButton}>
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                    <Path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" stroke="#6B7280" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                  </Svg>
                </TouchableOpacity>
                <TouchableOpacity onPress={closeDiscussion} style={styles.headerIconButton}>
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                    <Path d="M18 6L6 18M6 6l12 12" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </Svg>
                </TouchableOpacity>
              </View>
            </View>
            {discussionModal.post && (() => {
              const currentFeedback = feedbacks.find(f => f.id === discussionModal.post?.id);
              const currentCommentsList = currentFeedback?.commentsList || [];
              const currentTotalComments = currentFeedback?.comments || 0;
              
              // Transform FeedbackComment to Comment format
              const currentComments: Comment[] = currentCommentsList.map(fc => ({
                id: fc.id,
                author: {
                  name: fc.authorName,
                  displayName: `${fc.authorName}${fc.authorTag}`,
                  avatarColor: getAvatarColor(fc.authorName),
                },
                content: fc.content,
                timestamp: fc.timestamp,
                likes: fc.likes,
                isLiked: fc.isLiked,
                replies: fc.replies?.map(r => ({
                  id: r.id,
                  author: {
                    name: r.authorName,
                    displayName: `${r.authorName}${r.authorTag}`,
                    avatarColor: getAvatarColor(r.authorName),
                  },
                  content: r.content,
                  timestamp: r.timestamp,
                  likes: r.likes,
                  isLiked: r.isLiked,
                })),
                replyCount: fc.replies?.length || 0,
              }));
              
              return (
                <DiscussionSection
                  comments={currentComments}
                  totalComments={currentTotalComments}
                  onLikeComment={(commentId) => toggleCommentLike(discussionModal.post!.id, commentId)}
                  onReply={(commentId, content) => {
                    // Handle reply
                    console.log('Reply to', commentId, content);
                  }}
                  onAddComment={(content) => addComment(discussionModal.post!.id, content)}
                  onReportComment={(commentId) => {
                    closeDiscussion();
                    setTimeout(() => openReportModal('comment', commentId), 300);
                  }}
                />
              );
            })()}
          </View>
        </View>
      </Modal>

      {/* Share Modal - Bottom Sheet */}
      <Modal
        visible={shareModal.visible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeShare}
      >
        <View style={styles.shareModalOverlay}>
          <TouchableOpacity style={styles.shareModalBackdrop} activeOpacity={1} onPress={closeShare} />
          <View style={styles.shareModalContainer}>
            <View style={styles.shareModalHeader}>
              <Text style={styles.shareModalTitle}>Share</Text>
              <TouchableOpacity onPress={closeShare} style={styles.shareCloseButton}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path d="M18 6L6 18M6 6l12 12" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              </TouchableOpacity>
            </View>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.shareOptionsContainer}
            >
              <TouchableOpacity style={styles.shareOption} onPress={() => handleShareOption('repost')}>
                <View style={[styles.shareIconCircle, { backgroundColor: '#FEF3C7' }]}>
                  <RepostIcon />
                </View>
                <Text style={styles.shareOptionLabel}>Repost</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.shareOption} onPress={() => handleShareOption('report')}>
                <View style={[styles.shareIconCircle, { backgroundColor: '#EF4444' }]}>
                  <ReportIcon />
                </View>
                <Text style={styles.shareOptionLabel}>Report</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.shareOption} onPress={() => handleShareOption('delete')}>
                <View style={[styles.shareIconCircle, { backgroundColor: '#DC2626' }]}>
                  <DeleteIcon />
                </View>
                <Text style={styles.shareOptionLabel}>Delete</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.shareOption} onPress={() => handleShareOption('edit')}>
                <View style={[styles.shareIconCircle, { backgroundColor: Colors.primary }]}>
                  <EditIcon />
                </View>
                <Text style={styles.shareOptionLabel}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.shareOption} onPress={() => handleShareOption('copy')}>
                <View style={[styles.shareIconCircle, { backgroundColor: '#FCD34D' }]}>
                  <LinkIcon />
                </View>
                <Text style={styles.shareOptionLabel}>Copy link</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.shareOption} onPress={() => handleShareOption('messenger')}>
                <View style={[styles.shareIconCircle, { backgroundColor: '#0084FF' }]}>
                  <MessengerIcon />
                </View>
                <Text style={styles.shareOptionLabel}>Messenger</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.shareOption} onPress={() => handleShareOption('facebook')}>
                <View style={[styles.shareIconCircle, { backgroundColor: '#1877F2' }]}>
                  <FacebookIcon />
                </View>
                <Text style={styles.shareOptionLabel}>Facebook</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.shareOption} onPress={() => handleShareOption('instagram')}>
                <View style={[styles.shareIconCircle, { backgroundColor: '#E1306C' }]}>
                  <InstagramIcon />
                </View>
                <Text style={styles.shareOptionLabel}>Instagram</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.shareOption} onPress={() => handleShareOption('tiktok')}>
                <View style={[styles.shareIconCircle, { backgroundColor: '#000000' }]}>
                  <TikTokIcon />
                </View>
                <Text style={styles.shareOptionLabel}>TikTok</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Status Modal - Bottom Sheet */}
      <Modal
        visible={statusModal.visible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeStatus}
      >
        <View style={styles.statusModalOverlay}>
          <TouchableOpacity style={styles.statusModalBackdrop} activeOpacity={1} onPress={closeStatus} />
          <View style={styles.statusModalContainer}>
            <View style={styles.statusModalHeader}>
              <Text style={styles.statusModalTitle}>Status</Text>
              <TouchableOpacity onPress={closeStatus} style={styles.statusCloseButton}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path d="M18 6L6 18M6 6l12 12" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.statusContent} showsVerticalScrollIndicator={false}>
              {/* Satisfaction Rating */}
              <View style={styles.satisfactionSection}>
                <Text style={styles.satisfactionTitle}>How are you satisfied with the service?</Text>
                <View style={styles.starsRow}>
                  {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'].map((label, index) => (
                    <TouchableOpacity key={label} style={styles.starItem}>
                      <Svg width={36} height={36} viewBox="0 0 24 24" fill="none">
                        <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" 
                          fill="#E5E7EB" stroke="#E5E7EB" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" />
                      </Svg>
                      <Text style={styles.starLabel}>{label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Status Timeline */}
              <View style={styles.statusTimeline}>
                {/* Resolved Status */}
                <View style={styles.statusItem}>
                  <View style={styles.statusIconRow}>
                    <View style={[styles.statusIcon, { backgroundColor: Colors.primary }]}>
                      <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                        <Path d="M20 6L9 17l-5-5" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                      </Svg>
                    </View>
                    <View style={styles.statusTextContainer}>
                      <Text style={styles.statusLabel}>Resolved</Text>
                      <Text style={styles.statusDescription}>The complaint has been resolved.</Text>
                    </View>
                    <Text style={styles.statusDate}>Jan 5 2:24 PM</Text>
                  </View>
                  <View style={styles.statusImageContainer}>
                    <View style={styles.statusImagePlaceholder} />
                    <View style={styles.statusImageDots}>
                      <View style={[styles.statusDot, styles.statusDotActive]} />
                      <View style={styles.statusDot} />
                      <View style={styles.statusDot} />
                    </View>
                  </View>
                </View>

                {/* On Hold Status */}
                <View style={styles.statusItem}>
                  <View style={styles.statusIconRow}>
                    <View style={[styles.statusIcon, { backgroundColor: '#9CA3AF' }]}>
                      <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                        <Path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                      </Svg>
                    </View>
                    <View style={styles.statusTextContainer}>
                      <Text style={styles.statusLabel}>On hold</Text>
                      <Text style={styles.statusDescription}>The progress is on hold due to holidays</Text>
                    </View>
                    <Text style={styles.statusDate}>Dec 31 2:24 PM</Text>
                  </View>
                  <View style={styles.statusImageContainer}>
                    <View style={styles.statusImagePlaceholder} />
                    <View style={styles.statusImageDots}>
                      <View style={[styles.statusDot, styles.statusDotActive]} />
                      <View style={styles.statusDot} />
                      <View style={styles.statusDot} />
                    </View>
                  </View>
                </View>

                {/* In Progress Status */}
                <View style={styles.statusItem}>
                  <View style={styles.statusIconRow}>
                    <View style={[styles.statusIcon, { backgroundColor: '#22C55E' }]}>
                      <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                        <Path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                      </Svg>
                    </View>
                    <View style={styles.statusTextContainer}>
                      <Text style={styles.statusLabel}>In progress</Text>
                      <Text style={styles.statusDescription}>The complaint is being addressed...</Text>
                    </View>
                  </View>
                </View>

                {/* Day 2 */}
                <View style={styles.daySection}>
                  <View style={styles.dayHeader}>
                    <Text style={styles.dayTitle}>Day 2</Text>
                    <Text style={styles.dayDate}>Dec 30 2:24 PM</Text>
                  </View>
                  <View style={styles.statusImageContainer}>
                    <View style={styles.statusImagePlaceholder} />
                    <View style={styles.statusImageDots}>
                      <View style={[styles.statusDot, styles.statusDotActive]} />
                      <View style={styles.statusDot} />
                      <View style={styles.statusDot} />
                    </View>
                  </View>
                </View>

                {/* Day 1 */}
                <View style={styles.daySection}>
                  <View style={styles.dayHeader}>
                    <Text style={styles.dayTitle}>Day 1</Text>
                    <Text style={styles.dayDate}>Dec 29 2:24 PM</Text>
                  </View>
                  <View style={styles.statusImageContainer}>
                    <View style={styles.statusImagePlaceholder} />
                    <View style={styles.statusImageDots}>
                      <View style={[styles.statusDot, styles.statusDotActive]} />
                      <View style={styles.statusDot} />
                      <View style={styles.statusDot} />
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Report Modal - Bottom Sheet */}
      <Modal
        visible={reportModal.visible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeReportModal}
      >
        <View style={styles.reportModalOverlay}>
          <TouchableOpacity style={styles.reportModalBackdrop} activeOpacity={1} onPress={closeReportModal} />
          <View style={styles.reportModalContainer}>
            {!reportSubmitted ? (
              <>
                <View style={styles.reportModalHeader}>
                  <View>
                    <Text style={styles.reportModalTitle}>
                      {reportModal.type === 'post' ? 'Report post' : 'Report comment'}
                    </Text>
                    <Text style={styles.reportModalSubtitle}>Select all that applies</Text>
                  </View>
                  <TouchableOpacity onPress={closeReportModal} style={styles.reportCloseButton}>
                    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                      <Path d="M18 6L6 18M6 6l12 12" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </Svg>
                  </TouchableOpacity>
                </View>

                <View style={styles.reportOptions}>
                  {[
                    'Spam or false information',
                    'Harassment or hate speech',
                    'Inappropriate or offensive content',
                    'Privacy violation (personal info shared)',
                    ...(reportModal.type === 'post' 
                      ? ['Misleading about public services', 'Wrong category or location']
                      : ['Off-topic or irrelevant']
                    )
                  ].map((reason) => (
                    <TouchableOpacity
                      key={reason}
                      style={styles.reportOption}
                      onPress={() => toggleReportReason(reason)}
                    >
                      <View style={[styles.reportRadio, selectedReportReasons.includes(reason) && styles.reportRadioSelected]}>
                        {selectedReportReasons.includes(reason) && <View style={styles.reportRadioInner} />}
                      </View>
                      <Text style={styles.reportOptionText}>{reason}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <TouchableOpacity 
                  style={[styles.reportSubmitButton, selectedReportReasons.length === 0 && styles.reportSubmitButtonDisabled]}
                  onPress={submitReport}
                  disabled={selectedReportReasons.length === 0}
                >
                  <Text style={styles.reportSubmitButtonText}>Submit</Text>
                </TouchableOpacity>
              </>
            ) : (
              <View style={styles.reportSuccessContainer}>
                <View style={styles.reportSuccessIcon}>
                  <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
                    <Path d="M20 6L9 17l-5-5" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                  </Svg>
                </View>
                <Text style={styles.reportSuccessTitle}>
                  {reportModal.type === 'post' ? 'Post reported' : 'Comment reported'}
                </Text>
                <Text style={styles.reportSuccessSubtitle}>Your report is being reviewed.</Text>
                <TouchableOpacity style={styles.reportDoneButton} onPress={closeReportModal}>
                  <Text style={styles.reportDoneButtonText}>Done</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={deleteModal.visible}
        animationType="fade"
        transparent={true}
        onRequestClose={closeDeleteModal}
      >
        <View style={styles.deleteModalOverlay}>
          <View style={styles.deleteModalContainer}>
            <View style={styles.deleteModalIcon}>
              <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
                <Path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" stroke="#EF4444" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                <Path d="M10 11v6M14 11v6" stroke="#EF4444" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
            <Text style={styles.deleteModalTitle}>Delete Feedback?</Text>
            <Text style={styles.deleteModalMessage}>
              Are you sure you want to delete this feedback? This action cannot be undone.
            </Text>
            <View style={styles.deleteModalButtons}>
              <TouchableOpacity style={styles.deleteModalCancelButton} onPress={closeDeleteModal}>
                <Text style={styles.deleteModalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteModalConfirmButton} onPress={confirmDelete}>
                <Text style={styles.deleteModalConfirmText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Edit Feedback Modal */}
      <Modal
        visible={editModal.visible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeEditModal}
      >
        <View style={styles.editModalOverlay}>
          <TouchableOpacity style={styles.editModalBackdrop} activeOpacity={1} onPress={closeEditModal} />
          <View style={styles.editModalContainer}>
            <View style={styles.editModalHeader}>
              <Text style={styles.editModalTitle}>Edit Feedback</Text>
              <TouchableOpacity onPress={closeEditModal} style={styles.editCloseButton}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path d="M18 6L6 18M6 6l12 12" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              </TouchableOpacity>
            </View>
            
            {editModal.post && (
              <View style={styles.editModalInfo}>
                <View style={styles.editPostMeta}>
                  <Text style={styles.editPostCategory}>{editModal.post.category}</Text>
                  <Text style={styles.editPostDot}>•</Text>
                  <Text style={styles.editPostSubcategory}>{editModal.post.subcategory}</Text>
                  <Text style={styles.editPostDot}>•</Text>
                  <Text style={styles.editPostLocation}>{editModal.post.location}</Text>
                </View>
              </View>
            )}

            <View style={styles.editInputContainer}>
              <TextInput
                style={styles.editTextInput}
                value={editContent}
                onChangeText={setEditContent}
                multiline
                placeholder="Edit your feedback..."
                placeholderTextColor="#9CA3AF"
                textAlignVertical="top"
              />
            </View>

            <View style={styles.editModalButtons}>
              <TouchableOpacity style={styles.editModalCancelButton} onPress={closeEditModal}>
                <Text style={styles.editModalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.editModalSaveButton, !editContent.trim() && styles.editModalSaveButtonDisabled]}
                onPress={confirmEdit}
                disabled={!editContent.trim()}
              >
                <Text style={styles.editModalSaveText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Confirm Verification Modal */}
      <Modal
        visible={confirmModal.visible}
        transparent
        animationType="fade"
        onRequestClose={closeConfirmModal}
      >
        <View style={styles.confirmVerifyOverlay}>
          <View style={styles.confirmVerifyContainer}>
            <View style={styles.confirmVerifyIconContainer}>
              <Svg width={48} height={48} viewBox="0 0 24 24" fill="none">
                <Path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
            <Text style={styles.confirmVerifyTitle}>Verify Information</Text>
            <Text style={styles.confirmVerifyMessage}>
              Are you sure this feedback is accurate and based on real events? Your confirmation helps the community trust this information.
            </Text>
            <View style={styles.confirmVerifyButtons}>
              <TouchableOpacity style={styles.confirmVerifyCancelBtn} onPress={closeConfirmModal}>
                <Text style={styles.confirmVerifyCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmVerifyConfirmBtn} onPress={handleConfirmVerification}>
                <Text style={styles.confirmVerifyConfirmText}>Yes, Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  stickyHeader: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  appHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabsContainerInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
    justifyContent: 'center',
  },
  tabInline: {
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabInlineActive: {
    borderBottomColor: Colors.primary,
  },
  tabTextInline: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  tabTextInlineActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  searchButton: {
    padding: 8,
  },
  listContent: {
    paddingBottom: 100,
  },
  locationToggleContainer: {
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationToggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  locationToggleText: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
  },
  toggleSwitch: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#D1D5DB',
    padding: 2,
    justifyContent: 'center',
  },
  toggleSwitchActive: {
    backgroundColor: Colors.primary,
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleThumbActive: {
    transform: [{ translateX: 20 }],
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 32,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  separator: {
    height: 8,
  },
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
  repostHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  repostText: {
    fontSize: 13,
    color: '#10B981',
    fontWeight: '500',
  },
  postHeader: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E0E7FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: '600',
  },
  headerInfo: {
    flex: 1,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  authorName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  citiId: {
    fontSize: 15,
    color: '#6B7280',
  },
  dotSeparator: {
    color: '#9CA3AF',
  },
  followText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primary,
  },
  unfollowText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6B7280',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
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
  },
  bookmarkButton: {
    padding: 4,
  },
  contentContainer: {
    paddingHorizontal: 16,
  },
  postContent: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
    marginBottom: 4,
  },
  showMoreText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
    marginBottom: 12,
  },
  carouselContainer: {
    position: 'relative',
  },
  carouselImage: {
    width: SCREEN_WIDTH,
    height: 280,
  },
  dotsContainer: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    backgroundColor: '#FFFFFF',
  },
  dotInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  verificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  verificationText: {
    fontSize: 14,
    color: '#374151',
  },
  confirmButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  confirmButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  confirmedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#F0FDF4',
  },
  confirmedText: {
    fontSize: 14,
    color: '#22C55E',
    fontWeight: '500',
  },
  resolutionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  resolutionText: {
    fontSize: 14,
    color: '#6B7280',
  },
  inProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  inProgressText: {
    fontSize: 14,
    color: '#6B7280',
  },
  viewDetailsButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  viewDetailsText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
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
  // Modal styles - 50% bottom sheet
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    height: '50%',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 6,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
  },
  modalHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIconButton: {
    padding: 4,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  // Share Modal styles
  shareModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  shareModalBackdrop: {
    flex: 1,
  },
  shareModalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 40,
  },
  shareModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  shareModalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  shareCloseButton: {
    padding: 4,
  },
  shareOptionsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 16,
  },
  shareOption: {
    alignItems: 'center',
    marginHorizontal: 8,
    width: 70,
  },
  shareIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  shareOptionLabel: {
    fontSize: 12,
    color: '#374151',
    textAlign: 'center',
  },
  // Status Modal styles
  statusModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  statusModalBackdrop: {
    flex: 1,
  },
  statusModalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '85%',
  },
  statusModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  statusModalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  statusCloseButton: {
    padding: 4,
  },
  statusContent: {
    paddingBottom: 40,
  },
  satisfactionSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },
  satisfactionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 20,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  starItem: {
    alignItems: 'center',
    flex: 1,
  },
  starLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 4,
  },
  statusTimeline: {
    paddingHorizontal: 20,
  },
  statusItem: {
    marginBottom: 20,
  },
  statusIconRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  statusIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  statusTextContainer: {
    flex: 1,
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  statusDescription: {
    fontSize: 13,
    color: '#6B7280',
  },
  statusDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  statusImageContainer: {
    marginLeft: 44,
  },
  statusImagePlaceholder: {
    height: 180,
    backgroundColor: '#DBEAFE',
    borderRadius: 12,
    marginBottom: 8,
  },
  statusImageDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#BFDBFE',
  },
  statusDotActive: {
    backgroundColor: Colors.primary,
  },
  daySection: {
    marginBottom: 20,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  dayDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  // Report Modal styles
  reportModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  reportModalBackdrop: {
    flex: 1,
  },
  reportModalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 20,
  },
  reportModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  reportModalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  reportModalSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  reportCloseButton: {
    padding: 4,
  },
  reportOptions: {
    gap: 20,
    marginBottom: 24,
  },
  reportOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  reportRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportRadioSelected: {
    borderColor: Colors.primary,
  },
  reportRadioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  reportOptionText: {
    fontSize: 15,
    color: '#374151',
  },
  reportSubmitButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  reportSubmitButtonDisabled: {
    opacity: 0.5,
  },
  reportSubmitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  reportSuccessContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  reportSuccessIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  reportSuccessTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  reportSuccessSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
  },
  reportDoneButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 12,
  },
  reportDoneButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Delete Modal styles
  deleteModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  deleteModalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
  },
  deleteModalIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  deleteModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  deleteModalMessage: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  deleteModalButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  deleteModalCancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  deleteModalCancelText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  deleteModalConfirmButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#EF4444',
    alignItems: 'center',
  },
  deleteModalConfirmText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Edit Modal styles
  editModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  editModalBackdrop: {
    flex: 1,
  },
  editModalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    paddingBottom: 34,
    maxHeight: '80%',
  },
  editModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  editModalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  editCloseButton: {
    padding: 4,
  },
  editModalInfo: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  editPostMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  editPostCategory: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  editPostDot: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  editPostSubcategory: {
    fontSize: 13,
    color: '#6B7280',
  },
  editPostLocation: {
    fontSize: 13,
    color: '#6B7280',
  },
  editInputContainer: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  editTextInput: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    color: '#1F2937',
    minHeight: 150,
    maxHeight: 250,
  },
  editModalButtons: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  editModalCancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  editModalCancelText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  editModalSaveButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  editModalSaveButtonDisabled: {
    backgroundColor: '#93C5FD',
  },
  editModalSaveText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Confirm Verification Modal styles
  confirmVerifyOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  confirmVerifyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
  },
  confirmVerifyIconContainer: {
    marginBottom: 16,
  },
  confirmVerifyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  confirmVerifyMessage: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  confirmVerifyButtons: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  confirmVerifyCancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  confirmVerifyCancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  confirmVerifyConfirmBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  confirmVerifyConfirmText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
