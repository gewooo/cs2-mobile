import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Image,
  PanResponder,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Svg, { Circle, Path, G, Defs, LinearGradient, Stop, Rect, Ellipse } from 'react-native-svg';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/colors';
import { useAuth } from '@/contexts/AuthContext';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface OnboardingSlide {
  id: number;
  title: string;
  subtitle: string;
}

const slides: OnboardingSlide[] = [
  {
    id: 1,
    title: 'Discover',
    subtitle: 'See what issues matter to your community.',
  },
  {
    id: 2,
    title: 'Contribute',
    subtitle: 'Help improve your locality with your feedback.',
  },
  {
    id: 3,
    title: 'Transform',
    subtitle: 'Be part of building better local services!',
  },
];

// CitiSense Logo Component
const CitiSenseLogo = () => (
  <View style={styles.logoWrapper}>
    <Svg width={40} height={40} viewBox="0 0 502 502">
      <Path
        d="M251 0C112.38 0 0 112.38 0 251C0 311.742 21.586 367.464 57.5018 410.864L6.84545 502H251C389.62 502 502 389.62 502 251C502 112.38 389.62 0 251 0ZM167.326 287.509C174.428 303.797 186.129 317.658 200.994 327.393C215.859 337.128 233.242 342.314 251.011 342.314C268.781 342.314 286.163 337.128 301.029 327.393C315.894 317.658 327.595 303.797 334.697 287.509L343.824 266.585L385.65 284.862L376.523 305.764C365.868 330.19 348.318 350.976 326.024 365.574C303.73 380.173 277.66 387.949 251.011 387.949C224.363 387.949 198.293 380.173 175.999 365.574C153.705 350.976 136.154 330.19 125.5 305.764L116.373 284.862L158.176 266.608L167.326 287.509Z"
        fill={Colors.primary}
      />
    </Svg>
    <Text style={styles.logoText}>CitiSense</Text>
  </View>
);

// Discover Illustration - People with magnifying glass and map
const DiscoverIllustration = () => (
  <Svg width={280} height={240} viewBox="0 0 280 240">
    {/* Left Person - Blue shirt, magnifying glass */}
    <G>
      {/* Hair */}
      <Ellipse cx={85} cy={55} rx={28} ry={30} fill="#2D3748" />
      {/* Face */}
      <Circle cx={90} cy={65} r={22} fill="#FFD5C8" />
      {/* Eye */}
      <Circle cx={98} cy={62} r={3} fill="#2D3748" />
      {/* Blue Shirt Body */}
      <Path
        d="M60 100 Q70 85 90 85 Q110 85 120 100 L130 160 L50 160 Z"
        fill="#4299E1"
      />
      {/* Arm holding magnifying glass */}
      <Path
        d="M120 100 Q140 80 150 60"
        stroke="#FFD5C8"
        strokeWidth={12}
        strokeLinecap="round"
      />
      {/* Magnifying glass */}
      <Circle cx={155} cy={50} r={18} stroke="#2D3748" strokeWidth={4} fill="none" />
      <Path d="M168 63 L180 75" stroke="#2D3748" strokeWidth={6} strokeLinecap="round" />
      {/* Legs */}
      <Path d="M70 160 L65 220" stroke="#1A365D" strokeWidth={16} strokeLinecap="round" />
      <Path d="M110 160 L115 220" stroke="#1A365D" strokeWidth={16} strokeLinecap="round" />
    </G>

    {/* Right Person - Yellow dress, holding map */}
    <G>
      {/* Long Hair */}
      <Path
        d="M180 30 Q220 40 215 90 Q210 130 230 160"
        fill="#2D3748"
      />
      <Path
        d="M180 30 Q160 50 165 90 Q160 130 150 150"
        fill="#2D3748"
      />
      {/* Face */}
      <Circle cx={190} cy={65} r={22} fill="#FFD5C8" />
      {/* Eye */}
      <Circle cx={185} cy={62} r={3} fill="#2D3748" />
      {/* Yellow Dress */}
      <Path
        d="M165 100 Q175 85 195 85 Q215 85 225 100 L235 180 L155 180 Z"
        fill="#ECC94B"
      />
      {/* Pattern on dress */}
      <Circle cx={180} cy={120} r={2} fill="#D69E2E" />
      <Circle cx={200} cy={130} r={2} fill="#D69E2E" />
      <Circle cx={185} cy={145} r={2} fill="#D69E2E" />
      <Circle cx={205} cy={155} r={2} fill="#D69E2E" />
      {/* Arms holding map */}
      <Path d="M165 100 L140 130" stroke="#FFD5C8" strokeWidth={10} strokeLinecap="round" />
      <Path d="M225 100 L240 130" stroke="#FFD5C8" strokeWidth={10} strokeLinecap="round" />
      {/* Map */}
      <Rect x={135} y={115} width={50} height={70} fill="#FFF5E6" rx={2} />
      <Rect x={190} y={115} width={50} height={70} fill="#FFFBF0" rx={2} />
      <Path d="M140 130 L180 130 M140 145 L180 145 M140 160 L170 160" stroke="#CBD5E0" strokeWidth={2} />
      <Path d="M195 130 L235 130 M195 145 L235 145 M195 160 L225 160" stroke="#CBD5E0" strokeWidth={2} />
    </G>
  </Svg>
);

// Contribute Illustration - People with megaphones
const ContributeIllustration = () => (
  <Svg width={280} height={240} viewBox="0 0 280 240">
    {/* Left Person - Blue shirt, megaphone */}
    <G>
      {/* Curly Hair */}
      <Circle cx={85} cy={50} r={25} fill="#2D3748" />
      <Circle cx={70} cy={55} r={12} fill="#2D3748" />
      <Circle cx={100} cy={55} r={12} fill="#2D3748" />
      {/* Face */}
      <Circle cx={85} cy={65} r={20} fill="#FFD5C8" />
      {/* Closed eyes - happy */}
      <Path d="M78 62 Q82 58 86 62" stroke="#2D3748" strokeWidth={2} fill="none" />
      {/* Blue Shirt Body */}
      <Path
        d="M55 100 Q70 85 85 85 Q100 85 115 100 L125 170 L45 170 Z"
        fill="#4299E1"
      />
      {/* Arm up with megaphone */}
      <Path d="M55 100 L35 50" stroke="#FFD5C8" strokeWidth={12} strokeLinecap="round" />
      {/* Megaphone */}
      <Path d="M20 30 L45 50 L45 35 Z" fill="#F7FAFC" stroke="#E2E8F0" strokeWidth={2} />
      <Rect x={40} y={35} width={20} height={18} fill="#E2E8F0" rx={2} />
      {/* Sound waves */}
      <Path d="M15 25 Q5 35 15 45" stroke="#A0AEC0" strokeWidth={2} fill="none" />
      <Path d="M8 20 Q-5 35 8 50" stroke="#A0AEC0" strokeWidth={2} fill="none" />
      {/* Legs */}
      <Path d="M65 170 L60 220" stroke="#1A365D" strokeWidth={14} strokeLinecap="round" />
      <Path d="M105 170 L110 220" stroke="#1A365D" strokeWidth={14} strokeLinecap="round" />
    </G>

    {/* Right Person - Yellow dress, megaphone */}
    <G>
      {/* Long Hair */}
      <Path
        d="M195 35 Q230 45 225 100 Q220 150 245 190"
        fill="#2D3748"
      />
      <Path
        d="M195 35 Q170 50 175 100 Q165 150 155 180"
        fill="#2D3748"
      />
      {/* Face */}
      <Circle cx={200} cy={65} r={20} fill="#FFD5C8" />
      {/* Closed eyes - happy */}
      <Path d="M193 62 Q197 58 201 62" stroke="#2D3748" strokeWidth={2} fill="none" />
      {/* Yellow Dress */}
      <Path
        d="M170 100 Q185 85 200 85 Q215 85 230 100 L240 180 L160 180 Z"
        fill="#ECC94B"
      />
      {/* Pattern on dress */}
      <Circle cx={185} cy={125} r={2} fill="#D69E2E" />
      <Circle cx={205} cy={140} r={2} fill="#D69E2E" />
      <Circle cx={190} cy={155} r={2} fill="#D69E2E" />
      {/* Arm up with megaphone */}
      <Path d="M230 100 L250 50" stroke="#FFD5C8" strokeWidth={12} strokeLinecap="round" />
      {/* Megaphone */}
      <Path d="M265 30 L240 50 L240 35 Z" fill="#F7FAFC" stroke="#E2E8F0" strokeWidth={2} />
      <Rect x={225} y={35} width={20} height={18} fill="#E2E8F0" rx={2} />
      {/* Sound waves - yellow/orange */}
      <Path d="M270 25 Q280 35 270 45" stroke="#F6AD55" strokeWidth={2} fill="none" />
      <Path d="M277 20 Q290 35 277 50" stroke="#F6AD55" strokeWidth={2} fill="none" />
    </G>
  </Svg>
);

// Transform Illustration - People building with blocks
const TransformIllustration = () => (
  <Svg width={280} height={240} viewBox="0 0 280 240">
    {/* Block Tower in Center */}
    <G>
      {/* Bottom blocks */}
      <Rect x={115} y={180} width={50} height={30} fill="#4299E1" rx={2} />
      <Rect x={115} y={145} width={50} height={30} fill="#48BB78" rx={2} />
      <Rect x={115} y={110} width={50} height={30} fill="#F56565" rx={2} />
      <Rect x={115} y={75} width={50} height={30} fill="#ECC94B" rx={2} />
      <Rect x={125} y={45} width={30} height={25} fill="#9F7AEA" rx={2} />
      {/* Flag on top */}
      <Path d="M140 45 L140 20" stroke="#718096" strokeWidth={3} />
      <Path d="M140 20 L160 28 L140 36 Z" fill="#ECC94B" />
    </G>

    {/* Left Person - Blue shirt, placing block */}
    <G>
      {/* Curly Hair */}
      <Circle cx={55} cy={85} r={22} fill="#2D3748" />
      <Circle cx={40} cy={90} r={10} fill="#2D3748" />
      {/* Face */}
      <Circle cx={55} cy={95} r={18} fill="#FFD5C8" />
      {/* Happy eyes */}
      <Path d="M48 93 Q52 89 56 93" stroke="#2D3748" strokeWidth={2} fill="none" />
      {/* Blue Shirt Body */}
      <Path
        d="M30 125 Q45 110 55 110 Q65 110 80 125 L90 200 L20 200 Z"
        fill="#4299E1"
      />
      {/* Arm reaching toward blocks */}
      <Path d="M80 125 L110 95" stroke="#FFD5C8" strokeWidth={10} strokeLinecap="round" />
      {/* Holding red block */}
      <Rect x={100} y={85} width={25} height={18} fill="#F56565" rx={2} />
      {/* Legs */}
      <Path d="M40 200 L35 230" stroke="#1A365D" strokeWidth={12} strokeLinecap="round" />
      <Path d="M70 200 L75 230" stroke="#1A365D" strokeWidth={12} strokeLinecap="round" />
    </G>

    {/* Right Person - Yellow dress, helping build */}
    <G>
      {/* Long Hair */}
      <Path
        d="M220 70 Q250 80 245 130 Q240 170 260 210"
        fill="#2D3748"
      />
      <Path
        d="M220 70 Q200 85 205 130 Q195 170 180 200"
        fill="#2D3748"
      />
      {/* Face */}
      <Circle cx={225} cy={95} r={18} fill="#FFD5C8" />
      {/* Happy eyes */}
      <Path d="M218 93 Q222 89 226 93" stroke="#2D3748" strokeWidth={2} fill="none" />
      {/* Yellow Dress */}
      <Path
        d="M195 125 Q210 110 225 110 Q240 110 255 125 L265 200 L185 200 Z"
        fill="#ECC94B"
      />
      {/* Pattern on dress */}
      <Circle cx={210} cy={150} r={2} fill="#D69E2E" />
      <Circle cx={230} cy={165} r={2} fill="#D69E2E" />
      <Circle cx={215} cy={180} r={2} fill="#D69E2E" />
      {/* Arm reaching toward blocks */}
      <Path d="M195 125 L170 100" stroke="#FFD5C8" strokeWidth={10} strokeLinecap="round" />
      {/* Holding green block */}
      <Rect x={155} y={90} width={25} height={18} fill="#48BB78" rx={2} />
    </G>
  </Svg>
);

const SlideIllustration = ({ slideId }: { slideId: number }) => {
  switch (slideId) {
    case 1:
      return <DiscoverIllustration />;
    case 2:
      return <ContributeIllustration />;
    case 3:
      return <TransformIllustration />;
    default:
      return <DiscoverIllustration />;
  }
};

export default function OnboardingScreen() {
  const router = useRouter();
  const { setHasSeenOnboarding } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const onLogin = () => {
    setHasSeenOnboarding(true);
    router.push('/auth?view=login');
  };

  const onSignup = () => {
    setHasSeenOnboarding(true);
    router.push('/auth?view=register');
  };

  const animateToSlide = (newIndex: number) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: newIndex > currentIndex ? -50 : 50,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setCurrentIndex(newIndex);
      slideAnim.setValue(newIndex > currentIndex ? 50 : -50);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'left' && currentIndex < slides.length - 1) {
      animateToSlide(currentIndex + 1);
    } else if (direction === 'right' && currentIndex > 0) {
      animateToSlide(currentIndex - 1);
    }
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 20;
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -50) {
          handleSwipe('left');
        } else if (gestureState.dx > 50) {
          handleSwipe('right');
        }
      },
    })
  ).current;

  const goToSlide = (index: number) => {
    if (index !== currentIndex) {
      animateToSlide(index);
    }
  };

  const currentSlide = slides[currentIndex];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.screen} {...panResponder.panHandlers}>
        {/* Top Section - White Background */}
        <View style={styles.topSection}>
          {/* Logo */}
          <CitiSenseLogo />

          {/* Illustration */}
          <Animated.View
            style={[
              styles.illustrationContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateX: slideAnim }],
              },
            ]}
          >
            <SlideIllustration slideId={currentSlide.id} />
          </Animated.View>
        </View>

        {/* Bottom Section - Blue Curved Background */}
        <View style={styles.bottomSection}>
          {/* Curved Top Edge */}
          <View style={styles.curvedEdge}>
            <Svg width={SCREEN_WIDTH} height={60} viewBox={`0 0 ${SCREEN_WIDTH} 60`}>
              <Path
                d={`M0 60 Q${SCREEN_WIDTH / 2} 0 ${SCREEN_WIDTH} 60 L${SCREEN_WIDTH} 60 L0 60 Z`}
                fill={Colors.primary}
              />
            </Svg>
          </View>

          <View style={styles.bottomContent}>
            {/* Dots/Pagination */}
            <View style={styles.dotsContainer}>
              {slides.map((_, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.dot,
                    index === currentIndex ? styles.dotActive : styles.dotInactive,
                  ]}
                  onPress={() => goToSlide(index)}
                />
              ))}
            </View>

            {/* Title and Subtitle */}
            <Animated.View
              style={[
                styles.textContainer,
                {
                  opacity: fadeAnim,
                  transform: [{ translateX: slideAnim }],
                },
              ]}
            >
              <Text style={styles.title}>{currentSlide.title}</Text>
              <Text style={styles.subtitle}>{currentSlide.subtitle}</Text>
            </Animated.View>

            {/* Buttons */}
            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={styles.primaryButton} onPress={onLogin} activeOpacity={0.9}>
                <Text style={styles.primaryButtonText}>Login to my account</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.secondaryButton} onPress={onSignup} activeOpacity={0.9}>
                <Text style={styles.secondaryButtonText}>I don't have an account</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Bottom Decorative Corners */}
          <View style={styles.bottomDecoration}>
            <View style={styles.cornerLeft} />
            <View style={styles.cornerRight} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  screen: {
    flex: 1,
  },
  topSection: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Spacing.lg,
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: Spacing.lg,
  },
  logoText: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.primary,
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSection: {
    backgroundColor: Colors.primary,
    paddingBottom: 40,
  },
  curvedEdge: {
    position: 'absolute',
    top: -59,
    left: 0,
    right: 0,
  },
  bottomContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dotActive: {
    backgroundColor: '#FFFFFF',
  },
  dotInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonsContainer: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 100,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: 16,
    borderRadius: 100,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  bottomDecoration: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    pointerEvents: 'none',
  },
  cornerLeft: {
    width: 80,
    height: 80,
    backgroundColor: '#FFFFFF',
    borderTopRightRadius: 80,
  },
  cornerRight: {
    width: 80,
    height: 80,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 80,
  },
});
