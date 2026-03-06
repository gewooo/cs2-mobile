import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Modal, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Svg, { Circle, Path, Rect, G, Ellipse } from 'react-native-svg';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/contexts/AuthContext';
import { useFeedback, type Feedback, type FeedbackType, type ServiceCategory, type FeedbackComment } from '@/contexts/FeedbackContext';
import { useActivity } from '@/contexts/ActivityContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Location pin icon (green)
function LocationIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"
        stroke="#22C55E"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={12} cy={10} r={3} stroke="#22C55E" strokeWidth={2} />
    </Svg>
  );
}

// Question mark icon
function HelpIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={10} stroke="#6B7280" strokeWidth={2} />
      <Path
        d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"
        stroke="#6B7280"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M12 17h.01" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

// Logout/Share arrow icon
function LogoutIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"
        stroke="#6B7280"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16 17l5-5-5-5M21 12H9"
        stroke="#6B7280"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// Cute tarsier avatar illustration
function TarsierAvatar({ size = 120 }: { size?: number }) {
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

// Posts grid icon
function PostsIcon({ active }: { active: boolean }) {
  const color = active ? Colors.primary : '#9CA3AF';
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Rect x={3} y={3} width={7} height={7} rx={1} stroke={color} strokeWidth={2} />
      <Rect x={14} y={3} width={7} height={7} rx={1} stroke={color} strokeWidth={2} />
      <Rect x={3} y={14} width={7} height={7} rx={1} stroke={color} strokeWidth={2} />
      <Rect x={14} y={14} width={7} height={7} rx={1} stroke={color} strokeWidth={2} />
    </Svg>
  );
}

// Repost icon
function RepostIcon({ active }: { active: boolean }) {
  const color = active ? Colors.primary : '#9CA3AF';
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M17 1l4 4-4 4M3 11V9a4 4 0 014-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 01-4 4H3"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// Heart icon for feed posts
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

const MoreIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={5} r={1.5} fill="#6B7280" />
    <Circle cx={12} cy={12} r={1.5} fill="#6B7280" />
    <Circle cx={12} cy={19} r={1.5} fill="#6B7280" />
  </Svg>
);

// Edit screen icons (same as create screen)
const BackIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#374151" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevronDownIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9l6 6 6-6" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const FeedbackTypeIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CategoryIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const LocationPinIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" fill="#22C55E" />
    <Circle cx={12} cy={10} r={3} fill="#FFFFFF" />
  </Svg>
);

const DefaultAvatar = () => (
  <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' }}>
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={12} cy={7} r={4} stroke="#9CA3AF" strokeWidth={2} />
    </Svg>
  </View>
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

// Generic subcategory icon (using a simple square icon for all)
const SubcategoryIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Rect x={3} y={3} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
    <Rect x={14} y={3} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
    <Rect x={3} y={14} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
    <Rect x={14} y={14} width={7} height={7} rx={1} stroke="#6B7280" strokeWidth={2} />
  </Svg>
);

// Edit modal data
const locations = [
  { id: '1', name: 'My location (Anonas)' },
  { id: '2', name: 'City Hall' },
  { id: '3', name: 'Anonas' },
  { id: '4', name: 'Bactad East' },
  { id: '5', name: 'Bayaoas' },
  { id: '6', name: 'Bolaoen' },
  { id: '7', name: 'Cabaruan' },
  { id: '8', name: 'Cabuloan' },
  { id: '9', name: 'Camanang' },
  { id: '10', name: 'Camantiles' },
  { id: '11', name: 'Casantaan' },
  { id: '12', name: 'Catablan' },
  { id: '13', name: 'Cayambanan' },
  { id: '14', name: 'Consolacion' },
  { id: '15', name: 'Dilan Paurido' },
  { id: '16', name: 'Labit Proper' },
  { id: '17', name: 'Labit West' },
  { id: '18', name: 'Mabanogbog' },
  { id: '19', name: 'Macalong' },
  { id: '20', name: 'Nancalobasaan' },
  { id: '21', name: 'Oltama' },
  { id: '22', name: 'Palina East' },
  { id: '23', name: 'Palina West' },
  { id: '24', name: 'Pinmaludpod' },
  { id: '25', name: 'Poblacion' },
  { id: '26', name: 'Pedro T. Orata' },
  { id: '27', name: 'San Jose' },
  { id: '28', name: 'San Vicente' },
  { id: '29', name: 'Santa Lucia' },
  { id: '30', name: 'Santo Domingo' },
  { id: '31', name: 'Sugcong' },
  { id: '32', name: 'Tipuso' },
  { id: '33', name: 'Tulong' },
];

const serviceCategories: { id: ServiceCategory; label: string }[] = [
  { id: 'Health', label: 'Health' },
  { id: 'Infrastructure', label: 'Infrastructure' },
  { id: 'Social Welfare', label: 'Social Welfare' },
  { id: 'Environment', label: 'Environment' },
  { id: 'Peace and Order', label: 'Peace and Order' },
  { id: 'Public Facilities', label: 'Public Facilities' },
  { id: 'Economic Services', label: 'Economic Services' },
  { id: 'Agriculture', label: 'Agriculture' },
  { id: 'Education', label: 'Education' },
  { id: 'Housing', label: 'Housing' },
  { id: 'Tourism', label: 'Tourism' },
  { id: 'Transportation', label: 'Transportation' },
];

const feedbackTypeOptions: { id: FeedbackType; label: string; emoji: string }[] = [
  { id: 'Complaint', label: 'COMPLAINT', emoji: '🔧' },
  { id: 'Suggestion', label: 'SUGGESTION', emoji: '💡' },
  { id: 'Compliment', label: 'COMPLIMENT', emoji: '⭐' },
];

// FeedPost type for display
interface FeedPost {
  id: string;
  author: {
    name: string;
    citiId: string;
    avatar: string;
  };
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
  commentsList: FeedbackComment[];
}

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

// PostCard Component for profile feed
function PostCard({ 
  post, 
  onLike, 
  onSave,
  onEdit,
  onDelete,
  onComment,
  isOwner = false,
}: { 
  post: FeedPost; 
  onLike: () => void; 
  onSave: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onComment?: () => void;
  isOwner?: boolean;
}) {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <View style={styles.feedPostCard}>
      {/* Header Row */}
      <View style={styles.feedPostHeader}>
        <View style={styles.feedAvatarContainer}>
          <View style={styles.feedAvatar}>
            <Text style={styles.feedAvatarText}>{post.author.name[0].toUpperCase()}</Text>
          </View>
        </View>
        <View style={styles.feedHeaderInfo}>
          <View style={styles.feedAuthorRow}>
            <Text style={styles.feedAuthorName}>{post.author.name}</Text>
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
        <View style={styles.feedHeaderActions}>
          {!isOwner && (
            <TouchableOpacity style={styles.feedBookmarkButton} onPress={onSave}>
              <BookmarkIcon filled={post.isSaved} />
            </TouchableOpacity>
          )}
          {isOwner && (
            <TouchableOpacity style={styles.moreButton} onPress={() => setShowOptions(true)}>
              <MoreIcon />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Content */}
      <Text style={styles.feedPostContent} numberOfLines={3}>{post.content}</Text>

      {/* Image Carousel */}
      {post.images && post.images.length > 0 && <ImageCarousel images={post.images} />}

      {/* Resolution Section */}
      {post.resolutionStatus === 'resolved' && (
        <View style={styles.feedResolutionRow}>
          <Text style={styles.feedResolutionText}>This feedback is resolved.</Text>
          <TouchableOpacity style={styles.feedViewDetailsButton}>
            <Text style={styles.feedViewDetailsText}>View details</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Actions Row */}
      <View style={styles.feedActionsRow}>
        <TouchableOpacity style={styles.feedActionButton} onPress={onLike}>
          <HeartIcon filled={post.isLiked} />
          <Text style={[styles.feedActionText, post.isLiked && styles.feedActionTextLiked]}>{post.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.feedActionButton} onPress={onComment}>
          <CommentIcon />
          <Text style={styles.feedActionText}>{post.comments}</Text>
        </TouchableOpacity>
        {!isOwner && (
          <TouchableOpacity style={styles.feedActionButton}>
            <ShareIcon />
            <Text style={styles.feedActionText}>{post.shares}</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Options Modal */}
      <Modal
        visible={showOptions}
        transparent
        animationType="fade"
        onRequestClose={() => setShowOptions(false)}
      >
        <TouchableOpacity 
          style={styles.optionsOverlay} 
          activeOpacity={1} 
          onPress={() => setShowOptions(false)}
        >
          <View style={styles.optionsContainer}>
            <TouchableOpacity 
              style={styles.optionButton}
              onPress={() => {
                setShowOptions(false);
                onEdit?.();
              }}
            >
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                <Path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
              <Text style={styles.optionText}>Edit</Text>
            </TouchableOpacity>
            <View style={styles.optionDivider} />
            <TouchableOpacity 
              style={styles.optionButton}
              onPress={() => {
                setShowOptions(false);
                onDelete?.();
              }}
            >
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" stroke="#EF4444" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
              <Text style={[styles.optionText, { color: '#EF4444' }]}>Delete</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

type ProfileTab = 'feedback' | 'reposts' | 'likes' | 'forLater' | 'drafts';

export default function ProfileScreen() {
  const { logout, user } = useAuth();
  const { feedbacks, likeFeedback, saveFeedback, deleteFeedback, updateFeedback, drafts, addComment, likeComment, replyToComment, deleteDraft } = useFeedback();
  const { clearActivities } = useActivity();
  const [selectedTab, setSelectedTab] = useState<ProfileTab>('feedback');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<'precise' | 'approximate'>('precise');
  const [editModal, setEditModal] = useState<{ visible: boolean; post: FeedPost | null }>({ visible: false, post: null });
  const [editContent, setEditContent] = useState('');
  const [editFeedbackTypes, setEditFeedbackTypes] = useState<FeedbackType[]>([]);
  const [editSubcategory, setEditSubcategory] = useState<ServiceCategory>('Health');
  const [editLocation, setEditLocation] = useState('');
  const [showEditTypeModal, setShowEditTypeModal] = useState(false);
  const [showEditCategoryModal, setShowEditCategoryModal] = useState(false);
  const [showEditLocationModal, setShowEditLocationModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{ visible: boolean; postId: string | null; isDraft: boolean }>({ visible: false, postId: null, isDraft: false });
  // Comment modal state
  const [commentModal, setCommentModal] = useState<{ visible: boolean; post: FeedPost | null }>({ visible: false, post: null });
  const [newCommentText, setNewCommentText] = useState('');
  const [replyingTo, setReplyingTo] = useState<{ commentId: string; authorName: string } | null>(null);

  const openEditModal = (post: FeedPost) => {
    setEditContent(post.content);
    setEditFeedbackTypes([post.category as FeedbackType]);
    setEditSubcategory(post.subcategory as ServiceCategory);
    setEditLocation(post.location);
    setEditModal({ visible: true, post });
  };

  const closeEditModal = () => {
    setEditModal({ visible: false, post: null });
    setEditContent('');
    setEditFeedbackTypes([]);
    setEditSubcategory('Health');
    setEditLocation('');
    setShowEditTypeModal(false);
    setShowEditCategoryModal(false);
    setShowEditLocationModal(false);
  };

  const confirmEdit = async () => {
    if (editModal.post && editContent.trim() && editFeedbackTypes.length > 0) {
      try {
        await updateFeedback(editModal.post.id, { 
          content: editContent.trim(),
          feedbackTypes: editFeedbackTypes,
          subcategory: editSubcategory,
          location: editLocation,
        });
        closeEditModal();
        Alert.alert('Success', 'Your feedback has been updated!');
      } catch (error) {
        Alert.alert('Error', 'Failed to update feedback.');
      }
    }
  };

  const openDeleteModal = (postId: string, isDraft: boolean = false) => {
    setDeleteModal({ visible: true, postId, isDraft });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ visible: false, postId: null, isDraft: false });
  };

  const confirmDelete = async () => {
    if (deleteModal.postId) {
      try {
        if (deleteModal.isDraft) {
          await deleteDraft(deleteModal.postId);
        } else {
          await deleteFeedback(deleteModal.postId);
        }
        closeDeleteModal();
      } catch (error) {
        Alert.alert('Error', 'Failed to delete feedback.');
      }
    }
  };

  // Comment handlers
  const openCommentModal = (post: FeedPost) => {
    setCommentModal({ visible: true, post });
  };

  const closeCommentModal = () => {
    setCommentModal({ visible: false, post: null });
    setNewCommentText('');
    setReplyingTo(null);
  };

  const handleAddComment = () => {
    if (commentModal.post && newCommentText.trim()) {
      if (replyingTo) {
        replyToComment(commentModal.post.id, replyingTo.commentId, newCommentText.trim());
        setReplyingTo(null);
      } else {
        addComment(commentModal.post.id, newCommentText.trim());
      }
      setNewCommentText('');
    }
  };

  const handleReplyToComment = (commentId: string, authorName: string) => {
    setReplyingTo({ commentId, authorName });
  };

  const cancelReply = () => {
    setReplyingTo(null);
  };

  const handleLikeComment = (commentId: string) => {
    if (commentModal.post) {
      likeComment(commentModal.post.id, commentId);
    }
  };

  // Map feedbacks to FeedPost format for current user (shytarsier for now)
  const userPosts: FeedPost[] = feedbacks
    .filter(f => f.author.name === 'shytarsier') // Filter only current user's posts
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
      commentsList: f.commentsList,
    }));

  // Get liked posts
  const likedPosts: FeedPost[] = feedbacks
    .filter(f => f.isLiked)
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
      commentsList: f.commentsList,
    }));

  // Get saved/bookmarked posts (For later)
  const savedPosts: FeedPost[] = feedbacks
    .filter(f => f.isSaved)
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
      commentsList: f.commentsList,
    }));

  // Get reposted posts
  const repostedPosts: FeedPost[] = feedbacks
    .filter(f => f.isReposted)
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
      commentsList: f.commentsList,
    }));

  // Get drafts - drafts is Feedback[] from context
  const draftPosts: FeedPost[] = drafts.map(d => ({
    id: d.id,
    author: {
      name: d.author.name,
      citiId: d.author.citiId,
      avatar: d.author.avatar || '',
    },
    timestamp: 'Draft',
    category: d.category,
    subcategory: d.subcategory || 'General',
    location: d.location || 'Not set',
    isVerifiedPost: false,
    content: d.content,
    images: d.images,
    likes: 0,
    comments: 0,
    shares: 0,
    isLiked: false,
    isSaved: false,
    commentsList: [],
  }));

  // Get posts to display based on selected tab
  const getDisplayPosts = () => {
    switch (selectedTab) {
      case 'feedback':
        return userPosts;
      case 'likes':
        return likedPosts;
      case 'forLater':
        return savedPosts;
      case 'reposts':
        return repostedPosts;
      case 'drafts':
        return draftPosts;
      default:
        return userPosts;
    }
  };

  const displayPosts = getDisplayPosts();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon} onPress={() => router.push('/activity-log')}>
            <LocationIcon />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon} onPress={() => router.push('/help-center')}>
            <HelpIcon />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon} onPress={() => setShowLogoutModal(true)}>
            <LogoutIcon />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Info - Horizontal Layout */}
        <View style={styles.profileSection}>
          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <TarsierAvatar size={70} />
          </View>
          
          {/* Info */}
          <View style={styles.profileInfo}>
            <Text style={styles.username}>shytarsier <Text style={styles.userTag}>#0816</Text></Text>
            
            {/* Stats */}
            <View style={styles.statsRow}>
              <Text style={styles.statText}><Text style={styles.statNumber}>8</Text> posts</Text>
              <Text style={styles.statText}><Text style={styles.statNumber}>4</Text> followers</Text>
              <Text style={styles.statText}><Text style={styles.statNumber}>2</Text> following</Text>
            </View>
          </View>
          
          {/* Edit profile button and Activity log icon */}
          <View style={styles.profileActions}>
            <TouchableOpacity style={styles.editButton} onPress={() => router.push('/edit-profile')}>
              <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
                  stroke={Colors.primary}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
                  stroke={Colors.primary}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text style={styles.editButtonText}>Edit profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.activityLogButton} onPress={() => router.push('/activity-log')}>
              <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                <Path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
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
          <TouchableOpacity 
            style={[styles.tabButton, selectedTab === 'forLater' && styles.tabButtonActive]}
            onPress={() => setSelectedTab('forLater')}
          >
            <Text style={[styles.tabText, selectedTab === 'forLater' && styles.tabTextActive]}>For later</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tabButton, selectedTab === 'drafts' && styles.tabButtonActive]}
            onPress={() => setSelectedTab('drafts')}
          >
            <Text style={[styles.tabText, selectedTab === 'drafts' && styles.tabTextActive]}>Drafts</Text>
          </TouchableOpacity>
        </View>

        {/* Feed Posts */}
        <View style={styles.feedSection}>
          {displayPosts.length > 0 ? (
            displayPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={() => likeFeedback(post.id)}
                onSave={() => saveFeedback(post.id)}
                onEdit={() => openEditModal(post)}
                onDelete={() => openDeleteModal(post.id, selectedTab === 'drafts')}
                onComment={() => openCommentModal(post)}
                isOwner={selectedTab === 'feedback' || selectedTab === 'drafts'}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                {selectedTab === 'feedback' && "You haven't posted any feedback yet."}
                {selectedTab === 'reposts' && "You haven't reposted anything yet."}
                {selectedTab === 'likes' && "You haven't liked any posts yet."}
                {selectedTab === 'forLater' && "You haven't saved any posts for later."}
                {selectedTab === 'drafts' && "You don't have any drafts."}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Location Permission Modal */}
      <Modal
        visible={showLocationModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowLocationModal(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={() => setShowLocationModal(false)} />
          <View style={styles.locationModalContainer}>
            <View style={styles.modalHandle} />
            
            {/* Close Button */}
            <TouchableOpacity onPress={() => setShowLocationModal(false)} style={styles.locationCloseBtn}>
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path d="M18 6L6 18M6 6l12 12" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </TouchableOpacity>

            {/* Title Section */}
            <View style={styles.locationTitleSection}>
              <View style={styles.locationIconCircle}>
                <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                  <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill={Colors.primary} />
                  <Circle cx={12} cy={9} r={2.5} fill="white" />
                </Svg>
              </View>
              <Text style={styles.locationModalTitle}>Allow your location</Text>
            </View>

            {/* Location Options - Side by Side */}
            <View style={styles.locationOptionsRow}>
              <TouchableOpacity 
                style={[styles.locationOptionCard, selectedLocation === 'precise' && styles.locationOptionCardActive]}
                onPress={() => setSelectedLocation('precise')}
              >
                <View style={styles.locationMapBox}>
                  <View style={styles.mapBg}>
                    <View style={styles.mapHRoad} />
                    <View style={styles.mapVRoad} />
                    <Svg width={20} height={26} viewBox="0 0 20 26" style={styles.pinIcon}>
                      <Path d="M10 0C4.5 0 0 4.5 0 10c0 7.5 10 16 10 16s10-8.5 10-16c0-5.5-4.5-10-10-10z" fill={Colors.primary} />
                      <Circle cx={10} cy={10} r={3} fill="white" />
                    </Svg>
                  </View>
                </View>
                <Text style={styles.locationOptionLabel}>Precise</Text>
                <View style={[styles.radioCircle, selectedLocation === 'precise' && styles.radioCircleActive]}>
                  {selectedLocation === 'precise' && <View style={styles.radioInnerDot} />}
                </View>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.locationOptionCard, selectedLocation === 'approximate' && styles.locationOptionCardActive]}
                onPress={() => setSelectedLocation('approximate')}
              >
                <View style={styles.locationMapBox}>
                  <View style={styles.mapBg}>
                    <View style={styles.mapHRoad} />
                    <View style={styles.mapVRoad} />
                    <View style={styles.approxCircle} />
                  </View>
                </View>
                <Text style={styles.locationOptionLabel}>Approximate</Text>
                <View style={[styles.radioCircle, selectedLocation === 'approximate' && styles.radioCircleActive]}>
                  {selectedLocation === 'approximate' && <View style={styles.radioInnerDot} />}
                </View>
              </TouchableOpacity>
            </View>

            <Text style={styles.locationPrivacyText}>
              Your location stays private. Allow location access for a personalized experience.
            </Text>

            <View style={styles.locationButtonsRow}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowLocationModal(false)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.allowBtn} onPress={() => setShowLocationModal(false)}>
                <Text style={styles.allowBtnText}>Allow</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Logout/Switch Account Modal */}
      <Modal
        visible={showLogoutModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={() => setShowLogoutModal(false)} />
          <View style={styles.logoutModalContainer}>
            <View style={styles.modalHandle} />
            <TouchableOpacity style={styles.logoutCloseBtn} onPress={() => setShowLogoutModal(false)}>
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path d="M18 6L6 18M6 6l12 12" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </TouchableOpacity>

            <View style={styles.logoutHeader}>
              <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
                <Path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3" stroke="#374151" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
              <Text style={styles.logoutTitle}>Switch to another account</Text>
              <Text style={styles.logoutSubtitle}>or logout from this device</Text>
            </View>

            <View style={styles.accountsList}>
              <TouchableOpacity style={styles.accountItem}>
                <View style={styles.accountAvatar}>
                  <TarsierAvatar />
                </View>
                <View style={styles.accountInfo}>
                  <Text style={styles.accountName}>CitiSense</Text>
                  <Text style={styles.accountEmail}>citisense@email.com</Text>
                </View>
              </TouchableOpacity>
              <View style={styles.accountDivider} />
              <TouchableOpacity style={styles.accountItem}>
                <View style={styles.accountAvatar}>
                  <View style={styles.defaultAvatar}>
                    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                      <Circle cx={12} cy={8} r={4} stroke="#9CA3AF" strokeWidth={2} />
                      <Path d="M20 21a8 8 0 10-16 0" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </Svg>
                  </View>
                </View>
                <View style={styles.accountInfo}>
                  <Text style={styles.accountName}>CitiSense</Text>
                  <Text style={styles.accountEmail}>citisense@email.com</Text>
                </View>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={async () => { 
              setShowLogoutModal(false);
              clearActivities(); // Clear activity logs
              await logout();
              router.replace('/auth');
            }}>
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke="#EF4444" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
              <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Edit Modal - Full Screen like Create */}
      <Modal
        visible={editModal.visible}
        animationType="slide"
        onRequestClose={closeEditModal}
      >
        <SafeAreaView style={styles.editScreenContainer}>
          {/* Header */}
          <View style={styles.editScreenHeader}>
            <TouchableOpacity onPress={closeEditModal}>
              <BackIcon />
            </TouchableOpacity>
            <Text style={styles.editScreenTitle}>Edit feedback</Text>
            <View style={{ width: 44 }} />
          </View>

          {/* Dropdown Selectors Row */}
          <View style={styles.editSelectorRow}>
            <TouchableOpacity 
              style={styles.editDropdownButton}
              onPress={() => setShowEditTypeModal(true)}
            >
              <FeedbackTypeIcon />
              <Text style={styles.editDropdownText}>
                {editFeedbackTypes.length === 0 
                  ? 'Feedback type' 
                  : editFeedbackTypes.length === 1 
                    ? editFeedbackTypes[0] 
                    : `${editFeedbackTypes.length} types`}
              </Text>
              <ChevronDownIcon />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.editDropdownButton}
              onPress={() => setShowEditCategoryModal(true)}
            >
              <CategoryIcon />
              <Text style={styles.editDropdownText}>{editSubcategory || 'Service category'}</Text>
              <ChevronDownIcon />
            </TouchableOpacity>
          </View>

          {/* Location Selector */}
          <TouchableOpacity 
            style={styles.editLocationButton}
            onPress={() => setShowEditLocationModal(true)}
          >
            <LocationPinIcon />
            <Text style={styles.editLocationButtonText}>
              {editLocation || 'Select location'}
            </Text>
          </TouchableOpacity>

          {/* User Info Row */}
          <View style={styles.editUserRow}>
            <DefaultAvatar />
            <View style={styles.editUserInfo}>
              <Text style={styles.editUserName}>{user?.username || 'shytarsier'}</Text>
              <Text style={styles.editUserTag}>#0816</Text>
            </View>
          </View>

          {/* Content Input */}
          <ScrollView style={styles.editInputContainer}>
            <TextInput
              style={styles.editContentInput}
              placeholder="Share your experience with us"
              placeholderTextColor="#9CA3AF"
              underlineColorAndroid="transparent"
              multiline
              value={editContent}
              onChangeText={setEditContent}
              textAlignVertical="top"
            />
          </ScrollView>

          {/* Bottom Buttons */}
          <View style={styles.editBottomBar}>
            <TouchableOpacity style={styles.editCancelButton} onPress={closeEditModal}>
              <Text style={styles.editCancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.editSaveButton, (!editContent.trim() || editFeedbackTypes.length === 0) && { opacity: 0.5 }]} 
              onPress={confirmEdit}
              disabled={!editContent.trim() || editFeedbackTypes.length === 0}
            >
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path d="M20 6L9 17l-5-5" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
              <Text style={styles.editSaveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>

      {/* Edit Type Modal */}
      <Modal
        visible={showEditTypeModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowEditTypeModal(false)}
      >
        <View style={styles.pickerModalOverlay}>
          <TouchableOpacity 
            style={styles.pickerModalBackdrop} 
            activeOpacity={1} 
            onPress={() => setShowEditTypeModal(false)} 
          />
          <View style={styles.pickerModalContainer}>
            <View style={styles.modalHandle} />
            <Text style={styles.pickerModalTitle}>Select Feedback Type</Text>
            {feedbackTypeOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.pickerOption}
                onPress={() => {
                  if (editFeedbackTypes.includes(option.id)) {
                    setEditFeedbackTypes(editFeedbackTypes.filter(t => t !== option.id));
                  } else {
                    setEditFeedbackTypes([...editFeedbackTypes, option.id]);
                  }
                }}
              >
                <View style={[styles.radioCircle, editFeedbackTypes.includes(option.id) && styles.radioSelected]}>
                  {editFeedbackTypes.includes(option.id) && <View style={styles.radioInner} />}
                </View>
                <View style={styles.pickerOptionBadge}>
                  <Text style={styles.pickerOptionBadgeText}>{option.label}</Text>
                </View>
                <Text style={styles.pickerOptionEmoji}>{option.emoji}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity 
              style={styles.pickerConfirmBtn} 
              onPress={() => setShowEditTypeModal(false)}
            >
              <Text style={styles.pickerConfirmText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Edit Category Modal */}
      <Modal
        visible={showEditCategoryModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowEditCategoryModal(false)}
      >
        <View style={styles.pickerModalOverlay}>
          <TouchableOpacity 
            style={styles.pickerModalBackdrop} 
            activeOpacity={1} 
            onPress={() => setShowEditCategoryModal(false)} 
          />
          <View style={[styles.pickerModalContainer, { maxHeight: '70%' }]}>
            <View style={styles.modalHandle} />
            <Text style={styles.pickerModalTitle}>Select Service Category</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
              {serviceCategories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={styles.pickerOption}
                  onPress={() => {
                    setEditSubcategory(category.id);
                    setShowEditCategoryModal(false);
                  }}
                >
                  <View style={[styles.radioCircle, editSubcategory === category.id && styles.radioSelected]}>
                    {editSubcategory === category.id && <View style={styles.radioInner} />}
                  </View>
                  <SubcategoryIcon />
                  <Text style={styles.pickerOptionLabel}>{category.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Edit Location Modal */}
      <Modal
        visible={showEditLocationModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowEditLocationModal(false)}
      >
        <View style={styles.pickerModalOverlay}>
          <TouchableOpacity 
            style={styles.pickerModalBackdrop} 
            activeOpacity={1} 
            onPress={() => setShowEditLocationModal(false)} 
          />
          <View style={[styles.pickerModalContainer, { maxHeight: '70%' }]}>
            <View style={styles.modalHandle} />
            <Text style={styles.pickerModalTitle}>Select Location</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
              {locations.map((location) => (
                <TouchableOpacity
                  key={location.id}
                  style={styles.pickerOption}
                  onPress={() => {
                    setEditLocation(location.name.replace('My location (', '').replace(')', ''));
                    setShowEditLocationModal(false);
                  }}
                >
                  <View style={[styles.radioCircle, editLocation === location.name.replace('My location (', '').replace(')', '') && styles.radioSelected]}>
                    {editLocation === location.name.replace('My location (', '').replace(')', '') && <View style={styles.radioInner} />}
                  </View>
                  <Text style={styles.pickerOptionIcon}>📍</Text>
                  <Text style={styles.pickerOptionLabel}>{location.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Comment Modal - 60% Bottom Sheet */}
      <Modal
        visible={commentModal.visible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeCommentModal}
      >
        <View style={styles.commentModalOverlay}>
          <TouchableOpacity style={styles.commentModalBackdrop} activeOpacity={1} onPress={closeCommentModal} />
          <View style={styles.commentModalContainer}>
            <View style={styles.modalHandle} />
            {/* Header */}
            <View style={styles.commentModalHeader}>
              <Text style={styles.commentModalTitle}>Comments</Text>
              <TouchableOpacity onPress={closeCommentModal}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path d="M18 6L6 18M6 6l12 12" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              </TouchableOpacity>
            </View>

          {/* Post Preview */}
          {commentModal.post && (
            <View style={styles.commentPostPreview}>
              <View style={styles.commentPostAvatar}>
                <Text style={styles.commentPostAvatarText}>{commentModal.post.author.name[0].toUpperCase()}</Text>
              </View>
              <View style={styles.commentPostInfo}>
                <Text style={styles.commentPostAuthor}>{commentModal.post.author.name}</Text>
                <Text style={styles.commentPostContent} numberOfLines={2}>{commentModal.post.content}</Text>
              </View>
            </View>
          )}

          {/* Comments List */}
          <ScrollView style={styles.commentsList} showsVerticalScrollIndicator={false}>
            {(() => {
              const currentFeedback = commentModal.post ? feedbacks.find(f => f.id === commentModal.post?.id) : null;
              const currentComments = currentFeedback?.commentsList || [];
              
              return currentComments.length > 0 ? (
                currentComments.map((comment) => (
                  <View key={comment.id}>
                    <View style={styles.commentItem}>
                      <View style={styles.commentAvatar}>
                        <Text style={styles.commentAvatarText}>{comment.authorName[0].toUpperCase()}</Text>
                      </View>
                      <View style={styles.commentContent}>
                        <View style={styles.commentHeader}>
                          <Text style={styles.commentAuthor}>{comment.authorName}</Text>
                          <Text style={styles.commentTag}>{comment.authorTag}</Text>
                          <Text style={styles.commentTime}>· {comment.timestamp}</Text>
                        </View>
                        <Text style={styles.commentText}>{comment.content}</Text>
                        <View style={styles.commentActions}>
                          <TouchableOpacity 
                            style={styles.commentLikeButton} 
                            onPress={() => handleLikeComment(comment.id)}
                          >
                            <HeartIcon filled={comment.isLiked} />
                            <Text style={[styles.commentLikeCount, comment.isLiked && { color: '#EF4444' }]}>{comment.likes}</Text>
                          </TouchableOpacity>
                          <TouchableOpacity 
                            style={styles.commentReplyButton}
                            onPress={() => handleReplyToComment(comment.id, comment.authorName)}
                          >
                            <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                              <Path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                            </Svg>
                            <Text style={styles.commentReplyText}>Reply</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                    {/* Nested Replies */}
                    {comment.replies && comment.replies.length > 0 && (
                      <View style={styles.repliesContainer}>
                        {comment.replies.map((reply) => (
                          <View key={reply.id} style={styles.replyItem}>
                            <View style={styles.replyAvatar}>
                              <Text style={styles.replyAvatarText}>{reply.authorName[0].toUpperCase()}</Text>
                            </View>
                            <View style={styles.replyContent}>
                              <View style={styles.commentHeader}>
                                <Text style={styles.commentAuthor}>{reply.authorName}</Text>
                                <Text style={styles.commentTag}>{reply.authorTag}</Text>
                                <Text style={styles.commentTime}>· {reply.timestamp}</Text>
                              </View>
                              <Text style={styles.commentText}>{reply.content}</Text>
                            </View>
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                ))
              ) : (
                <View style={styles.noCommentsContainer}>
                  <Svg width={48} height={48} viewBox="0 0 24 24" fill="none">
                    <Path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="#D1D5DB" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </Svg>
                  <Text style={styles.noCommentsText}>No comments yet</Text>
                  <Text style={styles.noCommentsSubtext}>Be the first to comment!</Text>
                </View>
              );
            })()}
          </ScrollView>

          {/* Comment Input */}
          <View style={styles.commentInputWrapper}>
            {replyingTo && (
              <View style={styles.replyingToContainer}>
                <Text style={styles.replyingToText}>Replying to <Text style={styles.replyingToName}>@{replyingTo.authorName}</Text></Text>
                <TouchableOpacity onPress={cancelReply}>
                  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                    <Path d="M18 6L6 18M6 6l12 12" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </Svg>
                </TouchableOpacity>
              </View>
            )}
            <View style={styles.commentInputContainer}>
              <View style={styles.commentInputAvatar}>
                <Text style={styles.commentInputAvatarText}>S</Text>
              </View>
              <TextInput
                style={styles.commentInput}
                placeholder={replyingTo ? `Reply to @${replyingTo.authorName}...` : "Add a comment..."}
                placeholderTextColor="#9CA3AF"
                value={newCommentText}
                onChangeText={setNewCommentText}
                multiline
              />
              <TouchableOpacity 
                style={[styles.commentSendButton, !newCommentText.trim() && { opacity: 0.5 }]}
                onPress={handleAddComment}
                disabled={!newCommentText.trim()}
              >
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        </View>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={deleteModal.visible}
        transparent
        animationType="fade"
        onRequestClose={closeDeleteModal}
      >
        <View style={styles.deleteModalOverlay}>
          <View style={styles.deleteModalContainer}>
            <Svg width={48} height={48} viewBox="0 0 24 24" fill="none">
              <Path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" stroke="#EF4444" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
            <Text style={styles.deleteModalTitle}>{deleteModal.isDraft ? 'Delete Draft?' : 'Delete Post?'}</Text>
            <Text style={styles.deleteModalMessage}>This action cannot be undone. Are you sure you want to delete this {deleteModal.isDraft ? 'draft' : 'feedback'}?</Text>
            <View style={styles.deleteModalButtons}>
              <TouchableOpacity style={styles.deleteModalCancelBtn} onPress={closeDeleteModal}>
                <Text style={styles.deleteModalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteModalConfirmBtn} onPress={confirmDelete}>
                <Text style={styles.deleteModalConfirmText}>Delete</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 8,
  },
  headerIcon: {
    padding: 8,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 12,
  },
  avatarContainer: {
    borderWidth: 3,
    borderColor: Colors.primary,
    borderRadius: 40,
    overflow: 'hidden',
  },
  profileInfo: {
    flex: 1,
  },
  username: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  userTag: {
    color: '#9CA3AF',
    fontWeight: '400',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 4,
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  editButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  activityLogButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
    marginTop: 8,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabButtonActive: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  tabTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  // Feed section styles
  feedSection: {
    paddingVertical: 8,
  },
  feedPostCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  feedPostHeader: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  feedAvatarContainer: {
    marginRight: 12,
  },
  feedAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E0E7FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedAvatarText: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: '600',
  },
  feedHeaderInfo: {
    flex: 1,
  },
  feedAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  feedAuthorName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  feedCitiId: {
    fontSize: 15,
    color: '#6B7280',
  },
  feedMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
  },
  feedMetaText: {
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
  feedVerifiedText: {
    fontSize: 12,
    color: Colors.primary,
  },
  feedBookmarkButton: {
    padding: 4,
  },
  feedPostContent: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
    paddingHorizontal: 16,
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
  feedResolutionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  feedResolutionText: {
    fontSize: 14,
    color: '#6B7280',
  },
  feedViewDetailsButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  feedViewDetailsText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  feedActionsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  feedActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 32,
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
    color: '#6B7280',
    textAlign: 'center',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    flex: 1,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  // Location Modal styles
  locationModalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 40,
  },
  locationCloseBtn: {
    position: 'absolute',
    right: 16,
    top: 16,
    padding: 8,
    zIndex: 10,
  },
  locationTitleSection: {
    alignItems: 'center',
    paddingTop: 8,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  locationIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#EBF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
  },
  locationOptionsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 16,
  },
  locationOptionCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  locationOptionCardActive: {
    borderColor: Colors.primary,
    backgroundColor: '#F0F7FF',
  },
  locationMapBox: {
    width: 80,
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  mapBg: {
    width: '100%',
    height: '100%',
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapHRoad: {
    position: 'absolute',
    width: '100%',
    height: 10,
    backgroundColor: '#FFFFFF',
  },
  mapVRoad: {
    position: 'absolute',
    width: 10,
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
  pinIcon: {
    zIndex: 1,
  },
  approxCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(42, 120, 255, 0.3)',
    borderWidth: 2,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
  },
  locationOptionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleActive: {
    borderColor: Colors.primary,
  },
  radioInnerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  locationPrivacyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    paddingHorizontal: 24,
    lineHeight: 20,
    marginBottom: 24,
  },
  locationButtonsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 25,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  allowBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  allowBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Logout Modal styles
  logoutModalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 40,
    maxHeight: '70%',
  },
  logoutCloseBtn: {
    position: 'absolute',
    right: 16,
    top: 16,
    padding: 4,
    zIndex: 10,
  },
  logoutHeader: {
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  logoutTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  logoutSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  accountsList: {
    paddingVertical: 8,
  },
  accountItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  accountAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
  },
  defaultAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  accountInfo: {
    flex: 1,
  },
  accountName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  accountEmail: {
    fontSize: 14,
    color: '#6B7280',
  },
  checkIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  accountDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 20,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 25,
    backgroundColor: '#FEE2E2',
    gap: 8,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
  },
  // Options Modal styles
  optionsOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 8,
    minWidth: 160,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.primary,
  },
  optionDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  feedHeaderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  moreButton: {
    padding: 4,
  },
  // Edit Screen styles (matching Create screen)
  editScreenContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  editScreenHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  editScreenTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  editSelectorRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  editDropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F7FF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    gap: 8,
  },
  editDropdownText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  editLocationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#DCFCE7',
    borderRadius: 20,
    alignSelf: 'flex-start',
    gap: 6,
    marginBottom: 16,
  },
  editLocationButtonText: {
    fontSize: 14,
    color: '#22C55E',
    fontWeight: '500',
  },
  editUserRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 8,
  },
  editUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editUserName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  editUserTag: {
    fontSize: 15,
    color: '#9CA3AF',
    marginLeft: 4,
  },
  editInputContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  editContentInput: {
    fontSize: 18,
    color: '#374151',
    lineHeight: 26,
  },
  editBottomBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 12,
  },
  editCancelButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    gap: 8,
  },
  editCancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  editSaveButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    gap: 8,
  },
  editSaveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Picker Modal styles
  pickerModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  pickerModalBackdrop: {
    flex: 1,
  },
  pickerModalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 34,
  },
  pickerModalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginVertical: 16,
  },
  pickerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    gap: 12,
  },
  radioSelected: {
    borderColor: Colors.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  pickerOptionBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  pickerOptionBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  pickerOptionEmoji: {
    fontSize: 20,
    marginLeft: 'auto',
  },
  pickerOptionIcon: {
    fontSize: 20,
  },
  pickerOptionLabel: {
    fontSize: 15,
    color: '#1F2937',
    flex: 1,
  },
  pickerConfirmBtn: {
    marginHorizontal: 20,
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  pickerConfirmText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Comment Modal styles - 60% Bottom Sheet
  commentModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  commentModalBackdrop: {
    flex: 0.4,
  },
  commentModalContainer: {
    flex: 0.6,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  commentModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  commentModalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  commentPostPreview: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    gap: 12,
  },
  commentPostAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentPostAvatarText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  commentPostInfo: {
    flex: 1,
  },
  commentPostAuthor: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  commentPostContent: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  commentsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  commentItem: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 12,
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentAvatarText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 4,
  },
  commentAuthor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  commentTag: {
    fontSize: 14,
    color: '#9CA3AF',
    marginLeft: 4,
  },
  commentTime: {
    fontSize: 13,
    color: '#9CA3AF',
    marginLeft: 4,
  },
  commentText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  commentLikeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  commentLikeCount: {
    fontSize: 13,
    color: '#6B7280',
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 16,
  },
  commentReplyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  commentReplyText: {
    fontSize: 13,
    color: '#6B7280',
  },
  repliesContainer: {
    marginLeft: 48,
    borderLeftWidth: 2,
    borderLeftColor: '#E5E7EB',
    paddingLeft: 12,
  },
  replyItem: {
    flexDirection: 'row',
    paddingVertical: 8,
    gap: 10,
  },
  replyAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#6B7280',
    alignItems: 'center',
    justifyContent: 'center',
  },
  replyAvatarText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  replyContent: {
    flex: 1,
  },
  commentInputWrapper: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  replyingToContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F9FAFB',
  },
  replyingToText: {
    fontSize: 13,
    color: '#6B7280',
  },
  replyingToName: {
    color: Colors.primary,
    fontWeight: '600',
  },
  noCommentsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  noCommentsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 16,
  },
  noCommentsSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 4,
  },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 24,
    gap: 12,
  },
  commentInputAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentInputAvatarText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  commentInput: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1F2937',
    maxHeight: 100,
  },
  commentSendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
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
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
  },
  deleteModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 16,
    marginBottom: 8,
  },
  deleteModalMessage: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  deleteModalButtons: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  deleteModalCancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  deleteModalCancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  deleteModalConfirmBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#EF4444',
    alignItems: 'center',
  },
  deleteModalConfirmText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
