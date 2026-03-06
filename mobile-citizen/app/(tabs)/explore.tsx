import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { Colors } from '@/constants/colors';

// Icons
function TrendingIcon() {
  return (
    <Text style={{ fontSize: 24 }}>🔥</Text>
  );
}

function ChevronDownIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M6 9l6 6 6-6" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// Emoji components
const HappyEmoji = () => <Text style={styles.emoji}>😊</Text>;
const NeutralEmoji = () => <Text style={styles.emoji}>😐</Text>;
const FrustratedEmoji = () => <Text style={styles.emoji}>😤</Text>;
const AngryEmoji = () => <Text style={styles.emoji}>😡</Text>;
const ConcernedEmoji = () => <Text style={styles.emoji}>😰</Text>;

interface TrendingItem {
  rank: number;
  topic: string;
  count: string;
  isTrending?: boolean;
}

interface ProjectItem {
  rank: number;
  title: string;
  status: 'Ongoing' | 'Completed';
  location: string;
  date: string;
}

const trendingData: TrendingItem[] = [
  { rank: 1, topic: 'bastos na employee sa city hall', count: '2.3k feedbacks', isTrending: true },
  { rank: 2, topic: 'sirang daan anonas', count: '1.8k feedbacks' },
  { rank: 3, topic: 'basura san vicente', count: '1.5k feedbacks' },
  { rank: 4, topic: 'traffic sa 168', count: '1.2k feedbacks' },
  { rank: 5, topic: 'walang health facility', count: '980 feedbacks' },
  { rank: 6, topic: 'brownout sa poblacion', count: '856 feedbacks' },
  { rank: 7, topic: 'walang tubig sa umaga', count: '742 feedbacks' },
  { rank: 8, topic: 'maingay na videoke', count: '689 feedbacks' },
  { rank: 9, topic: 'sira na street lights', count: '623 feedbacks' },
  { rank: 10, topic: 'baha sa underpass', count: '578 feedbacks' },
];

const projectsData: ProjectItem[] = [
  { rank: 1, title: 'Road Repair Project', status: 'Ongoing', location: 'Anonas Street', date: 'Jan 15, 2025' },
  { rank: 2, title: 'Free Medical Mission', status: 'Completed', location: 'Barangay Hall', date: 'Jan 12, 2025' },
  { rank: 3, title: 'Street Light Installation', status: 'Completed', location: 'San Vicente', date: 'Jan 10, 2025' },
  { rank: 4, title: 'Drainage System Upgrade', status: 'Ongoing', location: 'Market Area', date: 'Jan 8, 2025' },
  { rank: 5, title: 'Waste Segregation Program', status: 'Ongoing', location: 'City-wide', date: 'Jan 5, 2025' },
  { rank: 6, title: 'Traffic Management System', status: 'Completed', location: '168 Intersection', date: 'Jan 3, 2025' },
  { rank: 7, title: 'Public WiFi Rollout', status: 'Completed', location: 'Plaza Central', date: 'Dec 28, 2024' },
  { rank: 8, title: 'Water Supply Improvement', status: 'Ongoing', location: 'Poblacion', date: 'Dec 25, 2024' },
  { rank: 9, title: 'Community Pantry Setup', status: 'Completed', location: 'Barangay Centers', date: 'Dec 22, 2024' },
  { rank: 10, title: 'School Building Renovation', status: 'Ongoing', location: 'Elementary School', date: 'Dec 20, 2024' },
];

export default function ExploreScreen() {
  const [timeRange, setTimeRange] = useState('Last 7 days');
  const [showAllTrending, setShowAllTrending] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Explore</Text>
        </View>

        {/* What's Happening */}
        <View style={styles.section}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>What's happening</Text>
              <Text style={styles.cardSubtitle}>Trending in your city</Text>
            </View>
            <View style={styles.cardContent}>
              {(showAllTrending ? trendingData : trendingData.slice(0, 5)).map((item) => (
                <TouchableOpacity key={item.rank} style={styles.trendingItem}>
                  <View style={styles.trendingLeft}>
                    <Text style={styles.trendingRank}>{item.rank}</Text>
                    {item.isTrending && <TrendingIcon />}
                  </View>
                  <View style={styles.trendingContent}>
                    <Text style={styles.trendingTopic}>{item.topic}</Text>
                    {item.isTrending && (
                      <Text style={styles.trendingBadge}>Trending now</Text>
                    )}
                    <Text style={styles.trendingCount}>{item.count}</Text>
                  </View>
                </TouchableOpacity>
              ))}
              {trendingData.length > 5 && (
                <TouchableOpacity 
                  style={styles.showMoreButton}
                  onPress={() => setShowAllTrending(!showAllTrending)}
                >
                  <Text style={styles.showMoreText}>
                    {showAllTrending ? 'Show less' : 'Show more'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* What's Done */}
        <View style={styles.section}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>What's done</Text>
              <Text style={styles.cardSubtitle}>Recent city government activities</Text>
            </View>
            <View style={styles.cardContent}>
              {(showAllProjects ? projectsData : projectsData.slice(0, 5)).map((item) => (
                <View key={item.rank} style={styles.projectItem}>
                  <Text style={styles.projectRank}>{item.rank}</Text>
                  <View style={styles.projectContent}>
                    <Text style={styles.projectTitle}>{item.title}</Text>
                    <View style={styles.projectMeta}>
                      <View style={[
                        styles.statusBadge,
                        item.status === 'Completed' ? styles.statusCompleted : styles.statusOngoing
                      ]}>
                        <Text style={[
                          styles.statusText,
                          item.status === 'Completed' ? styles.statusTextCompleted : styles.statusTextOngoing
                        ]}>
                          {item.status}
                        </Text>
                      </View>
                      <Text style={styles.projectLocation}>• {item.location}</Text>
                      <Text style={styles.projectDate}>• {item.date}</Text>
                    </View>
                  </View>
                </View>
              ))}
              {projectsData.length > 5 && (
                <TouchableOpacity 
                  style={styles.showMoreButton}
                  onPress={() => setShowAllProjects(!showAllProjects)}
                >
                  <Text style={styles.showMoreText}>
                    {showAllProjects ? 'Show less' : 'Show more'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* Analytics Section */}
        <View style={styles.analyticsSection}>
          <View style={styles.analyticsHeader}>
            <View>
              <Text style={styles.analyticsTitle}>Analytics</Text>
              <Text style={styles.analyticsSubtitle}>Community insights and engagement</Text>
            </View>
            <TouchableOpacity style={styles.timeRangeButton}>
              <Text style={styles.timeRangeText}>{timeRange}</Text>
              <ChevronDownIcon />
            </TouchableOpacity>
          </View>

          {/* Analytics Cards */}
          <View style={styles.analyticsCards}>
            {/* Resolution Rate */}
            <View style={styles.analyticsCard}>
              <View style={styles.analyticsCardHeader}>
                <Text style={styles.analyticsCardTitle}>Resolution Rate</Text>
                <Text style={styles.analyticsCardSubtitle}>Track city's response effectiveness</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '56%' }]} />
              </View>
              <View style={styles.analyticsStats}>
                <View style={styles.analyticsStat}>
                  <Text style={styles.analyticsStatValue}>2156</Text>
                  <Text style={styles.analyticsStatLabel}>Resolved</Text>
                </View>
                <View style={styles.analyticsStat}>
                  <Text style={styles.analyticsStatValue}>1691</Text>
                  <Text style={styles.analyticsStatLabel}>Pending</Text>
                </View>
                <View style={styles.analyticsStat}>
                  <Text style={styles.analyticsStatValue}>3847</Text>
                  <Text style={styles.analyticsStatLabel}>Total</Text>
                </View>
              </View>
              <View style={styles.percentageContainer}>
                <Text style={styles.percentageValue}>56%</Text>
                <Text style={styles.percentageLabel}>56 PERCENT</Text>
              </View>
            </View>

            {/* City Mood */}
            <View style={styles.analyticsCard}>
              <View style={styles.analyticsCardHeader}>
                <Text style={styles.analyticsCardTitle}>City Mood</Text>
                <Text style={styles.analyticsCardSubtitle}>Community sentiment overview</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '72%' }]} />
              </View>
              <View style={styles.moodContainer}>
                <View style={styles.moodItem}>
                  <HappyEmoji />
                  <Text style={styles.moodLabel}>Happy</Text>
                  <Text style={styles.moodPercentage}>35%</Text>
                </View>
                <View style={styles.moodItem}>
                  <NeutralEmoji />
                  <Text style={styles.moodLabel}>Neutral</Text>
                  <Text style={styles.moodPercentage}>28%</Text>
                </View>
                <View style={styles.moodItem}>
                  <FrustratedEmoji />
                  <Text style={styles.moodLabel}>Frustrated</Text>
                  <Text style={styles.moodPercentage}>22%</Text>
                </View>
                <View style={styles.moodItem}>
                  <AngryEmoji />
                  <Text style={styles.moodLabel}>Angry</Text>
                  <Text style={styles.moodPercentage}>10%</Text>
                </View>
                <View style={styles.moodItem}>
                  <ConcernedEmoji />
                  <Text style={styles.moodLabel}>Concerned</Text>
                  <Text style={styles.moodPercentage}>5%</Text>
                </View>
              </View>
              <View style={styles.sentimentContainer}>
                <Text style={styles.sentimentValue}>Optimistic</Text>
                <Text style={styles.sentimentScore}>72 SCORE</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  section: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  cardContent: {
    padding: 12,
  },
  trendingItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  trendingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginRight: 12,
  },
  trendingRank: {
    fontSize: 16,
    fontWeight: '600',
    color: '#9CA3AF',
    width: 24,
  },
  trendingContent: {
    flex: 1,
  },
  trendingTopic: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 4,
  },
  trendingBadge: {
    fontSize: 11,
    fontWeight: '600',
    color: '#EF4444',
    marginBottom: 2,
  },
  trendingCount: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  projectItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  projectRank: {
    fontSize: 16,
    fontWeight: '600',
    color: '#9CA3AF',
    width: 24,
    marginRight: 12,
  },
  projectContent: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },
  projectMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusOngoing: {
    backgroundColor: '#DBEAFE',
  },
  statusCompleted: {
    backgroundColor: '#D1FAE5',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  statusTextOngoing: {
    color: '#1D4ED8',
  },
  statusTextCompleted: {
    color: '#059669',
  },
  projectLocation: {
    fontSize: 12,
    color: '#6B7280',
  },
  projectDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  showMoreButton: {
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    marginTop: 8,
  },
  showMoreText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  analyticsSection: {
    padding: 16,
  },
  analyticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  analyticsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  analyticsSubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 2,
  },
  timeRangeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  timeRangeText: {
    fontSize: 14,
    color: '#374151',
  },
  analyticsCards: {
    gap: 16,
  },
  analyticsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  analyticsCardHeader: {
    marginBottom: 16,
  },
  analyticsCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  analyticsCardSubtitle: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  analyticsStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  analyticsStat: {
    alignItems: 'center',
  },
  analyticsStatValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  analyticsStatLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  percentageContainer: {
    alignItems: 'flex-end',
  },
  percentageValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
  },
  percentageLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  moodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  moodItem: {
    alignItems: 'center',
    gap: 4,
  },
  emoji: {
    fontSize: 32,
  },
  moodLabel: {
    fontSize: 11,
    color: '#6B7280',
  },
  moodPercentage: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
  },
  sentimentContainer: {
    alignItems: 'flex-end',
  },
  sentimentValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
  },
  sentimentScore: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '600',
  },
});
