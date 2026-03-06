import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect, Ellipse } from 'react-native-svg';
import { Colors } from '@/constants/colors';

const tabs = ['All', 'Replies', 'Comments', 'Likes', 'Reposts', 'Follows'];

// Empty mailbox illustration
function MailboxIllustration() {
  return (
    <Svg width={200} height={180} viewBox="0 0 200 180" fill="none">
      {/* Mailbox post */}
      <Rect x={90} y={100} width={12} height={80} fill="#4B7BE5" />
      {/* Mailbox body */}
      <Path d="M50 60 H140 Q160 60 160 80 V110 Q160 130 140 130 H50 Q30 130 30 110 V80 Q30 60 50 60 Z" fill="#4B7BE5" />
      {/* Mailbox opening/door */}
      <Path d="M160 95 C180 95 180 75 160 75 L160 95" fill="#3B6BD4" />
      <Ellipse cx={160} cy={85} rx={20} ry={20} fill="#2A5BBE" />
      {/* Door flap open */}
      <Path d="M140 60 Q160 50 180 70 L180 100 Q160 80 140 90 Z" fill="#5B8BF5" />
      {/* Bee body */}
      <Ellipse cx={175} cy={45} rx={12} ry={8} fill="#F5C842" />
      <Ellipse cx={183} cy={45} rx={6} ry={5} fill="#1F2937" />
      <Ellipse cx={167} cy={45} rx={4} ry={3} fill="#1F2937" />
      {/* Bee stripes */}
      <Path d="M171 40 L171 50" stroke="#1F2937" strokeWidth={2} />
      <Path d="M175 39 L175 51" stroke="#1F2937" strokeWidth={2} />
      <Path d="M179 40 L179 50" stroke="#1F2937" strokeWidth={2} />
      {/* Bee wings */}
      <Ellipse cx={172} cy={38} rx={8} ry={5} fill="#FFB6C1" opacity={0.7} />
      <Ellipse cx={178} cy={36} rx={6} ry={4} fill="#FFB6C1" opacity={0.7} />
      {/* Motion lines */}
      <Path d="M150 50 L140 55" stroke="#F5C842" strokeWidth={2} strokeLinecap="round" />
      <Path d="M148 45 L138 45" stroke="#F5C842" strokeWidth={2} strokeLinecap="round" />
      <Path d="M150 40 L140 35" stroke="#F5C842" strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'resolved' | 'reply' | 'repost';
  user: string;
  message: string;
  time: string;
  isRead: boolean;
}

const mockNotifications: Notification[] = [];

function NotificationItem({ item }: { item: Notification }) {
  const typeEmojis: Record<string, string> = {
    like: '❤️',
    comment: '💬',
    follow: '👋',
    mention: '@',
    resolved: '✅',
    reply: '↩️',
    repost: '🔄',
  };

  return (
    <TouchableOpacity style={[styles.notificationItem, !item.isRead && styles.notificationUnread]}>
      <View style={styles.notificationIcon}>
        <Text style={styles.notificationEmoji}>{typeEmojis[item.type]}</Text>
      </View>
      <View style={styles.notificationContent}>
        <Text style={styles.notificationText}>
          <Text style={styles.notificationUser}>{item.user}</Text> {item.message}
        </Text>
        <Text style={styles.notificationTime}>{item.time}</Text>
      </View>
      {!item.isRead && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
}

export default function NotificationsScreen() {
  const [selectedTab, setSelectedTab] = useState('All');

  const filteredNotifications = mockNotifications.filter(n => {
    if (selectedTab === 'All') return true;
    if (selectedTab === 'Replies') return n.type === 'reply';
    if (selectedTab === 'Comments') return n.type === 'comment';
    if (selectedTab === 'Likes') return n.type === 'like';
    if (selectedTab === 'Reposts') return n.type === 'repost';
    if (selectedTab === 'Follows') return n.type === 'follow';
    return true;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContainer}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, selectedTab === tab && styles.tabActive]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.divider} />

      {filteredNotifications.length === 0 ? (
        <View style={styles.emptyState}>
          <MailboxIllustration />
          <Text style={styles.emptyText}>Your notification is quiet...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredNotifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <NotificationItem item={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  tabsWrapper: {
    paddingHorizontal: 16,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  tabTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.primary,
    marginTop: 20,
  },
  listContent: {
    paddingVertical: 8,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
  },
  notificationUnread: {
    backgroundColor: '#F0F7FF',
  },
  notificationIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  notificationEmoji: {
    fontSize: 20,
  },
  notificationContent: {
    flex: 1,
  },
  notificationText: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 20,
  },
  notificationUser: {
    fontWeight: '600',
    color: '#1F2937',
  },
  notificationTime: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 2,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
    marginLeft: 8,
  },
});
