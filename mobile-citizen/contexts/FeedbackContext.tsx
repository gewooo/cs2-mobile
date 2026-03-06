import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { useActivity } from './ActivityContext';

// Types
export type FeedbackType = 'Complaint' | 'Suggestion' | 'Compliment';

export type ServiceCategory = 
  | 'Health' 
  | 'Infrastructure' 
  | 'Social Welfare' 
  | 'Environment' 
  | 'Peace and Order' 
  | 'Public Facilities' 
  | 'Economic Services' 
  | 'Agriculture' 
  | 'Education' 
  | 'Housing' 
  | 'Tourism' 
  | 'Transportation';

export interface FeedbackAuthor {
  id: string;
  name: string;
  citiId: string;
  avatar?: string;
}

export interface FeedbackComment {
  id: string;
  authorId: string;
  authorName: string;
  authorTag: string;
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
  replies?: FeedbackComment[];
}

export interface Feedback {
  id: string;
  author: FeedbackAuthor;
  feedbackTypes: FeedbackType[];
  category: FeedbackType; // Primary category (highest importance)
  subcategory: ServiceCategory;
  location: string;
  content: string;
  images?: string[];
  createdAt: Date;
  updatedAt: Date;
  timestamp: string; // Display format like "2h ago"
  isVerifiedPost: boolean;
  verificationStatus?: 'pending' | 'confirmed';
  resolutionStatus?: 'resolved' | 'in-progress' | null;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isSaved: boolean;
  isReposted: boolean;
  isDraft: boolean;
  commentsList: FeedbackComment[];
}

export interface CreateFeedbackInput {
  feedbackTypes: FeedbackType[];
  subcategory: ServiceCategory;
  location: string;
  content: string;
  images?: string[];
  isDraft?: boolean;
}

export interface UpdateFeedbackInput {
  feedbackTypes?: FeedbackType[];
  subcategory?: ServiceCategory;
  location?: string;
  content?: string;
  images?: string[];
}

interface FeedbackContextType {
  feedbacks: Feedback[];
  drafts: Feedback[];
  isLoading: boolean;
  error?: string;
  // CRUD operations
  createFeedback: (input: CreateFeedbackInput) => Promise<Feedback>;
  updateFeedback: (id: string, input: UpdateFeedbackInput) => Promise<Feedback>;
  deleteFeedback: (id: string) => Promise<void>;
  getFeedbackById: (id: string) => Feedback | undefined;
  // Interactions
  likeFeedback: (id: string) => void;
  saveFeedback: (id: string) => void;
  repostFeedback: (id: string) => void;
  addComment: (feedbackId: string, content: string) => void;
  likeComment: (feedbackId: string, commentId: string) => void;
  replyToComment: (feedbackId: string, commentId: string, content: string) => void;
  // Draft operations
  saveDraft: (input: CreateFeedbackInput) => Promise<Feedback>;
  publishDraft: (draftId: string) => Promise<Feedback>;
  deleteDraft: (id: string) => Promise<void>;
  // Utilities
  refreshFeedbacks: () => Promise<void>;
  clearError: () => void;
}

const FeedbackContext = createContext<FeedbackContextType | undefined>(undefined);

// Helper to generate timestamp display
function getTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

// Helper to determine primary category based on importance
function getPrimaryCategory(types: FeedbackType[]): FeedbackType {
  // Priority: Complaint > Suggestion > Compliment
  if (types.includes('Complaint')) return 'Complaint';
  if (types.includes('Suggestion')) return 'Suggestion';
  return 'Compliment';
}

// Generate unique ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

// Mock comments generator
function generateMockComments(count: number): FeedbackComment[] {
  const comments: FeedbackComment[] = [];
  for (let i = 0; i < count; i++) {
    comments.push({
      id: generateId(),
      authorId: `user-${i}`,
      authorName: ['shytarsier', 'bravetamaraw', 'pinkpanther'][i % 3],
      authorTag: `#${String(Math.floor(1000 + Math.random() * 9000))}`,
      content: 'This is a sample comment on the feedback.',
      timestamp: getTimeAgo(new Date(Date.now() - Math.random() * 86400000)),
      likes: Math.floor(Math.random() * 50),
      isLiked: false,
    });
  }
  return comments;
}

// Initial mock data
const initialFeedbacks: Feedback[] = [
  {
    id: '1',
    author: { id: 'user-1', name: 'shytarsier', citiId: '#0816' },
    feedbackTypes: ['Complaint'],
    category: 'Complaint',
    subcategory: 'Health',
    location: 'San Vicente',
    content: 'Nakakapundi na talaga yung health services dito sa amin. Jusko po, kanina pumunta ako sa health center kasi may ubo at lagnat yung bunso ko. Aba, 2 oras kaming naghintay bago kami maasikaso!',
    images: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
      'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800',
    ],
    createdAt: new Date(Date.now() - 16 * 3600000),
    updatedAt: new Date(Date.now() - 16 * 3600000),
    timestamp: '16h ago',
    isVerifiedPost: true,
    verificationStatus: 'pending',
    resolutionStatus: 'resolved',
    likes: 168,
    comments: 16,
    shares: 32,
    isLiked: true,
    isSaved: false,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(8),
  },
  {
    id: '2',
    author: { id: 'user-2', name: 'bravetamaraw', citiId: '#0408' },
    feedbackTypes: ['Suggestion'],
    category: 'Suggestion',
    subcategory: 'Infrastructure',
    location: 'Anonas',
    content: 'Dapat po maglagay na ng proper drainage system sa area namin. Tuwing umuulan, baha agad dito sa kanto ng Anonas at may nakikita na akong mga daga.',
    images: ['https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800'],
    createdAt: new Date(Date.now() - 2 * 3600000),
    updatedAt: new Date(Date.now() - 2 * 3600000),
    timestamp: '2h ago',
    isVerifiedPost: false,
    verificationStatus: 'confirmed',
    resolutionStatus: 'in-progress',
    likes: 89,
    comments: 24,
    shares: 12,
    isLiked: false,
    isSaved: false,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(6),
  },
  {
    id: '3',
    author: { id: 'user-3', name: 'pinkpanther', citiId: '#1234' },
    feedbackTypes: ['Compliment'],
    category: 'Compliment',
    subcategory: 'Public Facilities',
    location: 'Poblacion',
    content: 'Maganda na po yung bagong plaza! Malinis at may mga halaman. May playground pa para sa mga bata. Salamat sa LGU! Sana may mga bench pa kayo ilagay.',
    images: [],
    createdAt: new Date(Date.now() - 5 * 3600000),
    updatedAt: new Date(Date.now() - 5 * 3600000),
    timestamp: '5h ago',
    isVerifiedPost: true,
    verificationStatus: 'confirmed',
    resolutionStatus: null,
    likes: 245,
    comments: 8,
    shares: 45,
    isLiked: false,
    isSaved: true,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(4),
  },
  {
    id: '4',
    author: { id: 'user-4', name: 'lonemaya', citiId: '#0143' },
    feedbackTypes: ['Complaint'],
    category: 'Complaint',
    subcategory: 'Environment',
    location: 'Bayaoas',
    content: 'Sobrang dami na po ng basura sa kanto namin. Isang linggo na hindi dinadaan yung garbage truck. Nangangamoy na po at nakakahiya sa mga dumadaan.',
    images: ['https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800'],
    createdAt: new Date(Date.now() - 8 * 3600000),
    updatedAt: new Date(Date.now() - 8 * 3600000),
    timestamp: '8h ago',
    isVerifiedPost: true,
    verificationStatus: 'pending',
    resolutionStatus: 'in-progress',
    likes: 124,
    comments: 32,
    shares: 18,
    isLiked: false,
    isSaved: false,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(5),
  },
  {
    id: '5',
    author: { id: 'user-5', name: 'kulotsquad', citiId: '#5678' },
    feedbackTypes: ['Complaint'],
    category: 'Complaint',
    subcategory: 'Peace and Order',
    location: 'Cabaruan',
    content: 'May mga grupo po na nag-iinuman sa kanto tuwing gabi. Nakakaistorbo po lalo na pag weekends dahil maingay hanggang madaling araw.',
    images: [],
    createdAt: new Date(Date.now() - 12 * 3600000),
    updatedAt: new Date(Date.now() - 12 * 3600000),
    timestamp: '12h ago',
    isVerifiedPost: false,
    verificationStatus: 'pending',
    resolutionStatus: null,
    likes: 67,
    comments: 15,
    shares: 8,
    isLiked: false,
    isSaved: false,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(3),
  },
  {
    id: '6',
    author: { id: 'user-6', name: 'pangilinan_juan', citiId: '#9012' },
    feedbackTypes: ['Suggestion'],
    category: 'Suggestion',
    subcategory: 'Transportation',
    location: 'Catablan',
    content: 'Sana po may waiting shed sa harap ng elementary school. Kawawa po mga bata pag umuulan habang naghihintay ng jeep.',
    images: ['https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800'],
    createdAt: new Date(Date.now() - 24 * 3600000),
    updatedAt: new Date(Date.now() - 24 * 3600000),
    timestamp: '1d ago',
    isVerifiedPost: true,
    verificationStatus: 'confirmed',
    resolutionStatus: 'in-progress',
    likes: 198,
    comments: 42,
    shares: 56,
    isLiked: true,
    isSaved: true,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(7),
  },
  {
    id: '7',
    author: { id: 'user-7', name: 'mariatessa', citiId: '#3456' },
    feedbackTypes: ['Compliment'],
    category: 'Compliment',
    subcategory: 'Social Welfare',
    location: 'Consolacion',
    content: 'Salamat po sa LGU sa tulong na ibinigay sa mga senior citizens! Napakalaking tulong po especially sa mga nag-iisa na matatanda.',
    images: [],
    createdAt: new Date(Date.now() - 3 * 3600000),
    updatedAt: new Date(Date.now() - 3 * 3600000),
    timestamp: '3h ago',
    isVerifiedPost: true,
    verificationStatus: 'confirmed',
    resolutionStatus: null,
    likes: 312,
    comments: 28,
    shares: 67,
    isLiked: true,
    isSaved: false,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(6),
  },
  {
    id: '8',
    author: { id: 'user-8', name: 'tekong_rider', citiId: '#7890' },
    feedbackTypes: ['Complaint'],
    category: 'Complaint',
    subcategory: 'Infrastructure',
    location: 'Pinmaludpod',
    content: 'Sobrang lubak na po ng daan papasok sa barangay namin. Napakaraming motor accidents na dahil dito. Sana po maayos na.',
    images: [
      'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800',
      'https://images.unsplash.com/photo-1567449303078-57ad995bd329?w=800',
    ],
    createdAt: new Date(Date.now() - 6 * 3600000),
    updatedAt: new Date(Date.now() - 6 * 3600000),
    timestamp: '6h ago',
    isVerifiedPost: true,
    verificationStatus: 'pending',
    resolutionStatus: 'in-progress',
    likes: 215,
    comments: 54,
    shares: 38,
    isLiked: false,
    isSaved: false,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(8),
  },
  {
    id: '9',
    author: { id: 'user-9', name: 'nanay_luz', citiId: '#2345' },
    feedbackTypes: ['Suggestion'],
    category: 'Suggestion',
    subcategory: 'Education',
    location: 'Labit Proper',
    content: 'Sana po may libreng tutorial center para sa mga estudyante. Maraming bata dito na nahihirapan sa math at science.',
    images: [],
    createdAt: new Date(Date.now() - 48 * 3600000),
    updatedAt: new Date(Date.now() - 48 * 3600000),
    timestamp: '2d ago',
    isVerifiedPost: false,
    verificationStatus: 'pending',
    resolutionStatus: null,
    likes: 156,
    comments: 23,
    shares: 41,
    isLiked: false,
    isSaved: true,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(4),
  },
  {
    id: '10',
    author: { id: 'user-10', name: 'fisher_boy', citiId: '#6789' },
    feedbackTypes: ['Complaint'],
    category: 'Complaint',
    subcategory: 'Agriculture',
    location: 'Macalong',
    content: 'Yung irrigation system po dito sa palayan namin ay sira na. Halos isang buwan na kaming walang tubig at namamatay na yung mga palay.',
    images: ['https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?w=800'],
    createdAt: new Date(Date.now() - 20 * 3600000),
    updatedAt: new Date(Date.now() - 20 * 3600000),
    timestamp: '20h ago',
    isVerifiedPost: true,
    verificationStatus: 'confirmed',
    resolutionStatus: 'in-progress',
    likes: 178,
    comments: 36,
    shares: 29,
    isLiked: false,
    isSaved: false,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(5),
  },
  {
    id: '11',
    author: { id: 'user-11', name: 'ate_nene', citiId: '#4567' },
    feedbackTypes: ['Compliment'],
    category: 'Compliment',
    subcategory: 'Health',
    location: 'Santo Domingo',
    content: 'Salamat po sa free medical mission kahapon! Nakapagpa-check up na rin ako at nabigyan ng libre na gamot. God bless po sa lahat ng volunteers!',
    images: ['https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800'],
    createdAt: new Date(Date.now() - 1 * 3600000),
    updatedAt: new Date(Date.now() - 1 * 3600000),
    timestamp: '1h ago',
    isVerifiedPost: true,
    verificationStatus: 'confirmed',
    resolutionStatus: null,
    likes: 423,
    comments: 67,
    shares: 89,
    isLiked: true,
    isSaved: true,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(9),
  },
  {
    id: '12',
    author: { id: 'user-12', name: 'tatay_bert', citiId: '#8901' },
    feedbackTypes: ['Suggestion'],
    category: 'Suggestion',
    subcategory: 'Economic Services',
    location: 'Oltama',
    content: 'Sana po may livelihood training para sa mga unemployed. Marami pong gustong matuto ng bagong skills tulad ng welding at carpentry.',
    images: [],
    createdAt: new Date(Date.now() - 36 * 3600000),
    updatedAt: new Date(Date.now() - 36 * 3600000),
    timestamp: '1d ago',
    isVerifiedPost: false,
    verificationStatus: 'pending',
    resolutionStatus: null,
    likes: 134,
    comments: 19,
    shares: 24,
    isLiked: false,
    isSaved: false,
    isReposted: false,
    isDraft: false,
    commentsList: generateMockComments(3),
  },
];

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(initialFeedbacks);
  const [drafts, setDrafts] = useState<Feedback[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const { addActivity } = useActivity();

  const clearError = useCallback(() => {
    setError(undefined);
  }, []);

  const createFeedback = useCallback(async (input: CreateFeedbackInput): Promise<Feedback> => {
    setIsLoading(true);
    setError(undefined);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const newFeedback: Feedback = {
        id: generateId(),
        author: {
          id: 'current-user',
          name: 'shytarsier',
          citiId: '#0816',
        },
        feedbackTypes: input.feedbackTypes,
        category: getPrimaryCategory(input.feedbackTypes),
        subcategory: input.subcategory,
        location: input.location,
        content: input.content,
        images: input.images || [],
        createdAt: new Date(),
        updatedAt: new Date(),
        timestamp: 'Just now',
        isVerifiedPost: false,
        verificationStatus: 'pending',
        resolutionStatus: null,
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
        isSaved: false,
        isReposted: false,
        isDraft: input.isDraft || false,
        commentsList: [],
      };

      if (input.isDraft) {
        setDrafts(prev => [newFeedback, ...prev]);
      } else {
        setFeedbacks(prev => [newFeedback, ...prev]);
        
        // Log activity
        addActivity({
          type: 'post',
          title: 'Posted feedback',
          description: `${input.category} about ${input.subcategory} in ${input.location}`,
          relatedId: newFeedback.id,
        });
      }

      return newFeedback;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create feedback';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [addActivity]);

  const updateFeedback = useCallback(async (id: string, input: UpdateFeedbackInput): Promise<Feedback> => {
    setIsLoading(true);
    setError(undefined);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      let updatedFeedback: Feedback | undefined;

      setFeedbacks(prev => prev.map(f => {
        if (f.id === id) {
          updatedFeedback = {
            ...f,
            ...input,
            feedbackTypes: input.feedbackTypes || f.feedbackTypes,
            category: input.feedbackTypes ? getPrimaryCategory(input.feedbackTypes) : f.category,
            updatedAt: new Date(),
            timestamp: getTimeAgo(f.createdAt),
          };
          return updatedFeedback;
        }
        return f;
      }));

      if (!updatedFeedback) {
        throw new Error('Feedback not found');
      }

      return updatedFeedback;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update feedback';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteFeedback = useCallback(async (id: string): Promise<void> => {
    setIsLoading(true);
    setError(undefined);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setFeedbacks(prev => prev.filter(f => f.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete feedback';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getFeedbackById = useCallback((id: string): Feedback | undefined => {
    return feedbacks.find(f => f.id === id) || drafts.find(f => f.id === id);
  }, [feedbacks, drafts]);

  const likeFeedback = useCallback((id: string) => {
    setFeedbacks(prev => prev.map(f => {
      if (f.id === id) {
        const newIsLiked = !f.isLiked;
        
        // Log activity
        if (newIsLiked) {
          addActivity({
            type: 'like',
            title: 'Liked a post',
            description: `Liked ${f.author.name}'s post about ${f.subcategory}`,
            relatedId: id,
          });
        } else {
          addActivity({
            type: 'unlike',
            title: 'Unliked a post',
            description: `Unliked ${f.author.name}'s post about ${f.subcategory}`,
            relatedId: id,
          });
        }
        
        return {
          ...f,
          isLiked: newIsLiked,
          likes: f.isLiked ? f.likes - 1 : f.likes + 1,
        };
      }
      return f;
    }));
  }, [addActivity]);

  const saveFeedback = useCallback((id: string) => {
    setFeedbacks(prev => prev.map(f => {
      if (f.id === id) {
        const newIsSaved = !f.isSaved;
        
        // Log activity
        if (newIsSaved) {
          addActivity({
            type: 'save',
            title: 'Saved a post',
            description: `Saved ${f.author.name}'s post about ${f.subcategory}`,
            relatedId: id,
          });
        } else {
          addActivity({
            type: 'unsave',
            title: 'Unsaved a post',
            description: `Unsaved ${f.author.name}'s post about ${f.subcategory}`,
            relatedId: id,
          });
        }
        
        return {
          ...f,
          isSaved: newIsSaved,
        };
      }
      return f;
    }));
  }, [addActivity]);

  const repostFeedback = useCallback((id: string) => {
    setFeedbacks(prev => prev.map(f => {
      if (f.id === id) {
        const newIsReposted = !f.isReposted;
        
        // Log activity
        if (newIsReposted) {
          addActivity({
            type: 'repost',
            title: 'Reposted a post',
            description: `Reposted ${f.author.name}'s post about ${f.subcategory}`,
            relatedId: id,
          });
        } else {
          addActivity({
            type: 'unrepost',
            title: 'Unreposted a post',
            description: `Unreposted ${f.author.name}'s post about ${f.subcategory}`,
            relatedId: id,
          });
        }
        
        return {
          ...f,
          isReposted: newIsReposted,
          shares: newIsReposted ? f.shares + 1 : f.shares - 1,
        };
      }
      return f;
    }));
  }, [addActivity]);

  const addComment = useCallback((feedbackId: string, content: string) => {
    const newComment: FeedbackComment = {
      id: generateId(),
      authorId: 'current-user',
      authorName: 'shytarsier',
      authorTag: '#0816',
      content,
      timestamp: 'Just now',
      likes: 0,
      isLiked: false,
    };

    setFeedbacks(prev => prev.map(f => {
      if (f.id === feedbackId) {
        // Log activity
        addActivity({
          type: 'comment',
          title: 'Commented on a post',
          description: `Commented on ${f.author.name}'s post: "${content.substring(0, 50)}${content.length > 50 ? '...' : ''}"`,
          relatedId: feedbackId,
        });
        
        return {
          ...f,
          comments: f.comments + 1,
          commentsList: [newComment, ...f.commentsList],
        };
      }
      return f;
    }));
  }, [addActivity]);

  const likeComment = useCallback((feedbackId: string, commentId: string) => {
    setFeedbacks(prev => prev.map(f => {
      if (f.id === feedbackId) {
        return {
          ...f,
          commentsList: f.commentsList.map(c => {
            if (c.id === commentId) {
              return {
                ...c,
                isLiked: !c.isLiked,
                likes: c.isLiked ? c.likes - 1 : c.likes + 1,
              };
            }
            return c;
          }),
        };
      }
      return f;
    }));
  }, []);

  const replyToComment = useCallback((feedbackId: string, commentId: string, content: string) => {
    const newReply: FeedbackComment = {
      id: generateId(),
      authorId: 'current-user',
      authorName: 'shytarsier',
      authorTag: '#0816',
      content,
      timestamp: 'Just now',
      likes: 0,
      isLiked: false,
    };

    setFeedbacks(prev => prev.map(f => {
      if (f.id === feedbackId) {
        const comment = f.commentsList.find(c => c.id === commentId);
        
        // Log activity
        if (comment) {
          addActivity({
            type: 'comment',
            title: 'Replied to a comment',
            description: `Replied to ${comment.authorName}'s comment: "${content.substring(0, 50)}${content.length > 50 ? '...' : ''}"`,
            relatedId: feedbackId,
          });
        }
        
        return {
          ...f,
          comments: f.comments + 1,
          commentsList: f.commentsList.map(c => {
            if (c.id === commentId) {
              return {
                ...c,
                replies: [...(c.replies || []), newReply],
              };
            }
            return c;
          }),
        };
      }
      return f;
    }));
  }, [addActivity]);

  const saveDraft = useCallback(async (input: CreateFeedbackInput): Promise<Feedback> => {
    return createFeedback({ ...input, isDraft: true });
  }, [createFeedback]);

  const publishDraft = useCallback(async (draftId: string): Promise<Feedback> => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const draft = drafts.find(d => d.id === draftId);
      if (!draft) throw new Error('Draft not found');

      const publishedFeedback: Feedback = {
        ...draft,
        isDraft: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        timestamp: 'Just now',
      };

      setDrafts(prev => prev.filter(d => d.id !== draftId));
      setFeedbacks(prev => [publishedFeedback, ...prev]);

      return publishedFeedback;
    } finally {
      setIsLoading(false);
    }
  }, [drafts]);

  const deleteDraft = useCallback(async (id: string): Promise<void> => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setDrafts(prev => prev.filter(d => d.id !== id));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshFeedbacks = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API refresh - update timestamps
      await new Promise(resolve => setTimeout(resolve, 500));
      setFeedbacks(prev => prev.map(f => ({
        ...f,
        timestamp: getTimeAgo(f.createdAt),
      })));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value: FeedbackContextType = {
    feedbacks,
    drafts,
    isLoading,
    error,
    createFeedback,
    updateFeedback,
    deleteFeedback,
    getFeedbackById,
    likeFeedback,
    saveFeedback,
    repostFeedback,
    addComment,
    likeComment,
    replyToComment,
    saveDraft,
    publishDraft,
    deleteDraft,
    refreshFeedbacks,
    clearError,
  };

  return (
    <FeedbackContext.Provider value={value}>
      {children}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const context = useContext(FeedbackContext);
  if (context === undefined) {
    throw new Error('useFeedback must be used within a FeedbackProvider');
  }
  return context;
}
