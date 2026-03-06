import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { Colors } from '@/constants/colors';

function BackIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#374151" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export default function TermsPrivacyScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms & Privacy</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy Policy</Text>
          
          <Text style={styles.subsectionTitle}>Data Collection:</Text>
          <Text style={styles.paragraph}>
            We collect only necessary information including your name, contact details, and feedback submissions to facilitate communication with the LGU.
          </Text>

          <Text style={styles.subsectionTitle}>Data Usage:</Text>
          <Text style={styles.paragraph}>
            Your information is used solely for processing feedback, improving services, and generating anonymized analytics.
          </Text>

          <Text style={styles.subsectionTitle}>Data Protection:</Text>
          <Text style={styles.paragraph}>
            All data is encrypted during transmission and storage. We use Firebase Authentication and role-based access control to protect your information.
          </Text>

          <Text style={styles.subsectionTitle}>Privacy Options:</Text>
          <Text style={styles.paragraph}>
            You can submit feedback anonymously. Your real name is never displayed publicly—only your username is shown.
          </Text>

          <Text style={styles.subsectionTitle}>Data Sharing:</Text>
          <Text style={styles.paragraph}>
            We do not sell or share your personal information with third parties. Only authorized LGU personnel can access feedback data.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Terms of Service</Text>
          
          <Text style={styles.subsectionTitle}>User Conduct:</Text>
          <Text style={styles.paragraph}>
            Users must provide truthful feedback and respect community guidelines. Fraudulent or abusive submissions may result in account suspension.
          </Text>

          <Text style={styles.subsectionTitle}>Content Ownership:</Text>
          <Text style={styles.paragraph}>
            You retain ownership of your feedback. By submitting, you grant CitiSense and the LGU the right to use it for service improvement.
          </Text>

          <Text style={styles.subsectionTitle}>Accountability:</Text>
          <Text style={styles.paragraph}>
            All feedback is preserved for transparency. Administrators cannot modify your submissions.
          </Text>

          <Text style={styles.subsectionTitle}>Service Availability:</Text>
          <Text style={styles.paragraph}>
            While we strive for 24/7 availability, services may be temporarily interrupted for maintenance or technical issues.
          </Text>

          <Text style={styles.subsectionTitle}>Updates:</Text>
          <Text style={styles.paragraph}>
            We may update these terms periodically. Continued use of the app constitutes acceptance of updated terms.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>Last Update: January 2026</Text>
          <Text style={styles.footerText}>
            For questions about privacy or terms, contact us at{' '}
            <Text style={styles.link}>citisense@gmail.com</Text>
          </Text>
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
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  subsectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 12,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: '#6B7280',
    textAlign: 'justify',
  },
  footer: {
    padding: 20,
    backgroundColor: '#EFF6FF',
  },
  footerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 8,
  },
  footerText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6B7280',
  },
  link: {
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
});
