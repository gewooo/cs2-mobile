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

export default function AboutCitiSenseScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About CitiSense</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.textContainer}>
          <Text style={styles.paragraph}>
            CitiSense is a mobile platform designed to strengthen transparency and accountability in local government service delivery. Built in compliance with the Citizen's Charter under RA 11032 (EODB-EGSD Act of 2018), the app empowers citizens to provide public feedback on government services, track the status of their concerns in real-time, and recognize exemplary efforts by public officials and employees. By bridging the gap between citizens and their local government units, CitiSense promotes integrity, reduces red tape, and ensures that service standards are met with efficiency and responsiveness.
          </Text>

          <Text style={styles.paragraph}>
            Through accessible, transparent mechanisms for citizen engagement, the platform supports the State's commitment to good governance, public affairs management, and the prevention of graft and corruption. This application is developed as a capstone project by Bachelor of Science in Information Technology Students with specialization in Data Analytics at Pangasinan State University.
          </Text>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              © 2026 CitiSense. All rights reserved. A capstone project by BSIT students with specialization in Data Analytics, Pangasinan State University. This application is developed in support of the Republic Act 11032 (Ease of Doing Business and Efficient Government Service Delivery Act of 2018) and the implementation of the Citizen's Charter by Philippine Local Government Units.
            </Text>
          </View>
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
  },
  textContainer: {
    padding: 20,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 24,
    color: '#374151',
    textAlign: 'justify',
    marginBottom: 20,
  },
  footer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  footerText: {
    fontSize: 12,
    lineHeight: 18,
    color: '#6B7280',
    fontStyle: 'italic',
    textAlign: 'justify',
  },
});
