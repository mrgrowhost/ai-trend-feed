import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Activity, 
  Map, 
  AlertTriangle, 
  Cpu, 
  Lock, 
  Users, 
  CheckCircle2, 
  XCircle,
  Eye,
  Mic,
  Keyboard,
  Globe,
  Database,
  Satellite,
  Clock,
  ArrowUpRight,
  Fingerprint,
  Award,
  DollarSign,
  Search,
  ExternalLink,
  History,
  TrendingUp,
  Scale
} from 'lucide-react';
import { 
  MOCK_EXAM_SESSIONS, 
  MOCK_SYSTEM_HEALTH, 
  MOCK_AI_INSIGHTS, 
  MOCK_ESCROW_DATA, 
  MOCK_INCIDENT_ALERTS 
} from '../../mockExamData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ScrollArea } from '../ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { toast } from 'sonner';

const CommandCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState('live-grid');

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-4 md:p-8 space-y-8 font-sans overflow-y-auto pt-24 pb-20">
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tighter flex items-center gap-3">
            <Shield className="w-8 h-8 text-indigo-500" />
            GLOBAL EXAM COMMAND
          </h1>
          <p className="text-slate-400 font-mono text-xs uppercase tracking-[0.2em] mt-1">
            Zero-Trust AI Verification & Escrow Settlement
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 py-1 px-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2" />
            SATELLITE SYNC ACTIVE
          </Badge>
          <Badge variant="outline" className="bg-indigo-500/10 text-indigo-500 border-indigo-500/20 py-1 px-3">
            14 NODES ONLINE
          </Badge>
        </div>
      </div>

      {/* Header Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard 
          icon={<Users className="w-5 h-5 text-indigo-400" />}
          label="Active Students"
          value={MOCK_SYSTEM_HEALTH.globalStats.activeStudents.toLocaleString()}
          trend="+12% vs last hour"
        />
        <StatCard 
          icon={<Globe className="w-5 h-5 text-emerald-400" />}
          label="Exam Regions"
          value="14 Regions"
          trend="All systems GO"
        />
        <StatCard 
          icon={<AlertTriangle className="w-5 h-5 text-red-400" />}
          label="Flagged Sessions"
          value={MOCK_SYSTEM_HEALTH.globalStats.flaggedSessions.toString()}
          trend="Immediate action req."
          highlight={true}
        />
        <StatCard 
          icon={<DollarSign className="w-5 h-5 text-emerald-400" />}
          label="Escrow Locked"
          value={`$${(MOCK_ESCROW_DATA.length * 150).toLocaleString()}`}
          trend="Settlement Pending"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Primary Content */}
        <div className="lg:col-span-8 space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Activity className="w-6 h-6 text-emerald-500" />
                Operational Views
              </h2>
              <TabsList className="bg-slate-900 border-slate-800 self-start">
                <TabsTrigger value="live-grid">Student Grid</TabsTrigger>
                <TabsTrigger value="escrow-flow">Escrow Rules</TabsTrigger>
                <TabsTrigger value="map">Global Map</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="live-grid">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_EXAM_SESSIONS.map(session => (
                  <StudentSessionCard key={session.id} session={session} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="escrow-flow">
              <EscrowRulesPanel />
            </TabsContent>
            
            <TabsContent value="map">
              <Card className="bg-slate-900 border-slate-800 h-[500px] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent" />
                  <div className="grid grid-cols-10 grid-rows-10 h-full w-full opacity-20">
                    {Array.from({ length: 100 }).map((_, i) => (
                      <div key={i} className="border-[0.5px] border-indigo-500/20" />
                    ))}
                  </div>
                </div>
                <div className="text-center z-10 p-8">
                  <Globe className="w-24 h-24 text-indigo-500/30 mx-auto mb-6 animate-pulse" />
                  <h3 className="text-2xl font-black text-white mb-2">Edge Geometry Live</h3>
                  <p className="text-slate-400 font-mono text-sm max-w-md mx-auto">
                    Synchronizing global telemetry from 4 satellites and 14 edge nodes. Real-time student distribution active.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4 justify-center">
                    <MapNode label="NA-EAST-1" status="optimal" />
                    <MapNode label="EU-WEST-2" status="optimal" />
                    <MapNode label="AS-SOUTH-1" status="warning" />
                    <MapNode label="AF-CENTRAL-1" status="optimal" />
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>

          <InfrastructurePanel />
        </div>

        {/* Right Column: AI & Security */}
        <div className="lg:col-span-4 space-y-6">
          <EscrowCertificationPanel />
          <AIIntelligencePanel />
          <IncidentResponsePanel />
        </div>
      </div>
    </div>
  );
};

// --- Sub-components ---

const StatCard = ({ icon, label, value, trend, highlight = false }: any) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className={`p-4 rounded-2xl border ${highlight ? 'bg-red-500/10 border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]' : 'bg-slate-900 border-slate-800'}`}
  >
    <div className="flex items-center gap-2 mb-2 text-slate-400">
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </div>
    <div className="text-2xl font-black mb-1">{value}</div>
    <div className={`text-[10px] font-medium ${highlight ? 'text-red-400' : 'text-slate-500'}`}>{trend}</div>
  </motion.div>
);

const MapNode = ({ label, status }: any) => (
  <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5">
    <div className={`w-1.5 h-1.5 rounded-full ${status === 'optimal' ? 'bg-emerald-500' : 'bg-yellow-500'} animate-pulse`} />
    <span className="text-[10px] font-bold text-slate-300">{label}</span>
  </div>
);

const StudentSessionCard = ({ session }: { session: any }) => (
  <Card className={`bg-slate-900 border-slate-800 overflow-hidden relative group hover:border-indigo-500/30 transition-colors ${session.status === 'flagged' ? 'ring-1 ring-red-500/50' : ''}`}>
    <div className="absolute top-3 right-3 flex gap-2 z-10">
      {session.metrics.multiDeviceDetected && (
        <Badge className="bg-red-500 text-[8px] h-4">MULTI-DEV</Badge>
      )}
      <Badge className={`${session.status === 'flagged' ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]' : 'bg-emerald-500'} text-[10px]`}>
        {session.status.toUpperCase()}
      </Badge>
    </div>
    
    <div className="p-4 flex gap-4">
      <div className="relative flex-shrink-0">
        <div className="w-24 h-24 rounded-2xl bg-slate-800 flex items-center justify-center overflow-hidden border-2 border-slate-700 group-hover:border-indigo-500/50 transition-colors">
          <img src={session.thumbnail} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-indigo-500/10 mix-blend-overlay" />
          {/* Fake Gaze Tracking Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-8 h-8 border border-emerald-500/50 rounded-full animate-ping opacity-20" />
          </div>
        </div>
        <div className="absolute -bottom-2 -right-2 bg-slate-950 border border-slate-800 p-1.5 rounded-full shadow-lg">
          {session.idVerified ? <Fingerprint className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-black text-base truncate">{session.studentName}</h3>
        <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">{session.institution}</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <MetricIcon icon={<Eye />} status={session.metrics.gazeTracking} label="Gaze" />
          <MetricIcon icon={<Mic />} status={session.metrics.microphone} label="Audio" />
          <MetricIcon icon={<Keyboard />} status={session.metrics.typingBehavior} label="Keys" />
        </div>
      </div>
    </div>

    <div className="px-4 pb-4 space-y-3">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-slate-500 uppercase">Integrity Index</span>
          <div className="flex items-center gap-2">
            <Progress value={session.integrityScore} className="w-32 h-1.5 bg-slate-800" indicatorClassName={session.integrityScore < 50 ? 'bg-red-500' : 'bg-emerald-500'} />
            <span className={`text-xs font-black ${session.integrityScore < 50 ? 'text-red-400' : 'text-emerald-400'}`}>{session.integrityScore}%</span>
          </div>
        </div>
        <button 
          onClick={() => toast.info(`Accessing raw data stream for ${session.studentName}`)}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  </Card>
);

const MetricIcon = ({ icon, status, label }: any) => {
  const isOk = status === 'normal' || status === 'consistent' || status === 'silent';
  const isWarning = status === 'suspicious' || status === 'irregular' || status === 'speech-detected';
  
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`p-2 rounded-xl border transition-colors ${isOk ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : isWarning ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
        {React.cloneElement(icon, { className: 'w-4 h-4' })}
      </div>
      <span className="text-[8px] uppercase font-black text-slate-500 tracking-tighter">{label}</span>
    </div>
  );
};

const EscrowRulesPanel = () => (
  <Card className="bg-slate-900 border-slate-800">
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <Scale className="w-5 h-5 text-indigo-400" />
        Escrow Settlement Logic
      </CardTitle>
      <CardDescription className="text-slate-500">
        Automated smart contract triggers for education commerce.
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RuleItem 
          condition="Exam Passed (70%+)" 
          action="Release funds to Platform + Educators" 
          type="success" 
        />
        <RuleItem 
          condition="Exam Failed (<70%)" 
          action="Partial refund or retry credit issued" 
          type="warning" 
        />
        <RuleItem 
          condition="Fraud/Cheating Detected" 
          action="Full refund + Account Review Protocol" 
          type="error" 
        />
        <RuleItem 
          condition="No Attempt (Time-out)" 
          action="Auto-refund policy implementation" 
          type="info" 
        />
      </div>

      <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800">
        <h4 className="text-sm font-black mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          Business Model Impact
        </h4>
        <div className="space-y-4">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Average Course Fee</span>
            <span className="text-white font-bold">$10.00</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Platform Fee (25%)</span>
            <span className="text-indigo-400 font-bold">$2.50</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Educator Payout</span>
            <span className="text-emerald-400 font-bold">$7.50</span>
          </div>
          <div className="h-px bg-slate-800 my-2" />
          <p className="text-[10px] text-slate-500 leading-relaxed">
            * Escrow float revenue is calculated based on locked durations. 100% security backing via DALA Trust Protocol.
          </p>
        </div>
      </div>
    </CardContent>
  </Card>
);

const RuleItem = ({ condition, action, type }: any) => {
  const colors = {
    success: 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400',
    warning: 'border-yellow-500/20 bg-yellow-500/5 text-yellow-400',
    error: 'border-red-500/20 bg-red-500/5 text-red-400',
    info: 'border-indigo-500/20 bg-indigo-500/5 text-indigo-400'
  };

  return (
    <div className={`p-4 rounded-xl border ${colors[type as keyof typeof colors]}`}>
      <div className="text-[10px] font-black uppercase opacity-60 mb-1">Condition</div>
      <div className="text-sm font-bold mb-2">{condition}</div>
      <div className="text-[10px] font-black uppercase opacity-60 mb-1">Action</div>
      <div className="text-xs">{action}</div>
    </div>
  );
};

const InfrastructurePanel = () => (
  <Card className="bg-slate-900 border-slate-800">
    <CardHeader className="pb-2">
      <CardTitle className="text-sm flex items-center gap-2">
        <Database className="w-4 h-4 text-indigo-400" />
        Infrastructure & Edge Node Health
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_SYSTEM_HEALTH.nodes.map(node => (
          <div key={node.id} className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800/50 hover:border-slate-700 transition-colors">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${node.status === 'optimal' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                {node.type === 'edge' ? <Cpu className="w-4 h-4" /> : <Satellite className="w-4 h-4" />}
              </div>
              <div>
                <div className="text-xs font-bold">{node.location} <span className="text-slate-500 font-normal">({node.id})</span></div>
                <div className="text-[10px] text-slate-500 font-mono">{node.latency}ms lat \u2022 {node.load}% cap</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${node.status === 'optimal' ? 'bg-emerald-500' : 'bg-yellow-500'} animate-pulse`} />
            </div>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

const IncidentResponsePanel = () => (
  <Card className="bg-slate-900 border-slate-800">
    <CardHeader className="pb-2">
      <CardTitle className="text-sm flex items-center gap-2 text-red-400">
        <AlertTriangle className="w-4 h-4" />
        Incident Response
      </CardTitle>
    </CardHeader>
    <CardContent>
      <ScrollArea className="h-[180px] pr-4">
        <div className="space-y-3">
          {MOCK_INCIDENT_ALERTS.map(alert => (
            <div key={alert.id} className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl space-y-1">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-[8px] border-red-500/30 text-red-500 uppercase">{alert.type}</Badge>
                <span className="text-[8px] text-slate-500">{alert.timestamp}</span>
              </div>
              <p className="text-[11px] font-medium leading-tight text-slate-200">{alert.message}</p>
              <p className="text-[9px] text-slate-500 flex items-center gap-1">
                <Map className="w-2 h-2" /> {alert.location}
              </p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </CardContent>
  </Card>
);

const AIIntelligencePanel = () => (
  <Card className="bg-slate-900 border-slate-800">
    <CardHeader className="pb-2">
      <CardTitle className="text-sm flex items-center gap-2">
        <Cpu className="w-4 h-4 text-indigo-400" />
        AI Exam Intelligence
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        {MOCK_AI_INSIGHTS.map(insight => (
          <div key={insight.id} className="relative pl-4 border-l-2 border-slate-800">
            <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-indigo-500" />
            <div className="text-[10px] font-black uppercase text-indigo-400 mb-0.5">{insight.type}</div>
            <div className="text-xs font-bold mb-1">{insight.title}</div>
            <p className="text-[10px] text-slate-400 leading-relaxed mb-2">{insight.description}</p>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className={`text-[8px] ${insight.severity === 'high' ? 'border-red-500/30 text-red-500' : 'border-indigo-500/30 text-indigo-400'}`}>
                {insight.severity.toUpperCase()} IMPACT
              </Badge>
              <span className="text-[8px] text-slate-600">{insight.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

const EscrowCertificationPanel = () => (
  <Card className="bg-slate-900 border-slate-800">
    <CardHeader className="pb-2">
      <CardTitle className="text-sm flex items-center gap-2">
        <Award className="w-4 h-4 text-emerald-400" />
        Certifications & Escrow
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-6">
        {MOCK_ESCROW_DATA.map(escrow => (
          <div key={escrow.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-black text-slate-500 uppercase">{escrow.examId}</div>
                <div className="text-sm font-black">${escrow.amount.toFixed(2)} USD</div>
              </div>
              <Badge className={`text-[10px] ${escrow.status === 'released' ? 'bg-emerald-600' : escrow.status === 'refunded' ? 'bg-red-600' : escrow.status === 'retry_pending' ? 'bg-yellow-600' : 'bg-indigo-600'}`}>
                {escrow.status.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>
            
            <div className="space-y-2 border-t border-slate-800 pt-3">
              {escrow.timeline.slice(0, 3).map((event, idx) => (
                <div key={idx} className="flex items-center gap-2 text-[10px]">
                  {event.status === 'success' ? <CheckCircle2 className="w-3 h-3 text-emerald-500" /> : 
                   event.status === 'error' ? <XCircle className="w-3 h-3 text-red-500" /> : 
                   event.status === 'warning' ? <AlertTriangle className="w-3 h-3 text-yellow-500" /> : 
                   <Clock className="w-3 h-3 text-indigo-400" />}
                  <span className="text-slate-300 flex-1">{event.event}</span>
                  <span className="text-slate-500 font-mono">{event.time}</span>
                </div>
              ))}
              {escrow.verificationHash && (
                <div className="flex items-center gap-2 text-[9px] text-slate-500 font-mono mt-2 bg-slate-950 p-1.5 rounded-lg border border-slate-800">
                  <Fingerprint className="w-3 h-3 text-indigo-400" />
                  <span className="truncate">HASH: {escrow.verificationHash}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

export default CommandCenter;