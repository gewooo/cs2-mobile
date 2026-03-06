import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';

function BackIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#374151" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

interface VersionUpdate {
  version: string;
  date: string;
  features: string[];
}

const updates: VersionUpdate[] = [
  {
    version: 'v1.2.0',
    date: 'January 2026',
    features: [
      'Added offline draft mode for feedback submission',
      'Improved sentiment analysis accuracy',
      'New dark mode option in settings',
      'Enhanced photo upload with compression',
      'Bug fixes and performance improvements',
    ],
  },
  {
    version: 'v1.1.0',
    date: 'December 2025',
    features: [
      'Introduced community analytics dashboard',
      'Added push notifications for feedback updates',
      'New filter options in community feed',
      'Improved loading speeds',
      'Fixed location tagging issues',
    ],
  },
  {
    version: 'v1.0.0',
    date: 'November 2025',
    features: [
      'Initial launch of CitiSense',
      'Submit and track feedback',
      'View community feedback',
      'Basic analytics dashboard',
      'User authentication and profiles',
    ],
  },
];

export default function WhatsNewScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>What's New</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>Latest updates and improvements to CitiSense</Text>

        {updates.map((update, index) => (
          <View key={index} style={styles.versionCard}>
            <View style={styles.versionHeader}>
              <Text style={styles.versionNumber}>{update.version}</Text>
              <Text style={styles.versionDate}>{update.date}</Text>
            </View>
            <View style={styles.featuresList}>
              {update.features.map((feature, featureIndex) => (
                <View key={featureIndex} style={styles.featureItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>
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
    padding: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginBottom: 24,
  },
  versionCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  versionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  versionNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  versionDate: {
    fontSize: 14,
    color: '#6B7280',
  },
  featuresList: {
    gap: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 16,
    color: '#6B7280',
    marginRight: 8,
    marginTop: 2,
  },
  featureText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
});
