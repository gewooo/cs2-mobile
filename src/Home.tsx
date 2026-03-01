import React, { useState } from 'react';
import { Tab, TabGroup, TabList } from '@headlessui/react';
import { Button } from './components/shadcn/button';
import { Input } from './components/shadcn/input';
import { Card, CardContent } from './components/shadcn/card';
import { Avatar, AvatarFallback } from './components/shadcn/avatar';
import { Separator } from './components/shadcn/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './components/shadcn/dropdown-menu';
import Logo from './components/Logo';
import {
  Search,
  PlusCircle,
  Compass,
  Users,
  Bookmark,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Ban,
  Lightbulb,
  ThumbsUp,
  ChevronDown,
  Heart,
  MessageCircle,
  Share2,
  MapPin,
  Image as ImageIcon,
  ExternalLink,
  Home as HomeIcon,
  Bell,
  MoreHorizontal,
  Moon,
  HelpCircle,
  UserPlus,
  LogOut,
  Grid2X2,
  Repeat2,
  Pencil,
  Megaphone,
  Smile,
  Camera,
  Sticker,
  ArrowLeft,
} from 'lucide-react';

// Mock data
interface FeedPost {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
    isVerified?: boolean;
  };
  isFollowing?: boolean;
  timestamp: string;
  category: 'Complaint' | 'Suggestion' | 'Compliment';
  subcategory: string;
  location: string;
  isVerifiedPost: boolean;
  content: string;
  image?: {
    url: string;
    width: number;
    height: number;
    dominantColor?: string;
  };
  status: 'in-progress' | 'on-hold' | 'resolved' | null;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isSaved: boolean;
}

const mockPosts: FeedPost[] = [
  {
    id: '1',
    author: {
      name: 'shytarsier',
      username: '#0816',
      avatar: '',
      isVerified: true,
    },
    isFollowing: false,
    timestamp: '16h ago',
    category: 'Complaint',
    subcategory: 'Health',
    location: 'San Vicente',
    isVerifiedPost: true,
    content: 'Nakakapundi na talaga yung health services dito sa amin. Jusko po, kanina pumunta ako sa health center kasi may ubo at lagnat. Ang haba ng pila, halos 3 oras ako naghintay bago ako tinawag. Tapos pag dating ko sa doktor, 5 minutes lang ang consultation. Hindi man lang in-explain ng maayos kung ano yung gamot na binigay sa akin. Sana po ma-improve na yung sistema dito.',
    image: {
      url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
      width: 16,
      height: 9,
    },
    status: 'resolved',
    likes: 168,
    comments: 16,
    shares: 32,
    isLiked: true,
    isSaved: false,
  },
  {
    id: '2',
    author: {
      name: 'bravetamaraw',
      username: '#0408',
      avatar: '',
      isVerified: false,
    },
    isFollowing: true,
    timestamp: '2h ago',
    category: 'Suggestion',
    subcategory: 'Infrastructure',
    location: 'Anonas',
    isVerifiedPost: false,
    content: 'Dapat po maglagay na ng proper drainage system sa area namin. Tuwing umuulan, baha agad dito sa kanto ng Anonas at 168. Kahit konting ulan lang, tumataas na yung tubig hanggang tuhod. Nahihirapan na yung mga vendor at commuters. Ilang taon na naming pinapaalam to sa barangay pero wala parin aksiyon.',
    image: {
      url: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800',
      width: 5889,
      height: 3926,
    },
    status: null,
    likes: 89,
    comments: 24,
    shares: 12,
    isLiked: false,
    isSaved: false,
  },
  {
    id: '3',
    author: {
      name: 'pinkpanther',
      username: '#0816',
      avatar: '',
      isVerified: true,
    },
    isFollowing: false,
    timestamp: '5h ago',
    category: 'Compliment',
    subcategory: 'Public Service',
    location: 'City Hall',
    isVerifiedPost: true,
    content: 'Kudos sa mga empleyado ng city hall! Napakabilis ng processing.',
    image: {
      url: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800',
      width: 3888,
      height: 5184,
      dominantColor: '#e8e4e0',
    },
    status: 'in-progress',
    likes: 245,
    comments: 8,
    shares: 45,
    isLiked: false,
    isSaved: true,
  },
  {
    id: '4',
    author: {
      name: 'timidshark',
      username: '#0204',
      avatar: '',
      isVerified: false,
    },
    timestamp: '8h ago',
    category: 'Complaint',
    subcategory: 'Traffic',
    location: 'Main Road',
    isVerifiedPost: false,
    content: 'Grabe na talaga traffic dito sa main road lalo na pag rush hour. Isang oras na byahe dapat 15 minutes lang. Nakakainis lalo na pag Monday, hindi gumagalaw yung mga sasakyan. Dapat talaga may traffic enforcer dito o kaya synchronize yung mga stop lights. Napakaraming oras nasasayang sa traffic araw-araw.',
    image: {
      url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
      width: 16,
      height: 9,
    },
    status: null,
    likes: 156,
    comments: 42,
    shares: 28,
    isLiked: false,
    isSaved: false,
  },
  {
    id: '5',
    author: {
      name: 'sorrowcrow',
      username: '#0102',
      avatar: '',
      isVerified: true,
    },
    timestamp: '12h ago',
    category: 'Suggestion',
    subcategory: 'Parks',
    location: 'Central Park',
    isVerifiedPost: true,
    content: 'Sana po dagdagan yung benches sa park.',
    image: {
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      width: 16,
      height: 10,
    },
    status: 'on-hold',
    likes: 312,
    comments: 18,
    shares: 56,
    isLiked: true,
    isSaved: false,
  },
  {
    id: '6',
    author: {
      name: 'calmturtle',
      username: '#0505',
      avatar: '',
      isVerified: false,
    },
    timestamp: '1d ago',
    category: 'Compliment',
    subcategory: 'Safety',
    location: 'Barangay Hall',
    isVerifiedPost: false,
    content: 'Salamat sa mga barangay tanods na 24/7 nagbabantay. Pakiramdam ko safe na maglakad kahit gabi dito sa amin. Dati kasi takot ako lumabas ng madaling araw pero ngayon kahit mag-jogging ako ng 5am feel ko protected. Malaking pasasalamat sa kanila at sa barangay captain natin na nag-organize nito.',
    image: {
      url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800',
      width: 4912,
      height: 6144,
      dominantColor: '#d4c8b8',
    },
    status: null,
    likes: 423,
    comments: 31,
    shares: 67,
    isLiked: false,
    isSaved: true,
  },
  {
    id: '7',
    author: {
      name: 'happyowl',
      username: '#0707',
      avatar: '',
      isVerified: true,
    },
    timestamp: '3h ago',
    category: 'Complaint',
    subcategory: 'Cleanliness',
    location: 'Market Area',
    isVerifiedPost: true,
    content: 'Ang dumi na ng market area natin.',
    status: 'in-progress',
    likes: 87,
    comments: 12,
    shares: 9,
    isLiked: false,
    isSaved: false,
  },
  {
    id: '8',
    author: {
      name: 'silentfox',
      username: '#0909',
      avatar: '',
      isVerified: false,
    },
    timestamp: '6h ago',
    category: 'Suggestion',
    subcategory: 'Transportation',
    location: 'Terminal',
    isVerifiedPost: false,
    content: 'Sana madagdagan na ang jeepney routes.',
    image: {
      url: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=800',
      width: 16,
      height: 9,
    },
    status: null,
    likes: 134,
    comments: 27,
    shares: 15,
    isLiked: true,
    isSaved: false,
  },
];

// Mock discussions data
interface Discussion {
  id: string;
  author: {
    name: string;
    avatar: string;
    color: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
  replies?: Discussion[];
}

const mockDiscussions: Record<string, Discussion[]> = {
  '1': [
    {
      id: 'd1',
      author: { name: 'Shy Eagle', avatar: '🦅', color: 'from-red-400 to-red-600' },
      content: 'Totoo yan! Kahapon lang ako pumunta dyan, 7:30am dumating ako tapos 12pm na ako natapos. Halos kalahating araw ko nasayang sa kakahintay. Sana dagdagan nila yung staff or improve yung sistema nila.',
      timestamp: '11:35 AM',
      likes: 106,
      isLiked: false,
      replies: [
        {
          id: 'd1r1',
          author: { name: 'Gentle Bird', avatar: '🐦', color: 'from-gray-400 to-gray-600' },
          content: 'Grabe naman kayo magreklamo! 3 hours lang yan, akala mo naman buong buhay mo nasayang. Eh kung nag-prepare ka ng maayos at nag-research, di sana mabilis lang yan. Mga tamad mag-google tapos pag natagalan, reklamo agad. Typical Pinoy mentality!',
          timestamp: '12:22 PM',
          likes: 106,
          isLiked: false,
        },
        {
          id: 'd1r2',
          author: { name: 'Shy Eagle', avatar: '🦅', color: 'from-red-400 to-red-600' },
          content: 'Excuse me?! 3 hours lang?! Ikaw ba naman mag-leave sa work, gastos pa pamasahe, tapos sasabihin mong \'3 hours lang\'?! At nag-research nga ako, complete lahat ng documents ko! Yung problema, yung sistema nila ang bulok, hindi ako! Wag kang assuming na tamad ako, baka ikaw yung walang alam sa hirap ng ordinaryong tao!',
          timestamp: '12:29 PM',
          likes: 106,
          isLiked: false,
        },
      ],
    },
  ],
};

const trendingTopics = [
  { id: 1, icon: '🔥', text: 'bastos na employee sa city hall' },
  { id: 2, icon: '2', text: 'sirang daan anonas' },
  { id: 3, icon: '3', text: 'basura san vicente' },
  { id: 4, icon: '4', text: 'traffic sa 168' },
  { id: 5, icon: '5', text: 'brownout sa barangay' },
];

// Category colors
const categoryColors: Record<string, { bg: string; text: string }> = {
  Complaint: { bg: 'bg-amber-100', text: 'text-amber-700' },
  Suggestion: { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  Compliment: { bg: 'bg-blue-100', text: 'text-blue-700' },
};

const categoryIcons: Record<string, React.ReactNode> = {
  Complaint: <AlertTriangle className="w-3 h-3" />,
  Suggestion: <Lightbulb className="w-3 h-3" />,
  Compliment: <ThumbsUp className="w-3 h-3" />,
};

export default function Home() {
  const [posts, setPosts] = useState(mockPosts);
  const [activePage, setActivePage] = useState('Home');
  const [myFeedbacksOpen, setMyFeedbacksOpen] = useState(false);
  const [expandedPosts, setExpandedPosts] = useState<Set<string>>(new Set());
  const [viewingPost, setViewingPost] = useState<string | null>(null);

  const openPostView = (postId: string) => {
    setViewingPost(postId);
  };

  const closePostView = () => {
    setViewingPost(null);
  };

  const viewingPostData = viewingPost ? posts.find(p => p.id === viewingPost) : null;

  const toggleExpanded = (postId: string) => {
    setExpandedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const toggleLike = (postId: string) => {
    setPosts(posts.map(p => 
      p.id === postId 
        ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
        : p
    ));
  };

  const toggleFollow = (postId: string) => {
    setPosts(posts.map(p => 
      p.id === postId 
        ? { ...p, isFollowing: !p.isFollowing }
        : p
    ));
  };

  const toggleSave = (postId: string) => {
    setPosts(posts.map(p => 
      p.id === postId 
        ? { ...p, isSaved: !p.isSaved }
        : p
    ));
  };

  const feedTabs = ['Following', 'For you', 'Nearby'];

  return (
    <div className="min-h-screen" style={{ background: 'hsl(var(--muted))' }}>
      {/* Header */}
      <header 
        className="sticky top-0 z-50 border-b"
        style={{ 
          background: 'hsl(var(--background))', 
          borderColor: 'hsl(var(--border))',
          height: 'clamp(56px, 8vh, 80px)',
          paddingLeft: 'clamp(12px, 2vw, 24px)',
          paddingRight: 'clamp(12px, 2vw, 24px)',
          margin: 0,
        }}
      >
        <div className="h-full w-full flex items-center justify-between" style={{ padding: 0,  margin: 0 }}>
          {/* Left: Logo + Search */}
          <div className="flex items-center gap-4">
            <Logo variant="icon" color="gradient" size={27} />
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <Input
                placeholder="Search..."
                className="pl-8 rounded-full text-xs placeholder:text-gray-400"
                style={{ width: 'calc(25vw - 55px)', minWidth: '150px', maxWidth: '300px', height: 32 }}
              />
            </div>
          </div>

          {/* Center: Navigation Tabs or Post Title */}
          {viewingPost && viewingPostData ? (
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">
              <button 
                onClick={closePostView}
                className="p-1.5 hover:bg-gray-100 rounded-full cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <span className="text-sm">
                <span className="font-semibold text-foreground">{viewingPostData.author.name}</span>
                <span className="text-gray-500 font-normal"> {viewingPostData.author.username}</span>
                <span className="font-semibold text-foreground">'s feedback</span>
              </span>
            </div>
          ) : (
            <TabGroup defaultIndex={1} className="absolute left-1/2 -translate-x-1/2">
              <TabList className="flex items-center gap-4">
                {feedTabs.map((tab) => (
                  <Tab
                    key={tab}
                    className={({ selected }) =>
                      `px-2 py-2 text-sm transition-colors cursor-pointer outline-none ${
                        selected
                          ? 'text-blue-600 font-bold'
                          : 'text-gray-400 hover:text-gray-600 font-medium'
                      }`
                    }
                  >
                    {tab}
                  </Tab>
                ))}
              </TabList>
            </TabGroup>
          )}
        </div>
      </header>

      {/* Main Content - 3 column layout */}
      <div 
        className="flex w-full justify-between"
        style={{ 
          height: 'calc(100vh - clamp(56px, 8vh, 80px))',
          overflow: 'hidden',
          paddingLeft: '0',
          paddingRight: 'clamp(12px, 2vw, 24px)',
        }}
      >
        {/* Left Sidebar */}
        <aside 
          className="overflow-y-auto scrollbar-hide flex flex-col"
          style={{ 
            width: '25%',
            maxWidth: '400px',
            height: '100%',
            paddingTop: '12px',
            paddingBottom: '12px',
            paddingLeft: 'calc(clamp(12px, 2vw, 24px) - 8px)',
          }}
        >
          <div className="flex-1">
            {/* Navigation Items */}
            <nav className="space-y-1">
              <SidebarItem icon={<HomeIcon className="w-5 h-5" />} label="Home" onClick={() => setActivePage('Home')} active={activePage === 'Home'} />
              <SidebarItem icon={<Compass className="w-5 h-5" />} label="Explore" onClick={() => setActivePage('Explore')} active={activePage === 'Explore'} />
              <SidebarItem icon={<Bell className="w-5 h-5" />} label="Notifications" onClick={() => setActivePage('Notifications')} active={activePage === 'Notifications'} />
              <SidebarItem icon={<Users className="w-5 h-5" />} label="Following" onClick={() => setActivePage('Following')} active={activePage === 'Following'} />
              <SidebarItem icon={<Bookmark className="w-5 h-5" />} label="Saved" onClick={() => setActivePage('Saved')} active={activePage === 'Saved'} />
            </nav>

            <Separator className="my-3 bg-gray-200" />

            {/* My Feedbacks Row with New Button */}
            <div className="px-2 flex items-center justify-between">
              <div 
                onClick={() => setMyFeedbacksOpen(!myFeedbacksOpen)}
                className="flex items-center gap-1 py-2 px-2 rounded-md hover:bg-muted/50 cursor-pointer"
              >
                <span className="text-sm font-medium">My Feedbacks</span>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${myFeedbacksOpen ? 'rotate-180' : ''}`} />
              </div>
              <button 
                onClick={() => setActivePage('Create feedback')}
                className={`flex items-center justify-center gap-1.5 px-3 rounded-lg font-medium text-xs transition-colors ${
                  activePage === 'Create feedback' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
                style={{ height: 32 }}
              >
                <Pencil className="w-3.5 h-3.5 fill-current" />
                New
              </button>
            </div>
            
            {/* My Feedbacks - Collapsible Section */}
            <div className="px-2 space-y-1">
              
              {/* Collapsible content */}
              <div className={`overflow-hidden transition-all duration-300 ${myFeedbacksOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pl-2 space-y-0.5">
                  <SidebarItem 
                    icon={<AlertTriangle className="w-4 h-4 text-red-500" />} 
                    label="Complaints" 
                    onClick={() => setActivePage('Complaints')} 
                    active={activePage === 'Complaints'} 
                  />
                  <SidebarItem 
                    icon={<Lightbulb className="w-4 h-4 text-yellow-500" />} 
                    label="Suggestions" 
                    onClick={() => setActivePage('Suggestions')} 
                    active={activePage === 'Suggestions'} 
                  />
                  <SidebarItem 
                    icon={<ThumbsUp className="w-4 h-4 text-blue-500" />} 
                    label="Compliments" 
                    onClick={() => setActivePage('Compliments')} 
                    active={activePage === 'Compliments'} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* User Profile - at bottom */}
          <div className="pt-4 pb-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white text-sm select-none cursor-default">
                    ST
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm">shytarsier</p>
                  <p className="text-xs text-muted-foreground">#0816</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger className="outline-none">
                  <button className="p-1.5 rounded-full hover:bg-muted/50 cursor-pointer">
                    <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  className="w-48 bg-white border-0 shadow-lg rounded-lg relative overflow-visible transition-all duration-300" 
                  align="end" 
                  side="top"
                  sideOffset={12}
                >
                  {/* Arrow/tail pointing down to the trigger */}
                  <div 
                    className="absolute -bottom-2 right-3 w-0 h-0"
                    style={{
                      borderLeft: '8px solid transparent',
                      borderRight: '8px solid transparent',
                      borderTop: '8px solid white',
                      filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.05))',
                    }}
                  />
                  <DropdownMenuItem className="cursor-pointer">
                    <Moon className="w-4 h-4" />
                    Dark mode
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <MapPin className="w-4 h-4" />
                    Location
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <HelpCircle className="w-4 h-4" />
                    Help center
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <UserPlus className="w-4 h-4" />
                    Switch account
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer text-red-500">
                    <LogOut className="w-4 h-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </aside>

        {/* Main Feed */}
        <main 
          className="min-w-0 overflow-y-auto scrollbar-hide"
          style={{ 
            width: '45%',
            maxWidth: '640px',
            height: '100%',
            paddingTop: '12px',
            paddingBottom: '12px',
          }}
        >
          {viewingPost && viewingPostData ? (
            /* Post View with Discussions */
            <div className="space-y-3">
              {/* Single Post */}
              <Card className="border-0 shadow-sm" style={{ background: 'hsl(var(--background))' }}>
                <CardContent className="p-0">
                  {/* Post Header */}
                  <div className="p-4 pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white text-sm select-none cursor-default">
                            {viewingPostData.author.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm">{viewingPostData.author.name}</span>
                            <span className="text-muted-foreground text-sm">{viewingPostData.author.username}</span>
                            <span className="text-muted-foreground text-sm">·</span>
                            <button 
                              onClick={() => toggleFollow(viewingPostData.id)}
                              className={`text-sm font-medium cursor-pointer ${viewingPostData.isFollowing ? 'text-foreground' : 'text-blue-500'}`}
                            >
                              {viewingPostData.isFollowing ? 'Unfollow' : 'Follow'}
                            </button>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                            <span className="text-xs text-muted-foreground">{viewingPostData.timestamp}</span>
                            <span className="text-muted-foreground">·</span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border border-gray-400 text-gray-700">
                              {categoryIcons[viewingPostData.category]}
                              {viewingPostData.category}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border border-gray-400 text-gray-700">
                              <Grid2X2 className="w-3 h-3" />
                              {viewingPostData.subcategory}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border border-gray-400 text-gray-700">
                              <MapPin className="w-3 h-3" />
                              {viewingPostData.location}
                            </span>
                            {viewingPostData.isVerifiedPost && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-blue-500 text-white">
                                <CheckCircle2 className="w-3 h-3" />
                                Verified post
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => toggleSave(viewingPostData.id)}
                        className={`group relative flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-muted/50 cursor-pointer transition-colors ${viewingPostData.isSaved ? 'text-blue-500' : 'text-muted-foreground'}`}
                      >
                        <Bookmark className={`w-5 h-5 ${viewingPostData.isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Post Content - Full, no truncation */}
                    <div className="mt-3">
                      <p className="text-sm leading-relaxed">{viewingPostData.content}</p>
                    </div>
                  </div>

                  {/* Post Image */}
                  {viewingPostData.image && (
                    viewingPostData.image.height >= viewingPostData.image.width ? (
                      <div 
                        className="relative w-full aspect-square overflow-hidden"
                        style={{ backgroundColor: viewingPostData.image.dominantColor || '#e5e7eb' }}
                      >
                        <img 
                          src={viewingPostData.image.url}
                          alt="Post image"
                          className="absolute inset-y-0 left-1/2 -translate-x-1/2 h-full w-auto"
                        />
                      </div>
                    ) : (
                      <div className="relative w-full">
                        <img 
                          src={viewingPostData.image.url}
                          alt="Post image"
                          className="w-full h-auto"
                        />
                      </div>
                    )
                  )}

                  {/* Verification & Resolution Status */}
                  <div className="space-y-2">
                    {!viewingPostData.isVerifiedPost && (
                      <div className="flex items-center justify-between bg-green-50 px-4 py-3">
                        <span className="text-sm text-muted-foreground">Help us verify this information</span>
                        <Button variant="ghost" size="sm" className="text-green-600 font-medium cursor-pointer hover:text-green-700 hover:bg-green-100">
                          Confirm
                        </Button>
                      </div>
                    )}
                    {viewingPostData.isVerifiedPost && viewingPostData.status && (
                      <div className="flex items-center justify-between bg-blue-50 px-4 py-3">
                        <span className="text-sm text-foreground">
                          This feedback is {viewingPostData.status === 'in-progress' ? 'in progress' : viewingPostData.status === 'on-hold' ? 'on hold' : 'resolved'}.
                        </span>
                        <Button variant="ghost" size="sm" className="text-blue-600 font-medium cursor-pointer hover:text-blue-700 hover:bg-blue-100">
                          View details
                        </Button>
                      </div>
                    )}
                  </div>

                  <Separator />

                  {/* Post Actions */}
                  <div className="px-4 py-3 flex items-center justify-around">
                    <button 
                      onClick={() => toggleLike(viewingPostData.id)}
                      className={`group relative flex items-center gap-2 text-sm cursor-pointer transition-colors ${viewingPostData.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
                    >
                      <Heart className={`w-5 h-5 ${viewingPostData.isLiked ? 'fill-current' : ''}`} />
                      <span>{viewingPostData.likes}</span>
                    </button>
                    <div className="flex items-center gap-2 text-sm text-blue-500">
                      <MessageCircle className="w-4 h-4" />
                      <span>{viewingPostData.comments}</span>
                    </div>
                    <button className="group relative flex items-center gap-2 text-sm text-gray-500 hover:text-green-500 cursor-pointer transition-colors">
                      <Repeat2 className="w-5 h-5" />
                      <span>{viewingPostData.shares}</span>
                    </button>
                    <button className="group relative flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 cursor-pointer transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>

                  <Separator />

                  {/* Discussions Section */}
                  <div className="p-4">
                    <h3 className="font-semibold text-sm mb-4">{viewingPostData.comments} Discussions</h3>
                    
                    {/* Comment Input */}
                    <div className="flex items-center gap-2 mb-4">
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white text-sm">
                          ST
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 flex items-center bg-gray-100 rounded-full px-4 py-2">
                        <input 
                          type="text"
                          placeholder="Write a comment..."
                          className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-500"
                        />
                        <div className="flex items-center gap-1 ml-2">
                          <button className="p-1.5 hover:bg-gray-200 rounded-full cursor-pointer">
                            <Smile className="w-5 h-5 text-gray-500" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-200 rounded-full cursor-pointer">
                            <Camera className="w-5 h-5 text-gray-500" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-200 rounded-full cursor-pointer">
                            <Sticker className="w-5 h-5 text-gray-500" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Comments List */}
                    <div className="space-y-3">
                      {(mockDiscussions[viewingPost] || []).map((discussion) => (
                        <div key={discussion.id} className="space-y-1">
                          {/* Main Comment */}
                          <div className="flex gap-2">
                            <Avatar className="w-8 h-8 flex-shrink-0 mt-0.5">
                              <AvatarFallback className={`bg-gradient-to-br ${discussion.author.color} text-white text-sm`}>
                                {discussion.author.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="inline-block bg-gray-100 rounded-2xl px-3 py-2 max-w-full">
                                <p className="font-semibold text-[13px] text-gray-900">{discussion.author.name}</p>
                                <p className="text-[15px] text-gray-900">{discussion.content}</p>
                              </div>
                              <div className="flex items-center gap-3 mt-1 ml-1">
                                <span className="text-xs text-gray-500">{discussion.timestamp}</span>
                                <button className="text-xs font-semibold text-gray-500 hover:underline cursor-pointer">Like</button>
                                <button className="text-xs font-semibold text-gray-500 hover:underline cursor-pointer">Reply</button>
                                {discussion.likes > 0 && (
                                  <div className="flex items-center gap-1 ml-auto">
                                    <span className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                                      <ThumbsUp className="w-2.5 h-2.5 text-white fill-white" />
                                    </span>
                                    <span className="text-xs text-gray-500">{discussion.likes}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Replies */}
                          {discussion.replies && discussion.replies.length > 0 && (
                            <div className="ml-10 space-y-1 relative">
                              <div className="absolute left-[-16px] top-0 bottom-4 w-0.5 bg-gray-200" />
                              {discussion.replies.map((reply) => (
                                <div key={reply.id} className="flex gap-2 relative">
                                  <div className="absolute left-[-16px] top-4 w-3 h-0.5 bg-gray-200" />
                                  <Avatar className="w-7 h-7 flex-shrink-0 mt-0.5">
                                    <AvatarFallback className={`bg-gradient-to-br ${reply.author.color} text-white text-xs`}>
                                      {reply.author.avatar}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1 min-w-0">
                                    <div className="inline-block bg-gray-100 rounded-2xl px-3 py-2 max-w-full">
                                      <p className="font-semibold text-[13px] text-gray-900">{reply.author.name}</p>
                                      <p className="text-[15px] text-gray-900">{reply.content}</p>
                                    </div>
                                    <div className="flex items-center gap-3 mt-1 ml-1">
                                      <span className="text-xs text-gray-500">{reply.timestamp}</span>
                                      <button className="text-xs font-semibold text-gray-500 hover:underline cursor-pointer">Like</button>
                                      <button className="text-xs font-semibold text-gray-500 hover:underline cursor-pointer">Reply</button>
                                      {reply.likes > 0 && (
                                        <div className="flex items-center gap-1 ml-auto">
                                          <span className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                                            <ThumbsUp className="w-2.5 h-2.5 text-white fill-white" />
                                          </span>
                                          <span className="text-xs text-gray-500">{reply.likes}</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}

                      {/* Empty state */}
                      {(!mockDiscussions[viewingPost] || mockDiscussions[viewingPost].length === 0) && (
                        <div className="text-center py-8 text-gray-500">
                          <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                          <p className="font-medium">No comments yet</p>
                          <p className="text-sm mt-1">Be the first to comment.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            /* Feed View */
            <div className="space-y-3">
              {/* Share Input */}
              <Card className="border-0 shadow-sm" style={{ background: 'hsl(var(--background))' }}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white text-sm select-none cursor-default">
                        ST
                      </AvatarFallback>
                    </Avatar>
                    <div 
                      className="flex-1 h-9 px-4 rounded-full flex items-center text-sm text-gray-400 cursor-pointer hover:bg-muted/80 border border-input"
                      style={{ background: 'hsl(var(--background))' }}
                    >
                      Share your experience with us
                    </div>
                    <div className="flex items-center gap-0.5">
                      <Button variant="ghost" size="icon" className="w-8 h-8 cursor-pointer hover:bg-blue-50">
                        <ImageIcon className="w-5 h-5 text-blue-500" strokeWidth={2.25} />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-8 h-8 cursor-pointer hover:bg-red-50">
                        <MapPin className="w-5 h-5 text-red-500" strokeWidth={2.25} />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-8 h-8 cursor-pointer hover:bg-amber-50">
                        <Megaphone className="w-5 h-5 text-amber-500" strokeWidth={2.25} />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-8 h-8 cursor-pointer hover:bg-green-50">
                        <Grid2X2 className="w-5 h-5 text-green-500" strokeWidth={2.25} />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Feed Posts */}
              {posts.map(post => (
                <Card key={post.id} className="border-0 shadow-sm" style={{ background: 'hsl(var(--background))' }}>
                  <CardContent className="p-0">
                    {/* Post Header */}
                    <div className="p-4 pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white text-sm select-none cursor-default">
                            {post.author.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm">{post.author.name}</span>
                            <span className="text-muted-foreground text-sm">{post.author.username}</span>
                            <span className="text-muted-foreground text-sm">·</span>
                            <button 
                              onClick={() => toggleFollow(post.id)}
                              className={`text-sm font-medium cursor-pointer ${post.isFollowing ? 'text-foreground' : 'text-blue-500'}`}
                            >
                              {post.isFollowing ? 'Unfollow' : 'Follow'}
                            </button>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                            <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                            <span className="text-muted-foreground">·</span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border border-gray-400 text-gray-700">
                              {categoryIcons[post.category]}
                              {post.category}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border border-gray-400 text-gray-700">
                              <Grid2X2 className="w-3 h-3" />
                              {post.subcategory}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border border-gray-400 text-gray-700">
                              <MapPin className="w-3 h-3" />
                              {post.location}
                            </span>
                            {post.isVerifiedPost && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-blue-500 text-white">
                                <CheckCircle2 className="w-3 h-3" />
                                Verified post
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => toggleSave(post.id)}
                        className={`group relative flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-muted/50 cursor-pointer transition-colors ${post.isSaved ? 'text-blue-500' : 'text-muted-foreground'}`}
                      >
                        <Bookmark className={`w-5 h-5 ${post.isSaved ? 'fill-current' : ''}`} />
                        <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">{post.isSaved ? 'Unsave' : 'Save'}</span>
                      </button>
                    </div>

                    {/* Post Content */}
                    <div className="mt-3">
                      <p className={`text-sm leading-relaxed ${!expandedPosts.has(post.id) ? 'line-clamp-2' : ''}`}>
                        {post.content}
                      </p>
                      {post.content.length > 120 && (
                        <button 
                          onClick={() => toggleExpanded(post.id)}
                          className="text-sm text-blue-500 font-medium cursor-pointer hover:underline mt-1"
                        >
                          {expandedPosts.has(post.id) ? 'Show less' : 'Show more'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Post Image */}
                  {post.image && (
                    post.image.height >= post.image.width ? (
                      <div 
                        className="relative w-full aspect-square overflow-hidden"
                        style={{ backgroundColor: post.image.dominantColor || '#e5e7eb' }}
                      >
                        <img 
                          src={post.image.url}
                          alt="Post image"
                          className="absolute inset-y-0 left-1/2 -translate-x-1/2 h-full w-auto"
                        />
                      </div>
                    ) : (
                      <div className="relative w-full">
                        <img 
                          src={post.image.url}
                          alt="Post image"
                          className="w-full h-auto"
                        />
                      </div>
                    )
                  )}

                  {/* Verification & Resolution Status */}
                  <div className="space-y-2">
                    {!post.isVerifiedPost && (
                      <div className="flex items-center justify-between bg-green-50 px-4 py-3">
                        <span className="text-sm text-muted-foreground">Help us verify this information</span>
                        <Button variant="ghost" size="sm" className="text-green-600 font-medium cursor-pointer hover:text-green-700 hover:bg-green-100">
                          Confirm
                        </Button>
                      </div>
                    )}
                    {post.isVerifiedPost && post.status && (
                      <div className="flex items-center justify-between bg-blue-50 px-4 py-3">
                        <span className="text-sm text-foreground">
                          This feedback is {post.status === 'in-progress' ? 'in progress' : post.status === 'on-hold' ? 'on hold' : 'resolved'}.
                        </span>
                        <Button variant="ghost" size="sm" className="text-blue-600 font-medium cursor-pointer hover:text-blue-700 hover:bg-blue-100">
                          View details
                        </Button>
                      </div>
                    )}
                  </div>

                  <Separator />

                  {/* Post Actions */}
                  <div className="px-4 py-3 flex items-center justify-around">
                    <button 
                      onClick={() => toggleLike(post.id)}
                      className={`group relative flex items-center gap-2 text-sm cursor-pointer transition-colors ${post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
                    >
                      <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                      <span>{post.likes}</span>
                      <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">{post.isLiked ? 'Unlike' : 'Like'}</span>
                    </button>
                    <button 
                      onClick={() => openPostView(post.id)}
                      className="group relative flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 cursor-pointer transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.comments}</span>
                      <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">Discussions</span>
                    </button>
                    <button className="group relative flex items-center gap-2 text-sm text-gray-500 hover:text-green-500 cursor-pointer transition-colors">
                      <Repeat2 className="w-5 h-5" />
                      <span>{post.shares}</span>
                      <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">Repost</span>
                    </button>
                    <button className="group relative flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 cursor-pointer transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                      <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">More</span>
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
            </div>
          )}
        </main>

        {/* Right Sidebar */}
        <aside 
          className="overflow-y-auto scrollbar-hide"
          style={{ 
            width: '25%',
            maxWidth: '400px',
            height: '100%',
            paddingTop: '12px',
            paddingBottom: '12px',
          }}
        >
          <div className="space-y-3">
            {/* What's happening */}
            <Card className="border-0 shadow-sm" style={{ background: 'hsl(var(--background))' }}>
              <CardContent className="p-4">
                <div className="mb-3">
                  <h3 className="font-semibold">What's happening</h3>
                </div>
                <div className="space-y-3">
                  {trendingTopics.slice(0, 5).map((topic, index) => (
                    <div key={topic.id} className="flex items-center gap-3 cursor-pointer hover:bg-muted/50 -mx-2 px-2 py-1.5 rounded-md">
                      <span className={`w-6 h-6 flex items-center justify-center text-sm ${index === 0 ? '' : 'text-muted-foreground font-medium'}`}>
                        {topic.icon}
                      </span>
                      <span className="text-sm">{topic.text}</span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage('Explore')}
                  className="text-sm font-medium mt-3 hover:opacity-80 cursor-pointer"
                  style={{ color: 'hsl(var(--primary))' }}
                >
                  Show more
                </button>
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
}

// Sidebar Item Component
function SidebarItem({ icon, label, active = false, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-3 py-2 px-2 rounded-md cursor-pointer transition-colors ${
        active ? 'bg-primary/10 text-primary' : 'hover:bg-muted/50'
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
