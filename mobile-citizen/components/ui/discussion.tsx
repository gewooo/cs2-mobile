import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/colors';

// Types
export interface Comment {
  id: string;
  author: {
    name: string;
    displayName: string;
    avatarColor: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
  replies?: Comment[];
  replyCount?: number;
}

interface DiscussionSectionProps {
  comments: Comment[];
  onLikeComment: (commentId: string) => void;
  onReply: (commentId: string, content: string) => void;
  onAddComment: (content: string) => void;
  onReportComment?: (commentId: string) => void;
  totalComments?: number;
}

// Icons
const HeartIcon = ({ filled = false, size = 18 }: { filled?: boolean; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? '#EF4444' : 'none'}>
    <Path
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      stroke={filled ? '#EF4444' : '#D1D5DB'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const FilterIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"
      stroke="#6B7280"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const CloseIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 6L6 18M6 6l12 12"
      stroke="#6B7280"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ImageIcon = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path
      d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"
      stroke="#9CA3AF"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21"
      stroke="#9CA3AF"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const MentionIcon = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
      stroke="#9CA3AF"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"
      stroke="#9CA3AF"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Avatar colors for anonymous users
const avatarColors = [
  '#F43F5E', // Rose
  '#8B5CF6', // Violet
  '#3B82F6', // Blue
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#EC4899', // Pink
  '#6366F1', // Indigo
  '#14B8A6', // Teal
  '#EF4444', // Red
  '#84CC16', // Lime
];

// Anonymous animal names matching the image
const animalNames = [
  'Shy Eagle',
  'Gentle Bird',
  'Mysterious Tarsier',
  'Timid Spider',
  'Hidden Frog',
  'Nameless Carabao',
  'Silent Owl',
  'Brave Tamaraw',
  'Curious Cat',
  'Wandering Deer',
];

// Get consistent avatar color based on name
export const getAvatarColor = (name: string): string => {
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return avatarColors[hash % avatarColors.length];
};

// Avatar Component
function UserAvatar({ name, color, size = 40 }: { name: string; color: string; size?: number }) {
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <View style={[styles.avatar, { width: size, height: size, backgroundColor: color }]}>
      <Text style={[styles.avatarText, { fontSize: size * 0.35 }]}>{initials}</Text>
    </View>
  );
}

// Single Comment Card
function CommentCard({
  comment,
  onLike,
  onReply,
  onReport,
  isReply = false,
}: {
  comment: Comment;
  onLike: () => void;
  onReply: () => void;
  onReport?: () => void;
  isReply?: boolean;
}) {
  return (
    <View style={[styles.commentCard, isReply && styles.replyCard]}>
      <UserAvatar
        name={comment.author.displayName}
        color={comment.author.avatarColor}
        size={isReply ? 32 : 40}
      />
      <View style={styles.commentContent}>
        <View style={styles.commentHeader}>
          <Text style={styles.commentAuthor}>{comment.author.displayName}</Text>
        </View>
        <Text style={styles.commentText}>{comment.content}</Text>
        <View style={styles.commentActions}>
          <Text style={styles.timestamp}>{comment.timestamp}</Text>
          <TouchableOpacity onPress={onReply}>
            <Text style={styles.replyButton}>Reply</Text>
          </TouchableOpacity>
          {onReport && (
            <TouchableOpacity onPress={onReport}>
              <Text style={styles.reportButton}>Report</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      <TouchableOpacity style={styles.likeContainer} onPress={onLike}>
        <HeartIcon filled={comment.isLiked} />
        <Text style={[styles.likeCount, comment.isLiked && styles.likeCountActive]}>
          {comment.likes}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// Reply Input Component (inline for replying)
function ReplyInput({
  onSend,
  placeholder = 'Write a reply...',
  autoFocus = false,
}: {
  onSend: (text: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim()) {
      onSend(text.trim());
      setText('');
    }
  };

  return (
    <View style={styles.replyInputContainer}>
      <TextInput
        style={styles.replyTextInput}
        placeholder={placeholder}
        placeholderTextColor={Colors.text.tertiary}
        value={text}
        onChangeText={setText}
        multiline
        maxLength={500}
        autoFocus={autoFocus}
        onSubmitEditing={handleSend}
      />
      <TouchableOpacity 
        style={[styles.replySendButton, !text.trim() && styles.replySendButtonDisabled]}
        onPress={handleSend}
        disabled={!text.trim()}
      >
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
          <Path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke={text.trim() ? '#FFFFFF' : '#9CA3AF'} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </TouchableOpacity>
    </View>
  );
}

// Add Comment Input Component (bottom bar matching the design)
function AddCommentInput({
  onSend,
}: {
  onSend: (text: string) => void;
}) {
  const [text, setText] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSend = () => {
    if (text.trim()) {
      onSend(text.trim());
      setText('');
    }
  };

  return (
    <View style={styles.addCommentBar}>
      <View style={styles.addCommentAvatar}>
        <Text style={styles.addCommentAvatarText}>👤</Text>
      </View>
      <View style={styles.addCommentInputWrapper}>
        <TextInput
          style={styles.addCommentInput}
          placeholder="+ Add comment"
          placeholderTextColor="#9CA3AF"
          value={text}
          onChangeText={setText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onSubmitEditing={handleSend}
          returnKeyType="send"
        />
      </View>
      <View style={styles.addCommentIcons}>
        <TouchableOpacity style={styles.iconButton}>
          <ImageIcon />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <MentionIcon />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Main Discussion Section Component
export function DiscussionSection({
  comments,
  onLikeComment,
  onReply,
  onAddComment,
  onReportComment,
  totalComments,
}: DiscussionSectionProps) {
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const handleReply = (commentId: string, content: string) => {
    onReply(commentId, content);
    setReplyingTo(null);
  };

  const renderComment = ({ item }: { item: Comment }) => (
    <View>
      <CommentCard
        comment={item}
        onLike={() => onLikeComment(item.id)}
        onReply={() => setReplyingTo(replyingTo === item.id ? null : item.id)}
        onReport={onReportComment ? () => onReportComment(item.id) : undefined}
      />
      {/* Reply Input for this comment */}
      {replyingTo === item.id && (
        <View style={styles.replyInputWrapper}>
          <ReplyInput
            onSend={(content) => handleReply(item.id, content)}
            placeholder={`Reply to ${item.author.displayName}...`}
            autoFocus
          />
        </View>
      )}
      {/* Show replies if any */}
      {item.replies &&
        item.replies.map((reply) => (
          <CommentCard
            key={reply.id}
            comment={reply}
            onLike={() => onLikeComment(reply.id)}
            onReply={() => setReplyingTo(reply.id)}
            onReport={onReportComment ? () => onReportComment(reply.id) : undefined}
            isReply
          />
        ))}
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
      keyboardVerticalOffset={100}
    >
      {/* Comments List */}
      <FlatList
        data={comments}
        renderItem={renderComment}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.commentsList}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No discussions yet</Text>
            <Text style={styles.emptySubtext}>Be the first to share your thoughts!</Text>
          </View>
        }
      />

      {/* Add Comment Input */}
      <AddCommentInput onSend={onAddComment} />
    </KeyboardAvoidingView>
  );
}

// Compact Discussion Preview for Post Cards
export function DiscussionPreview({
  comments,
  totalComments,
  onViewAll,
  onLikeComment,
}: {
  comments: Comment[];
  totalComments: number;
  onViewAll: () => void;
  onLikeComment: (commentId: string) => void;
}) {
  const previewComments = comments.slice(0, 3);

  return (
    <View style={styles.previewContainer}>
      {/* Preview Header */}
      <TouchableOpacity style={styles.previewHeader} onPress={onViewAll}>
        <Text style={styles.previewTitle}>
          {totalComments} {totalComments === 1 ? 'comment' : 'comments'}
        </Text>
        <Text style={styles.viewAllText}>View all</Text>
      </TouchableOpacity>

      {/* Preview Comments */}
      {previewComments.map((comment, index) => (
        <View key={comment.id}>
          <CommentCard
            comment={comment}
            onLike={() => onLikeComment(comment.id)}
            onReply={onViewAll}
          />
          {index < previewComments.length - 1 && <View style={styles.separator} />}
        </View>
      ))}

      {/* View More Button */}
      {totalComments > 3 && (
        <TouchableOpacity style={styles.viewMoreButton} onPress={onViewAll}>
          <Text style={styles.viewMoreText}>
            View {totalComments - 3} more {totalComments - 3 === 1 ? 'comment' : 'comments'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// Mock data generator for testing
export function generateMockComments(count: number = 5): Comment[] {
  const sampleTexts = [
    'Totoo yan! Kahapon lang ako pumunta dyan, 7:30am dumating ako tapos 12pm na ako natapos. Halos kalahating araw ko nasayang sa kakahintay. Sana dagdagan nila yung staff or improve yung sistema nila.',
    'Grabe naman kayo magreklamo! 3 hours lang yan, akala mo naman buong buhay mo nasayang. Eh kung nag-prepare ka ng maayos at nag-research, di sana mabilis lang yan. Mga tamad mag-google tapos pag natagalan, reklamo agad. Typical Pinoy mentality!',
    'Excuse me?! 3 hours lang?! Ikaw ba naman mag-leave sa work, gastos pa pamasahe, tapos sasabihin mong "3 hours lang"?! At nag-research nga ako, complete lahat ng documents ko! Yung problema, yung sistema nila ang bulok, hindi ako! Wag kang assuming na tamad ako, baka ikaw yung walang alam sa hirap ng ordinaryong tao!',
    'Korek! Tapos yung mga staff pa parang walang sense of urgency. Nakikita nila yung mahaba ng pila pero ang bagal pa rin ng kilos. May ilan pa nga na nakikita kong nag-cecellphone habang may customer. Very unprofessional.',
    'Same experience! Tatlong beses na ako bumalik kasi lagi daw may kulang sa documents ko. Eh kung sinabi nila agad nung una pa lang yung complete requirements, di sana hindi na ako bumabalik-balik. Nakaka-frustrated talaga.',
    'Tatlong beses ka bumalik? Eh kasalanan mo yan! Lahat ng requirements naka-post na sa website at sa pader ng office. Bakit ayaw ninyong magbasa?! Tapos pag may kulang, sisiisihin ninyo yung staff. Matuto kayong mag-take responsibility sa sarili ninyong kapabayaan!',
    'Nakakarelate ako dito! Yung worst part pa, yung mga instruction na binibigay ng staff minsan magkakaiba. Yung sabi nung isa pwede na daw yun, yung isa naman kulang pa raw. Dapat may standard procedure na sinusunod lahat ng staff.',
    'True po yan! Yung kaibigan ko nga nag-file ng business permit last month, halos 5 days bago nakuha lahat ng clearances from different offices. Kung pwede lang sana i-streamline yung process para one-stop shop na lang.',
  ];

  return Array.from({ length: count }, (_, index) => {
    const animalName = animalNames[index % animalNames.length];
    return {
      id: `comment-${index + 1}`,
      author: {
        name: `user${index + 1}`,
        displayName: animalName,
        avatarColor: getAvatarColor(animalName),
      },
      content: sampleTexts[index % sampleTexts.length],
      timestamp: index === 0 ? '11:35 AM' : index === 1 ? '12:22 PM' : '3 days ago',
      likes: Math.floor(Math.random() * 150) + 50,
      isLiked: Math.random() > 0.5,
      replyCount: Math.floor(Math.random() * 5),
    };
  });
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: '#F43F5E',
  },
  headerTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text.light,
  },
  commentCount: {
    fontSize: FontSizes.sm,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  commentsList: {
    paddingVertical: Spacing.sm,
  },
  commentCard: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  replyCard: {
    marginLeft: 48,
    paddingLeft: Spacing.sm,
  },
  avatar: {
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.text.light,
    fontWeight: '600',
  },
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: 2,
  },
  commentAuthor: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  commentText: {
    fontSize: FontSizes.sm,
    color: Colors.text.primary,
    lineHeight: 20,
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginTop: Spacing.xs,
  },
  timestamp: {
    fontSize: FontSizes.xs,
    color: Colors.text.tertiary,
  },
  replyButton: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: Colors.text.secondary,
  },
  reportButton: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: '#EF4444',
  },
  likeContainer: {
    alignItems: 'center',
    paddingLeft: Spacing.sm,
  },
  likeCount: {
    fontSize: FontSizes.xs,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  likeCountActive: {
    color: '#EF4444',
  },
  separator: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginVertical: Spacing.xs,
    marginLeft: 56,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  textInput: {
    flex: 1,
    backgroundColor: Colors.inputFill,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: FontSizes.sm,
    color: Colors.text.primary,
    maxHeight: 100,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.inputFill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  replyInputWrapper: {
    marginLeft: 48,
    marginTop: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  replyInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  replyTextInput: {
    flex: 1,
    fontSize: FontSizes.sm,
    color: Colors.text.primary,
    padding: 0,
  },
  replySendButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  replySendButtonDisabled: {
    backgroundColor: '#E5E7EB',
  },
  // Add Comment Bar - matching the design
  addCommentBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: Spacing.sm,
  },
  addCommentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addCommentAvatarText: {
    fontSize: 18,
  },
  addCommentInputWrapper: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  addCommentInput: {
    fontSize: FontSizes.sm,
    color: Colors.text.primary,
    padding: 0,
  },
  addCommentIcons: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  iconButton: {
    padding: 4,
  },
  addCommentContainer: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  emptyText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text.secondary,
  },
  emptySubtext: {
    fontSize: FontSizes.sm,
    color: Colors.text.tertiary,
    marginTop: Spacing.xs,
  },
  // Preview Styles
  previewContainer: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  previewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: '#F43F5E',
  },
  previewTitle: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.text.light,
  },
  viewAllText: {
    fontSize: FontSizes.sm,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  viewMoreButton: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  viewMoreText: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
    fontWeight: '500',
  },
});

export default DiscussionSection;
