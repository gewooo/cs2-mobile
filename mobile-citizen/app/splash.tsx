import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path, Mask, Defs, ClipPath } from 'react-native-svg';
import { Colors } from '@/constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Splash State 1 - Simple bubble (no smile)
const SplashBubbleSimple = ({ size = 250 }: { size?: number }) => {
  const scale = size / 226;
  return (
    <Svg width={size} height={size} viewBox="0 0 226 226" fill="none">
      <Path 
        d="M113 0C50.5932 0 0 50.5932 0 113C0 140.346 9.718 165.432 25.8873 184.971L3.08182 226H113C175.407 226 226 175.407 226 113C226 50.5932 175.407 0 113 0Z" 
        fill="white"
      />
    </Svg>
  );
};

// Splash State 2 - Bubble with smile
const SplashBubbleWithSmile = ({ size = 250 }: { size?: number }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 226 226" fill="none">
      <Path 
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 113C0 50.5932 50.5932 0 113 0C175.407 0 226 50.5932 226 113C226 175.407 175.407 226 113 226H3.08182L25.8873 184.971C9.718 165.432 0 140.346 0 113ZM75.3299 129.436C78.5274 136.769 83.7952 143.01 90.4875 147.392C97.1797 151.775 105.006 154.109 113.005 154.109C121.005 154.109 128.831 151.775 135.523 147.392C142.215 143.01 147.483 136.769 150.68 129.436L154.789 120.016L173.619 128.245L169.51 137.655C164.714 148.651 156.813 158.009 146.776 164.581C136.739 171.153 125.002 174.654 113.005 174.654C101.008 174.654 89.2715 171.153 79.2346 164.581C69.1977 158.009 61.2966 148.651 56.5 137.655L52.3909 128.245L71.2105 120.027L75.3299 129.436Z" 
        fill="white"
      />
    </Svg>
  );
};

export default function SplashScreen() {
  const router = useRouter();
  
  // Animation values
  const bubbleOpacity = useRef(new Animated.Value(1)).current;
  const smileOpacity = useRef(new Animated.Value(0)).current;
  const bubbleScale = useRef(new Animated.Value(1)).current;
  const bubbleTranslateX = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslateX = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // Animation sequence
    Animated.sequence([
      // Step 1: Show simple bubble (already visible)
      Animated.delay(500),
      
      // Step 2: Fade out simple bubble and fade in smile bubble
      Animated.parallel([
        Animated.timing(bubbleOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(smileOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
      
      // Step 3: Wait a bit
      Animated.delay(600),
      
      // Step 4: Scale down and move to left
      Animated.parallel([
        Animated.timing(bubbleScale, {
          toValue: 0.17, // Scale down to about 42.5pt (250 * 0.17)
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(bubbleTranslateX, {
          toValue: -SCREEN_WIDTH * 0.28, // Move to left
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      
      // Step 5: Slide in text from right
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(textTranslateX, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      
      // Step 6: Wait before navigating
      Animated.delay(800),
    ]).start(() => {
      // Navigate to auth screen after animation completes
      router.replace('/auth');
    });
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        {/* Animated container for bubble */}
        <Animated.View
          style={[
            styles.bubbleContainer,
            {
              transform: [
                { scale: bubbleScale },
                { translateX: bubbleTranslateX },
              ],
            },
          ]}
        >
          {/* Simple bubble (fades out) */}
          <Animated.View
            style={[
              styles.bubble,
              {
                opacity: bubbleOpacity,
              },
            ]}
          >
            <SplashBubbleSimple size={250} />
          </Animated.View>
          
          {/* Smile bubble (fades in) */}
          <Animated.View
            style={[
              styles.bubble,
              {
                opacity: smileOpacity,
              },
            ]}
          >
            <SplashBubbleWithSmile size={250} />
          </Animated.View>
        </Animated.View>

        {/* CitiSense text */}
        <Animated.Text
          style={[
            styles.text,
            {
              opacity: textOpacity,
              transform: [{ translateX: textTranslateX }],
            },
          ]}
        >
          CitiSense
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  bubbleContainer: {
    width: 250,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -40, // Adjust upward to visually center (compensate for tail)
  },
  bubble: {
    position: 'absolute',
  },
  text: {
    fontSize: 36,
    fontWeight: '700',
    color: 'white',
    marginLeft: 12,
  },
});
