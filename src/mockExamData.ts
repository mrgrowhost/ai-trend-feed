import { ExamSession, SystemHealth, AIInsight, EscrowCertification, IncidentAlert } from './types';

export const MOCK_EXAM_SESSIONS: ExamSession[] = [
  {
    id: 'ex-1',
    studentName: 'Zarah Chen',
    studentId: 'ST-8829',
    institution: 'Global Tech Institute',
    region: 'East Asia',
    thumbnail: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zarah',
    integrityScore: 98,
    deviceTrust: 100,
    idVerified: true,
    status: 'active',
    metrics: {
      gazeTracking: 'normal',
      microphone: 'silent',
      typingBehavior: 'consistent',
      copyPasteCount: 0,
      multiDeviceDetected: false
    }
  },
  {
    id: 'ex-2',
    studentName: 'Marco Rossi',
    studentId: 'ST-4412',
    institution: 'Milan Poly',
    region: 'Europe',
    thumbnail: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marco',
    integrityScore: 42,
    deviceTrust: 85,
    idVerified: true,
    status: 'flagged',
    metrics: {
      gazeTracking: 'off-screen',
      microphone: 'speech-detected',
      typingBehavior: 'irregular',
      copyPasteCount: 12,
      multiDeviceDetected: true
    }
  },
  {
    id: 'ex-3',
    studentName: 'Amina Okafor',
    studentId: 'ST-1092',
    institution: 'Lagos Academy',
    region: 'West Africa',
    thumbnail: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amina',
    integrityScore: 95,
    deviceTrust: 98,
    idVerified: true,
    status: 'active',
    metrics: {
      gazeTracking: 'normal',
      microphone: 'silent',
      typingBehavior: 'consistent',
      copyPasteCount: 1,
      multiDeviceDetected: false
    }
  },
  {
    id: 'ex-4',
    studentName: 'James Wilson',
    studentId: 'ST-3321',
    institution: 'Stanford Online',
    region: 'North America',
    thumbnail: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    integrityScore: 12,
    deviceTrust: 20,
    idVerified: false,
    status: 'flagged',
    metrics: {
      gazeTracking: 'off-screen',
      microphone: 'noise-anomaly',
      typingBehavior: 'ai-pattern',
      copyPasteCount: 45,
      multiDeviceDetected: true
    }
  }
];

export const MOCK_SYSTEM_HEALTH: SystemHealth = {
  nodes: [
    { id: 'node-1', location: 'Singapore', type: 'edge', latency: 12, status: 'optimal', load: 45 },
    { id: 'node-2', location: 'London', type: 'edge', latency: 24, status: 'optimal', load: 32 },
    { id: 'node-3', location: 'Lagos', type: 'edge', latency: 85, status: 'warning', load: 78 },
    { id: 'sat-1', location: 'Orbit A', type: 'satellite', latency: 120, status: 'optimal', load: 15 },
  ],
  globalStats: {
    activeStudents: 12450,
    activeInstitutions: 142,
    flaggedSessions: 24,
    uptime: '99.998%'
  }
};

export const MOCK_AI_INSIGHTS: AIInsight[] = [
  {
    id: 'ai-1',
    type: 'fraud',
    title: 'Pattern Match Detected',
    description: 'Typing rhythm matches AI-generated output for 12 students in North America.',
    severity: 'high',
    timestamp: '2 mins ago'
  },
  {
    id: 'ai-2',
    type: 'behavior',
    title: 'Gaze Anomaly',
    description: 'Sudden 15% increase in off-screen gaze events in Region B.',
    severity: 'medium',
    timestamp: '5 mins ago'
  },
  {
    id: 'ai-3',
    type: 'security',
    title: 'Zero-Trust Verification',
    description: '100% of nodes successfully completed rotation without latency spikes.',
    severity: 'low',
    timestamp: '15 mins ago'
  }
];

export const MOCK_ESCROW_DATA: EscrowCertification[] = [
  {
    id: 'esc-1',
    studentId: 'ST-8829',
    examId: 'EX-MATH-101',
    courseId: 'CRS-101',
    amount: 150.00,
    status: 'released',
    eligibility: true,
    score: 92,
    threshold: 70,
    verificationHash: '0x8f2d...3a1b',
    skillId: 'math-advanced',
    timeline: [
      { event: 'Payment Secured in Escrow', time: '08:00 AM', status: 'success' },
      { event: 'Identity Verified', time: '09:05 AM', status: 'success' },
      { event: 'Exam Passed (92%)', time: '10:30 AM', status: 'success' },
      { event: 'Funds Released to Educator', time: '10:35 AM', status: 'success' },
      { event: 'Certificate Hash Generated', time: '10:40 AM', status: 'info' }
    ]
  },
  {
    id: 'esc-2',
    studentId: 'ST-3321',
    examId: 'EX-CS-202',
    courseId: 'CRS-202',
    amount: 200.00,
    status: 'refunded',
    eligibility: false,
    score: 12,
    threshold: 70,
    timeline: [
      { event: 'Payment Secured in Escrow', time: '11:00 AM', status: 'success' },
      { event: 'Fraud Detection: Pattern Match', time: '11:20 AM', status: 'error' },
      { event: 'Exam Terminated', time: '11:25 AM', status: 'error' },
      { event: 'Full Refund Processed (Fraud Policy)', time: '11:30 AM', status: 'warning' }
    ]
  },
  {
    id: 'esc-3',
    studentId: 'ST-4412',
    examId: 'EX-DES-301',
    courseId: 'CRS-301',
    amount: 80.00,
    status: 'retry_pending',
    eligibility: true,
    score: 64,
    threshold: 70,
    timeline: [
      { event: 'Payment Secured in Escrow', time: '1:00 PM', status: 'success' },
      { event: 'Exam Failed (64%)', time: '2:30 PM', status: 'warning' },
      { event: 'Partial Refund Processed', time: '2:35 PM', status: 'info' },
      { event: 'Retry Credit Issued', time: '2:40 PM', status: 'info' }
    ]
  }
];

export const MOCK_INCIDENT_ALERTS: IncidentAlert[] = [
  {
    id: 'inc-1',
    type: 'edge-tampering',
    message: 'Unauthorized access attempt at Lagos Edge Node',
    location: 'Lagos, NG',
    severity: 'critical',
    timestamp: 'Just now'
  },
  {
    id: 'inc-2',
    type: 'packet-failure',
    message: 'Integrity mismatch in exam stream packets',
    location: 'Berlin, DE',
    severity: 'warning',
    timestamp: '12 mins ago'
  }
];