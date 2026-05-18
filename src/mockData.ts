import { ContentItem, WorldType, UserProfile, UserPost, HomeService, Booking } from './types';

export const WORLDS: { id: WorldType; label: string; color: string }[] = [
  { id: 'fashion', label: 'Fashion', color: 'bg-pink-500' },
  { id: 'music', label: 'Music', color: 'bg-purple-500' },
  { id: 'barbers', label: 'Barbers', color: 'bg-blue-500' },
  { id: 'bnbs', label: 'Stays', color: 'bg-emerald-500' },
  { id: 'ride-hailing', label: 'Rides', color: 'bg-yellow-500' },
  { id: 'kids', label: 'Kids', color: 'bg-orange-500' },
  { id: 'beauty', label: 'Beauty', color: 'bg-rose-400' },
  { id: 'home-services', label: 'Services', color: 'bg-indigo-500' },
  { id: 'certify', label: 'Certify', color: 'bg-indigo-600' },
];

export const MOCK_USER: UserProfile = {
  id: 'u1',
  name: 'Dawn Star',
  username: 'dawn.style',
  avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/user-avatar-main-c7f77c46-1779105547177.webp',
  coverImage: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/profile-cover-image-5f1694a3-1779105549284.webp',
  bio: 'Living at the intersection of style and AI. Designing the future of digital fashion in the Dawn Style Heaven.',
  links: ['https://dawnstyle.heaven', 'https://github.com/dawnstyle'],
  stats: {
    friends: 1240,
    following: 450,
    likes: 25600
  },
  lastChangedName: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  lastChangedUsername: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
  isUnder18: false,
};

export const MOCK_USER_POSTS: UserPost[] = [
  {
    id: 'p1',
    type: 'image',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/post-fashion-1-2df44a13-1779105547328.webp',
    likes: 1200,
    comments: 45,
    timestamp: '2 days ago'
  },
  {
    id: 'p2',
    type: 'image',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/post-interior-1-7ddc6d26-1779105546917.webp',
    likes: 850,
    comments: 22,
    timestamp: '5 days ago'
  },
  {
    id: 'p3',
    type: 'image',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/post-food-1-56bd6521-1779105547061.webp',
    likes: 2400,
    comments: 110,
    timestamp: '1 week ago'
  }
];

export const MOCK_HOME_SERVICES: HomeService[] = [
  {
    id: 's1',
    title: 'AI Personal Stylist',
    provider: 'StyleAI Labs',
    description: 'A deep-learning powered styling session that analyzes your body type and preferences to create the perfect wardrobe.',
    price: 120.00,
    rating: 4.9,
    category: 'styling',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/service-stylist-609398e2-1779105547427.webp'
  },
  {
    id: 's2',
    title: 'Holographic Interior Design',
    provider: 'VibeSpace Interiors',
    description: 'See your room transformed in real-time with our holographic AR projection service.',
    price: 350.00,
    rating: 4.8,
    category: 'interior',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/service-interior-design-a1d3816b-1779105548755.webp'
  },
  {
    id: 's3',
    title: 'Advanced Beauty-Tech Session',
    provider: 'Glow Up Studios',
    description: 'Futuristic skin analysis and personalized beauty treatments using nano-mist technology.',
    price: 85.00,
    rating: 4.7,
    category: 'beauty',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/service-beauty-tech-ecf9d107-1779105551131.webp'
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    serviceId: 's1',
    serviceTitle: 'AI Personal Stylist',
    date: '2024-05-20',
    time: '14:00',
    status: 'confirmed',
    price: 120.00
  }
];

export const MOCK_CONTENT: ContentItem[] = [
  {
    id: '1',
    type: 'video',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/fashion-world-c8d48363-1779100213994.webp',
    creator: {
      id: 'c1',
      name: 'Alex Styles',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      followers: '1.2M',
      verified: true,
      personalityType: 'Trendsetter',
      recognition: 'Vogue Global Choice'
    },
    description: 'New street drop for the summer. AI-priced for best value. ⚡️',
    likes: '45.2K',
    comments: '1.2K',
    price: 89.99,
    productName: 'Neon Cargo Pants',
    world: 'fashion',
    aiInsights: ['AI Price Match', 'Trending in Tokyo', 'Sustainably Sourced']
  },
  {
    id: '2',
    type: 'live',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/barbers-world-4af90737-1779100215839.webp',
    creator: {
      id: 'c2',
      name: 'Fade Master J',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fade',
      followers: '89K',
      verified: true,
      personalityType: 'Artisan',
      recognition: 'Best of NYC 2024'
    },
    description: 'Fresh cuts live! Book your slot for tomorrow. Escrow protected payments.',
    likes: '12K',
    comments: '400',
    price: 45.00,
    productName: 'Signature Fade',
    world: 'barbers',
    status: 'LIVE',
    aiInsights: ['Top Rated in Lagos', 'Instant Booking']
  },
  {
    id: '3',
    type: 'video',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/bnbs-world-b01be0ed-1779100213931.webp',
    creator: {
      id: 'c3',
      name: 'Nature Escapes',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nature',
      followers: '250K',
      verified: true,
      personalityType: 'Explorer',
      recognition: 'Eco-Luxury Award'
    },
    description: 'Escape to the wild. This cabin is a vibe. Discover culture, not just a stay.',
    likes: '89.5K',
    comments: '3.4K',
    price: 150.00,
    productName: 'Eco Cabin Stay',
    world: 'bnbs',
    aiInsights: ['Culture Verified', 'AI Optimized Pricing']
  },
  {
    id: '4',
    type: 'live',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/kids-world-c03247a7-1779100214392.webp',
    creator: {
      id: 'c4',
      name: 'Young Builder',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Joy',
      followers: '5.6M',
      verified: true,
      isUnder18: true,
      personalityType: 'Creative Gen-Alpha',
      recognition: 'Kid Genius Award'
    },
    description: 'Building worlds with blocks! Send a gift to join the fun. 🎈',
    likes: '1.2M',
    comments: '56K',
    world: 'kids',
    status: 'LIVE',
    aiInsights: ['Safe For Kids AI', 'Educational Content', 'Parent Linked']
  },
  {
    id: '5',
    type: 'video',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/ride-hailing-world-5c5d9d1f-1779100214586.webp',
    creator: {
      id: 'c5',
      name: 'Volt Rides',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Volt',
      followers: '12K',
      verified: false
    },
    description: 'Arrive in style. AI dispatching ensures zero wait time. ⚡️',
    likes: '2.1K',
    comments: '120',
    price: 12.50,
    productName: 'Premium City Ride',
    world: 'ride-hailing',
    aiInsights: ['Zero Emissions', 'AI Route Safety']
  },
  {
    id: '6',
    type: 'video',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/music-world-6d0d22cd-1779100214637.webp',
    creator: {
      id: 'c6',
      name: 'Luna Beats',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luna',
      followers: '1.8M',
      verified: true,
      personalityType: 'Soulful',
      recognition: 'Independent Artist of Year'
    },
    description: 'Late night sessions. Support the artist directly with digital gifts. 🎸',
    likes: '234K',
    comments: '8.9K',
    world: 'music',
    aiInsights: ['Trending Mood: Chill', 'Verified Artist']
  },
  {
    id: '7',
    type: 'video',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/fashion-world-c8d48363-1779100213994.webp',
    creator: {
      id: 'c7',
      name: 'EduTech Global',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Edu',
      followers: '45K',
      verified: true
    },
    description: 'Master AI Engineering. Pass the final exam to release your certification and unlock job opportunities.',
    likes: '1.2K',
    comments: '89',
    price: 150.00,
    productName: 'AI Engineering Exam',
    world: 'certify',
    aiInsights: ['Escrow Backed', 'Blockchain Signature', '70% Threshold']
  },
  {
    id: '8',
    type: 'video',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4955ebb7-4612-43c3-bb38-449bcbcef40a/beauty-world-a90f70c7-1779100214221.webp',
    creator: {
      id: 'c8',
      name: 'Zoe Glow',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zoe',
      followers: '3.4M',
      verified: true,
      personalityType: 'Vibrant',
      recognition: 'Beauty Mogul'
    },
    description: 'Minimalist skincare routine. AI-analyzed for zero irritation. ✨',
    likes: '120K',
    comments: '2.3K',
    world: 'beauty',
    aiInsights: ['Skin-AI Verified', 'Dermatologist Approved']
  }
];