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
  Sparkles,
  Camera,
  Flag,
  ExternalLink,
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
  };
  isResolved: boolean;
  needsVerification: boolean;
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
    timestamp: '16h ago',
    category: 'Complaint',
    subcategory: 'Health',
    location: 'San Vicente',
    isVerifiedPost: true,
    content: 'Nakakapundi na talaga yung health services dito sa amin. Jusko po, kanina pumunta ako sa health center kasi may ubo at lagna...',
    image: {
      url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
      width: 16,
      height: 9,
    },
    isResolved: true,
    needsVerification: true,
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
    timestamp: '2h ago',
    category: 'Suggestion',
    subcategory: 'Infrastructure',
    location: 'Anonas',
    isVerifiedPost: false,
    content: 'Dapat po maglagay na ng proper drainage system sa area namin. Tuwing umuulan, baha agad dito sa kanto ng Anonas at 168.',
    isResolved: false,
    needsVerification: true,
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
    timestamp: '5h ago',
    category: 'Compliment',
    subcategory: 'Public Service',
    location: 'City Hall',
    isVerifiedPost: true,
    content: 'Kudos sa mga empleyado ng city hall! Napakabilis ng processing ng documents ko. Less than 30 minutes tapos na lahat ng kailangan ko.',
    image: {
      url: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800',
      width: 1,
      height: 1,
    },
    isResolved: false,
    needsVerification: false,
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
    content: 'Grabe na talaga traffic dito sa main road lalo na pag rush hour. Isang oras na byahe dapat 15 minutes lang.',
    image: {
      url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
      width: 4,
      height: 3,
    },
    isResolved: false,
    needsVerification: true,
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
    content: 'Sana po dagdagan yung benches sa park. Ang daming senior citizens na walang mapupuwestan pag namamasyal.',
    image: {
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      width: 3,
      height: 4,
    },
    isResolved: false,
    needsVerification: false,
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
    content: 'Salamat sa mga barangay tanods na 24/7 nagbabantay. Pakiramdam ko safe na maglakad kahit gabi dito sa amin.',
    image: {
      url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800',
      width: 9,
      height: 16,
    },
    isResolved: false,
    needsVerification: false,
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
    content: 'Ang dumi na ng market area natin. Sana po may regular cleanup drive.',
    image: {
      url: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800',
      width: 2,
      height: 3,
    },
    isResolved: false,
    needsVerification: true,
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
    content: 'Sana madagdagan na ang jeepney routes papunta sa bagong subdivision.',
    image: {
      url: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=800',
      width: 3,
      height: 2,
    },
    isResolved: false,
    needsVerification: false,
    likes: 134,
    comments: 27,
    shares: 15,
    isLiked: true,
    isSaved: false,
  },
];

const trendingTopics = [
  { id: 1, icon: '🔥', text: 'bastos na employee sa city hall' },
  { id: 2, icon: '2', text: 'sirang daan anonas' },
  { id: 3, icon: '3', text: 'basura san vicente' },
  { id: 4, icon: '4', text: 'traffic sa 168' },
];

const recentFollowing = [
  { id: 1, name: 'pinkpanther', tag: '#0816', posts: 2, avatar: '' },
  { id: 2, name: 'bravetamaraw', tag: '#0408', posts: 1, avatar: '' },
  { id: 3, name: 'timidshark', tag: '#0204', posts: 4, avatar: '' },
  { id: 4, name: 'sorrowcrow', tag: '#0102', posts: 1, avatar: '' },
  { id: 5, name: 'sorrowcrow', tag: '#1020', posts: 3, avatar: '' },
];

// Category colors
const categoryColors: Record<string, { bg: string; text: string }> = {
  Complaint: { bg: 'bg-amber-100', text: 'text-amber-700' },
  Suggestion: { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  Compliment: { bg: 'bg-blue-100', text: 'text-blue-700' },
};

const categoryIcons: Record<string, React.ReactNode> = {
  Complaint: <AlertTriangle className="w-3.5 h-3.5" />,
  Suggestion: <Lightbulb className="w-3.5 h-3.5" />,
  Compliment: <ThumbsUp className="w-3.5 h-3.5" />,
};

export default function Home() {
  const [posts, setPosts] = useState(mockPosts);

  const toggleLike = (postId: string) => {
    setPosts(posts.map(p => 
      p.id === postId 
        ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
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
                className="w-48 pl-8 rounded-full text-xs placeholder:text-gray-400"
                style={{ height: 32 }}
              />
            </div>
          </div>

          {/* Center: Navigation Tabs - centered in header */}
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

          {/* Right: Navigation Links */}
          <div className="flex items-center gap-4">
            <button className="cursor-pointer text-blue-600 font-bold text-sm">
              Home
            </button>
            <button className="cursor-pointer text-gray-400 hover:text-gray-600 font-medium text-sm">
              Insights
            </button>
            <button className="cursor-pointer text-gray-400 hover:text-gray-600 font-medium text-sm">
              Notifications
            </button>
            <Avatar className="cursor-pointer" style={{ width: 32, height: 32 }}>
              <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white text-xs">
                ST
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content - 3 column layout */}
      <div 
        className="flex w-full justify-between"
        style={{ 
          height: 'calc(100vh - clamp(56px, 8vh, 80px))',
          overflow: 'hidden',
          paddingLeft: 'clamp(12px, 2vw, 24px)',
          paddingRight: 'clamp(12px, 2vw, 24px)',
        }}
      >
        {/* Left Sidebar */}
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
          <div>
            {/* User Profile */}
            <div className="flex items-center gap-3 mb-4">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white text-sm">
                  ST
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-sm">shytarsier <span className="text-muted-foreground font-normal">#0816</span></p>
              </div>
            </div>

            {/* Navigation Items */}
            <nav className="space-y-1">
              <SidebarItem icon={<PlusCircle className="w-5 h-5 text-blue-500" />} label="Create feedback" />
              <SidebarItem icon={<Compass className="w-5 h-5" />} label="Explore" />
              <SidebarItem icon={<Users className="w-5 h-5" />} label="Following" />
              <SidebarItem icon={<Bookmark className="w-5 h-5" />} label="Saved" />
            </nav>

            <Separator className="my-4" />

            {/* My Feedbacks Section */}
            <DropdownMenu>
              <DropdownMenuTrigger className="w-full outline-none">
                <div className="flex items-center justify-between py-2 px-2 rounded-md hover:bg-muted/50 cursor-pointer">
                  <span className="text-sm font-medium text-muted-foreground">My Feedbacks</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-52 bg-background border shadow-lg" align="start" sideOffset={8}>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="cursor-pointer">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span>Complaints</span>
                    <span className="ml-auto mr-2 w-2 h-2 rounded-full bg-green-500"></span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="bg-background border shadow-lg">
                    <DropdownMenuItem className="cursor-pointer">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                      Resolved
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Ban className="w-4 h-4 text-red-400" />
                      In Progress
                      <span className="ml-auto w-2 h-2 rounded-full bg-red-500"></span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Clock className="w-4 h-4 text-gray-400" />
                      On hold
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuItem className="cursor-pointer">
                  <Lightbulb className="w-4 h-4 text-yellow-500" />
                  Suggestions
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <ThumbsUp className="w-4 h-4 text-blue-500" />
                  Compliments
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
          <div className="space-y-3">
            {/* Share Input */}
            <Card className="border-0 shadow-sm" style={{ background: 'hsl(var(--background))' }}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white text-sm">
                      ST
                    </AvatarFallback>
                  </Avatar>
                  <div 
                    className="flex-1 h-9 px-4 rounded-full flex items-center text-sm text-gray-400 cursor-pointer hover:bg-muted/80 border border-input"
                    style={{ background: 'hsl(var(--background))' }}
                  >
                    Share your experience with us
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="w-9 h-9 cursor-pointer">
                      <ImageIcon className="w-5 h-5 text-blue-500" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-9 h-9 cursor-pointer">
                      <MapPin className="w-5 h-5 text-red-500" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-9 h-9 cursor-pointer">
                      <Sparkles className="w-5 h-5 text-amber-500" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-9 h-9 cursor-pointer">
                      <Camera className="w-5 h-5 text-green-500" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Feed Posts */}
            {posts.map(post => (
              <Card key={post.id} className="border-0 shadow-sm overflow-hidden" style={{ background: 'hsl(var(--background))' }}>
                <CardContent className="p-0">
                  {/* Post Header */}
                  <div className="p-4 pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white text-sm">
                          {post.author.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm">{post.author.name}</span>
                          <span className="text-muted-foreground text-sm">{post.author.username}</span>
                          <span className="text-muted-foreground text-sm">·</span>
                          <button className="text-primary text-sm font-medium hover:underline cursor-pointer">Follow</button>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                          <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                          <span className="text-muted-foreground">·</span>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[post.category].bg} ${categoryColors[post.category].text}`}>
                            {categoryIcons[post.category]}
                            {post.category}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                            🏥 {post.subcategory}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                            📍 {post.location}
                          </span>
                          {post.isVerifiedPost && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                              ✓ Verified post
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="w-8 h-8 cursor-pointer">
                      <Flag className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  </div>

                  {/* Post Content */}
                  <p className="mt-3 text-sm leading-relaxed">{post.content}</p>
                </div>

                {/* Post Image */}
                {post.image && ((
                  <div className="relative w-full aspect-square overflow-hidden">
                    {/* Blurred background - fills empty space */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ 
                        backgroundImage: `url(${post.image.url})`,
                        filter: 'blur(8px)',
                        transform: 'scale(1.1)',
                      }}
                    />
                    {/* Actual image - centered and sized based on aspect ratio */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img 
                        src={post.image.url}
                        alt="Post image"
                        className={
                          post.image.height > post.image.width
                            ? 'h-full w-auto object-contain'
                            : 'w-full h-auto object-contain'
                        }
                      />
                    </div>
                  </div>
                ))}

                {/* Verification & Resolution Status */}
                <div className="px-4 py-3 space-y-2">
                  {post.needsVerification && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Help us verify this information</span>
                      <Button variant="ghost" size="sm" className="text-primary font-medium cursor-pointer">
                        Confirm
                      </Button>
                    </div>
                  )}
                  {post.isResolved && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">This feedback is resolved.</span>
                      <Button variant="ghost" size="sm" className="text-primary font-medium cursor-pointer">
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
                    className={`flex items-center gap-2 text-sm cursor-pointer ${post.isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'}`}
                  >
                    <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary cursor-pointer">
                    <MessageCircle className="w-5 h-5" />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary cursor-pointer">
                    <Share2 className="w-5 h-5" />
                    <span>{post.shares}</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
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
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">What's happening</h3>
                  <Button variant="ghost" size="icon" className="w-6 h-6 cursor-pointer">
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </div>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <div key={topic.id} className="flex items-center gap-3 cursor-pointer hover:bg-muted/50 -mx-2 px-2 py-1.5 rounded-md">
                      <span className={`w-6 h-6 flex items-center justify-center text-sm ${index === 0 ? '' : 'text-muted-foreground font-medium'}`}>
                        {topic.icon}
                      </span>
                      <span className="text-sm">{topic.text}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-3 cursor-pointer hover:bg-muted/50 -mx-2 px-2 py-1.5 rounded-md">
                    <span className="w-6 h-6 flex items-center justify-center">
                      <span className="w-4 h-4 rounded-full border-2 border-muted-foreground border-t-transparent animate-spin"></span>
                    </span>
                    <span className="text-sm text-muted-foreground">Almost done, looking for buzz...</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent from Following - removed refresh button */}
            <Card className="border-0 shadow-sm" style={{ background: 'hsl(var(--background))' }}>
              <CardContent className="p-4">
                <div className="mb-3">
                  <h3 className="font-semibold">Recent from Following</h3>
                </div>
                <div className="space-y-3">
                  {recentFollowing.map(user => (
                    <div key={user.id} className="flex items-center justify-between cursor-pointer hover:bg-muted/50 -mx-2 px-2 py-1.5 rounded-md">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gradient-to-br from-orange-300 to-pink-400 text-white text-xs">
                            {user.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <span className="text-sm font-medium">{user.name}</span>
                          <span className="text-xs text-muted-foreground ml-1">{user.tag}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-xs text-muted-foreground">{user.posts} new post{user.posts > 1 ? 's' : ''}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
}

// Sidebar Item Component
function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div 
      className={`flex items-center gap-3 py-2 px-2 rounded-md cursor-pointer transition-colors ${
        active ? 'bg-primary/10 text-primary' : 'hover:bg-muted/50'
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
