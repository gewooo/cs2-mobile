import { Tabs } from 'expo-router';
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path, Circle, G, Rect } from 'react-native-svg';
import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';

// Custom icon components
const HomeIcon = ({ color, focused }: { color: string; focused?: boolean }) => (
  <Svg width={26} height={26} viewBox="0 0 24 24" fill={focused ? color : 'none'}>
    <Path
      d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={focused ? color : 'none'}
    />
    <Path d="M9 22V12h6v10" stroke={focused ? '#FFFFFF' : color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const GridIcon = ({ color, focused }: { color: string; focused?: boolean }) => (
  <Svg width={26} height={26} viewBox="0 0 24 24" fill="none">
    <Rect x={3} y={3} width={7} height={7} rx={1} stroke={color} strokeWidth={2} fill={focused ? color : 'none'} />
    <Rect x={14} y={3} width={7} height={7} rx={1} stroke={color} strokeWidth={2} fill={focused ? color : 'none'} />
    <Rect x={3} y={14} width={7} height={7} rx={1} stroke={color} strokeWidth={2} fill={focused ? color : 'none'} />
    <Rect x={14} y={14} width={7} height={7} rx={1} stroke={color} strokeWidth={2} fill={focused ? color : 'none'} />
  </Svg>
);

const PlusIcon = () => (
  <View style={styles.plusButtonContainer}>
    <View style={styles.plusButton}>
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M12 5v14M5 12h14" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
      </Svg>
    </View>
  </View>
);

const BellIcon = ({ color, focused }: { color: string; focused?: boolean }) => (
  <Svg width={26} height={26} viewBox="0 0 24 24" fill={focused ? color : 'none'}>
    <Path
      d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path d="M13.73 21a2 2 0 0 1-3.46 0" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const UserIcon = ({ color, focused }: { color: string; focused?: boolean }) => (
  <Svg width={26} height={26} viewBox="0 0 24 24" fill={focused ? color : 'none'}>
    <Circle cx={12} cy={8} r={4} stroke={color} strokeWidth={2} />
    <Path d="M20 21a8 8 0 10-16 0" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const tintColor = Colors.primary;
  const inactiveColor = '#9CA3AF';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: tintColor,
        tabBarInactiveTintColor: inactiveColor,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E7EB',
          borderTopWidth: 1,
          height: 70,
          paddingBottom: 16,
          paddingTop: 10,
        },
        tabBarShowLabel: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => <HomeIcon color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, focused }) => <GridIcon color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          title: 'Create',
          tabBarIcon: () => <PlusIcon />,
          tabBarStyle: { display: 'none' },
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarIcon: ({ color, focused }) => <BellIcon color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => <UserIcon color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  plusButtonContainer: {
    position: 'relative',
    top: -15,
  },
  plusButton: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
