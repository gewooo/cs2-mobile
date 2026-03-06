import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Svg, { Path, Circle } from 'react-native-svg';
import { Colors } from '@/constants/colors';

function BackIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#374151" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function ChevronRightIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M9 18l6-6-6-6" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function InfoIcon() {
  return (
    <View style={styles.iconCircle}>
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Circle cx={12} cy={12} r={10} stroke="#FFFFFF" strokeWidth={2} />
        <Path d="M12 16v-4M12 8h.01" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

function QuestionIcon() {
  return (
    <View style={[styles.iconCircle, { backgroundColor: Colors.primary }]}>
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Circle cx={12} cy={12} r={10} stroke="#FFFFFF" strokeWidth={2} />
        <Path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

function PlayIcon() {
  return (
    <View style={[styles.iconCircle, { backgroundColor: '#10B981' }]}>
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Circle cx={12} cy={12} r={10} stroke="#FFFFFF" strokeWidth={2} />
        <Path d="M10 8l6 4-6 4V8z" fill="#FFFFFF" />
      </Svg>
    </View>
  );
}

function SparkleIcon() {
  return (
    <View style={[styles.iconCircle, { backgroundColor: '#F59E0B' }]}>
      <Text style={{ fontSize: 24 }}>✨</Text>
    </View>
  );
}

function ShieldIcon() {
  return (
    <View style={[styles.iconCircle, { backgroundColor: '#EF4444' }]}>
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

interface MenuItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  route: string;
}

const menuItems: MenuItem[] = [
  {
    id: 'about',
    title: 'About CitiSense',
    subtitle: 'Statement of purpose',
    icon: <InfoIcon />,
    route: '/help-center/about',
  },
  {
    id: 'faq',
    title: 'Frequently Asked Questions',
    subtitle: 'Common questions and answers',
    icon: <QuestionIcon />,
    route: '/help-center/faq',
  },
  {
    id: 'getting-started',
    title: 'Getting Started',
    subtitle: 'Learn how to use CitiSense',
    icon: <PlayIcon />,
    route: '/help-center/getting-started',
  },
  {
    id: 'whats-new',
    title: "What's New",
    subtitle: 'Latest update & features',
    icon: <SparkleIcon />,
    route: '/help-center/whats-new',
  },
  {
    id: 'terms',
    title: 'Terms & Privacy',
    subtitle: 'Legal information',
    icon: <ShieldIcon />,
    route: '/help-center/terms',
  },
];

export default function HelpCenterScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => router.push(item.route as any)}
          >
            {item.icon}
            <View style={styles.menuItemContent}>
              <Text style={styles.menuItemTitle}>{item.title}</Text>
              <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
            </View>
            <ChevronRightIcon />
          </TouchableOpacity>
        ))}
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    padding: 4,
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  content: {
    flex: 1,
    paddingTop: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
});
