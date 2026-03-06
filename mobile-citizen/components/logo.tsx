import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Colors } from '@/constants/colors';

interface LogoProps {
  variant?: 'full' | 'icon';
  size?: number;
}

export function Logo({ variant = 'full', size = 32 }: LogoProps) {
  const iconSize = size;
  const fontSize = size * 0.75;

  const renderIcon = () => (
    <Svg width={iconSize} height={iconSize} viewBox="0 0 502 502">
      <Path 
        d="M251 0C112.38 0 0 112.38 0 251C0 311.742 21.586 367.464 57.5018 410.864L6.84545 502H251C389.62 502 502 389.62 502 251C502 112.38 389.62 0 251 0ZM167.326 287.509C174.428 303.797 186.129 317.658 200.994 327.393C215.859 337.128 233.242 342.314 251.011 342.314C268.781 342.314 286.163 337.128 301.029 327.393C315.894 317.658 327.595 303.797 334.697 287.509L343.824 266.585L385.65 284.862L376.523 305.764C365.868 330.19 348.318 350.976 326.024 365.574C303.73 380.173 277.66 387.949 251.011 387.949C224.363 387.949 198.293 380.173 175.999 365.574C153.705 350.976 136.154 330.19 125.5 305.764L116.373 284.862L158.176 266.608L167.326 287.509Z" 
        fill={Colors.primary}
      />
    </Svg>
  );

  if (variant === 'icon') {
    return renderIcon();
  }

  return (
    <View style={styles.container}>
      {renderIcon()}
      <View style={styles.textContainer}>
        <Text style={[styles.text, { fontSize, color: Colors.primary }]}>
          Citi
        </Text>
        <Text style={[styles.textBold, { fontSize, color: Colors.primary }]}>
          Sense
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  textContainer: {
    flexDirection: 'row',
  },
  text: {
    fontWeight: '400',
  },
  textBold: {
    fontWeight: '700',
  },
});
