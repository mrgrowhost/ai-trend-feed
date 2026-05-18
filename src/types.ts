import { LucideIcon } from 'lucide-react';

export type WorldType = 'fashion' | 'beauty' | 'barbers' | 'bnbs' | 'ride-hailing' | 'home-services' | 'couriers' | 'music' | 'kids' | 'exam-center' | 'certify';

export interface Creator {
  id: string;
  name: string;
  avatar: string;
  followers: string;
  verified: boolean;
  isUnder18?: boolean;
  personalityType?: string;
  recognition?: string;
}

export interface ContentItem {
  id: string;
  type: 'video' | 'live';
  url: string;
  creator: Creator;
  description: string;
  likes: string;
  comments: string;
  price?: number;
  productName?: string;
  world: WorldType;
  aiInsights?: string[];
  status?: string;
}

export interface WalletState {
  balance: number;
  escrow: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: 'in' | 'out';
  amount: number;
  description: string;
  date: string;
  status: 'pending' | 'completed' | 'escrow';
}

// --- Profile & Social Types ---

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  coverImage: string;
  bio: string;
  links: string[];
  stats: {
    friends: number;
    following: number;
    likes: number;
  };
  lastChangedName: string; // ISO string
  lastChangedUsername: string; // ISO string
  isUnder18?: boolean;
  parentLinked?: boolean;
}

export interface UserPost {
  id: string;
  type: 'image' | 'video';
  url: string;
  likes: number;
  comments: number;
  timestamp: string;
}

// --- Home Services & Booking Types ---

export interface HomeService {
  id: string;
  title: string;
  provider: string;
  description: string;
  price: number;
  rating: number;
  category: 'styling' | 'interior' | 'beauty' | 'wellness';
  thumbnail: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceTitle: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
}

// --- Exam Command Center Types ---

export type EscrowStatus = 'locked' | 'released' | 'refunded' | 'retry_pending' | 'disputed';

export interface ExamSession {
  id: string;
  studentName: string;
  studentId: string;
  institution: string;
  region: string;
  thumbnail: string;
  integrityScore: number;
  deviceTrust: number;
  idVerified: boolean;
  status: 'active' | 'flagged' | 'completed' | 'disconnected';
  metrics: {
    gazeTracking: 'normal' | 'suspicious' | 'off-screen';
    microphone: 'silent' | 'speech-detected' | 'noise-anomaly';
    typingBehavior: 'consistent' | 'irregular' | 'ai-pattern';
    copyPasteCount: number;
    multiDeviceDetected: boolean;
  };
}

export interface SystemHealth {
  nodes: {
    id: string;
    location: string;
    type: 'edge' | 'satellite';
    latency: number;
    status: 'optimal' | 'warning' | 'critical';
    load: number;
  }[];
  globalStats: {
    activeStudents: number;
    activeInstitutions: number;
    flaggedSessions: number;
    uptime: string;
  };
}

export interface AIInsight {
  id: string;
  type: 'fraud' | 'behavior' | 'security' | 'financial';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
}

export interface EscrowCertification {
  id: string;
  studentId: string;
  examId: string;
  courseId: string;
  amount: number;
  status: EscrowStatus;
  eligibility: boolean;
  score?: number;
  threshold: number;
  verificationHash?: string;
  skillId?: string;
  timeline: {
    event: string;
    time: string;
    status: 'success' | 'warning' | 'error' | 'info';
  }[];
}

export interface IncidentAlert {
  id: string;
  type: 'edge-tampering' | 'node-compromise' | 'sync-issue' | 'packet-failure';
  message: string;
  location: string;
  severity: 'critical' | 'warning' | 'info';
  timestamp: string;
}