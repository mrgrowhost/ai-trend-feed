import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_CONTENT, MOCK_USER, MOCK_USER_POSTS, MOCK_HOME_SERVICES, MOCK_BOOKINGS } from './mockData';
import ContentCard from './components/ContentCard';
import WorldHeader from './components/WorldHeader';
import WalletDrawer from './components/WalletDrawer';
import BottomNavigationBar from './components/BottomNavigationBar';
import CommandCenter from './components/dashboard/CommandCenter';
import ProfileView from './components/profile/ProfileView';
import HomeServices from './components/services/HomeServices';
import { WorldType, ContentItem, WalletState, UserProfile, UserPost, Booking, HomeService } from './types';
import { Toaster, toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './components/ui/dialog';
import { Button } from './components/ui/button';
import { ShieldCheck, Zap, Calendar, Clock } from 'lucide-react';

const App: React.FC = () => {
  const [activeWorld, setActiveWorld] = useState<WorldType>('fashion');
  const [activeTab, setActiveTab] = useState('home');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isPurchaseDialogOpen, setIsPurchaseDialogOpen] = useState(false);
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
  const [isCommandCenterOpen, setIsCommandCenterOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);
  const [selectedService, setSelectedService] = useState<HomeService | null>(null);
  
  // User & Data State
  const [user, setUser] = useState<UserProfile>(MOCK_USER);
  const [userPosts, setUserPosts] = useState<UserPost[]>(MOCK_USER_POSTS);
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS);

  const [wallet, setWallet] = useState<WalletState>(({
    balance: 2450.50,
    escrow: 120.00,
    transactions: [
      { id: 't1', type: 'out', amount: 89.99, description: 'Retro Hoodie Purchase', date: '2 hours ago', status: 'escrow' },
      { id: 't2', type: 'in', amount: 1200.00, description: 'Earnings Payout', date: 'Yesterday', status: 'completed' },
      { id: 't3', type: 'out', amount: 45.00, description: 'Barber Appointment', date: '2 days ago', status: 'completed' }
    ]
  }));

  const filteredContent = MOCK_CONTENT.filter(item => item.world === activeWorld);
  const displayContent = filteredContent.length > 0 ? filteredContent : MOCK_CONTENT;

  const handleInteract = (type: string, item: ContentItem) => {
    if (type === 'buy') {
      setSelectedItem(item);
      setIsPurchaseDialogOpen(true);
    } else if (type === 'like') {
      toast.success('Added to your collection!');
    } else if (type === 'share') {
      toast.info('Link copied to clipboard');
    }
  };

  const handleConfirmPurchase = () => {
    if (!selectedItem || !selectedItem.price) return;

    const newBalance = wallet.balance - selectedItem.price;
    const newTransaction: any = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'out' as const,
      amount: selectedItem.price,
      description: `${selectedItem.productName} Purchase`,
      date: 'Just now',
      status: 'escrow' as const
    };

    setWallet({
      ...wallet,
      balance: newBalance,
      escrow: wallet.escrow + selectedItem.price,
      transactions: [newTransaction, ...wallet.transactions]
    });

    setIsPurchaseDialogOpen(false);
    toast.success(`Success! Funds locked in Escrow until delivery.`, {
      description: `Tracking number: DALA-${Math.floor(Math.random() * 1000000)}`,
      duration: 5000,
    });
  };

  const handleBookService = (service: HomeService) => {
    setSelectedService(service);
    setIsBookingDialogOpen(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedService) return;

    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      date: '2024-05-25', // Mock date
      time: '10:00',
      status: 'pending',
      price: selectedService.price
    };

    const newBalance = wallet.balance - selectedService.price;
    const newTransaction: any = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'out' as const,
      amount: selectedService.price,
      description: `Booking: ${selectedService.title}`,
      date: 'Just now',
      status: 'escrow' as const
    };

    setBookings([newBooking, ...bookings]);
    setWallet({
      ...wallet,
      balance: newBalance,
      escrow: wallet.escrow + selectedService.price,
      transactions: [newTransaction, ...wallet.transactions]
    });

    setIsBookingDialogOpen(false);
    toast.success('Service Booked!', {
      description: 'Your payment is secure in Escrow. Pro will contact you shortly.',
    });
    
    // Switch to profile to see booking
    setTimeout(() => setActiveTab('profile'), 1000);
  };

  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (isCommandCenterOpen || activeTab !== 'home') return;
    const scrollPos = e.currentTarget.scrollTop;
    const height = e.currentTarget.clientHeight;
    const index = Math.round(scrollPos / height);
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  // When world changes, reset feed scroll
  useEffect(() => {
    if (containerRef.current && activeTab === 'home') {
      containerRef.current.scrollTop = 0;
      setActiveIndex(0);
    }
  }, [activeWorld, activeTab]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'live') {
      toast.info('AI Live Creator feature coming soon!');
    } else if (tab === 'friends') {
      setActiveWorld('home-services'); // Shortcut for demo purposes
      setActiveTab('services');
    }
  };

  const renderContent = () => {
    if (isCommandCenterOpen) {
      return (
        <motion.div
          key="command-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="h-full w-full bg-slate-950"
        >
          <CommandCenter />
        </motion.div>
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <motion.div
            key="feed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full"
          >
            <div 
              ref={containerRef}
              onScroll={handleScroll}
              className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar scroll-smooth pb-20"
            >
              {displayContent.map((item) => (
                <div key={item.id} className="h-full w-full snap-start snap-always">
                  <ContentCard 
                    item={item} 
                    onInteract={handleInteract} 
                  />
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'services':
        return (
          <motion.div
            key="services"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-full w-full"
          >
            <HomeServices 
              services={MOCK_HOME_SERVICES} 
              onBook={handleBookService} 
            />
          </motion.div>
        );
      case 'profile':
        return (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="h-full w-full"
          >
            <ProfileView 
              user={user} 
              posts={userPosts} 
              bookings={bookings}
              onUpdateUser={setUser}
              onOpenWallet={() => setIsWalletOpen(true)}
            />
          </motion.div>
        );
      default:
        return (
          <div className="h-full w-full flex items-center justify-center text-slate-500 font-black uppercase text-xs tracking-widest">
            {activeTab} view coming soon
          </div>
        );
    }
  };

  return (
    <div className="h-screen w-screen bg-black overflow-hidden relative font-sans text-white">
      <Toaster position="top-center" expand={true} richColors theme="dark" />
      
      <WorldHeader 
        activeWorld={activeWorld} 
        onWorldChange={(w) => {
          setActiveWorld(w);
          if (w === 'home-services') setActiveTab('services');
          else setActiveTab('home');
        }}
        onToggleCommandCenter={() => {
          setIsCommandCenterOpen(!isCommandCenterOpen);
          if (!isCommandCenterOpen) {
            toast.info("Entering Global AI Exam Command Center", {
              description: "Initializing zero-trust monitoring protocols...",
              icon: <ShieldCheck className="w-4 h-4 text-indigo-400" />,
            });
          }
        }}
        isCommandCenterOpen={isCommandCenterOpen}
      />

      <AnimatePresence mode="wait">
        {renderContent()}
      </AnimatePresence>

      <BottomNavigationBar 
        activeTab={activeTab === 'services' ? 'friends' : activeTab}
        onTabChange={handleTabChange}
      />

      <WalletDrawer 
        isOpen={isWalletOpen} 
        onClose={() => setIsWalletOpen(false)} 
        wallet={wallet}
      />

      {/* Global Purchase Dialog */}
      <Dialog open={isPurchaseDialogOpen} onOpenChange={setIsPurchaseDialogOpen}>
        <DialogContent className="bg-slate-900 border-white/10 text-white rounded-3xl max-w-[90vw] md:max-w-[450px] shadow-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">Secure DALA Escrow</span>
            </div>
            <div className="text-2xl font-black italic tracking-tighter">PROCEED TO CHECKOUT</div>
          </DialogHeader>
          
          {selectedItem && (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                <img src={selectedItem.url} className="w-16 h-16 rounded-xl object-cover" />
                <div>
                  <div className="font-black text-sm uppercase tracking-tight">{selectedItem.productName}</div>
                  <div className="text-slate-400 text-[10px] font-mono uppercase">Creator: @{selectedItem.creator.name}</div>
                  <div className="text-indigo-400 font-black text-lg mt-1">${selectedItem.price?.toFixed(2)}</div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="flex-col gap-3 pt-4">
            <Button onClick={handleConfirmPurchase} className="w-full bg-indigo-600 h-14 rounded-2xl font-black uppercase tracking-widest">
              Lock ${selectedItem?.price?.toFixed(2)} in Escrow
            </Button>
            <Button variant="ghost" onClick={() => setIsPurchaseDialogOpen(false)} className="w-full text-slate-500 font-bold uppercase text-xs">
              Back to Feed
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Booking Dialog */}
      <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
        <DialogContent className="bg-slate-950 border-white/10 text-white rounded-[32px] max-w-[90vw] md:max-w-[450px] shadow-2xl p-0 overflow-hidden">
          <div className="h-40 w-full overflow-hidden relative">
            <img src={selectedService?.thumbnail} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
            <div className="absolute bottom-4 left-6">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-[9px] font-black uppercase tracking-widest text-emerald-400">Verified Pro Service</span>
              </div>
              <h2 className="text-xl font-black uppercase italic tracking-tighter">{selectedService?.title}</h2>
            </div>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-3 rounded-2xl border border-white/10 space-y-1">
                <Calendar className="w-4 h-4 text-indigo-400" />
                <div className="text-[8px] font-black uppercase text-slate-500">Date</div>
                <div className="text-xs font-bold text-white uppercase">May 25, 2024</div>
              </div>
              <div className="bg-white/5 p-3 rounded-2xl border border-white/10 space-y-1">
                <Clock className="w-4 h-4 text-indigo-400" />
                <div className="text-[8px] font-black uppercase text-slate-500">Time</div>
                <div className="text-xs font-bold text-white uppercase">10:00 AM</div>
              </div>
            </div>

            <div className="bg-indigo-500/5 p-4 rounded-2xl border border-indigo-500/20 flex justify-between items-center">
              <div>
                <div className="text-[10px] font-black uppercase text-indigo-400 mb-1">Total via Escrow</div>
                <div className="text-2xl font-black text-white">${selectedService?.price.toFixed(2)}</div>
              </div>
              <Zap className="w-8 h-8 text-indigo-500/50" />
            </div>

            <div className="space-y-3">
              <Button 
                onClick={handleConfirmBooking}
                className="w-full bg-white text-black hover:bg-slate-200 font-black h-14 rounded-2xl uppercase text-xs tracking-widest"
              >
                Confirm & Pay Securely
              </Button>
              <p className="text-[8px] text-center text-slate-500 font-medium uppercase tracking-widest leading-relaxed">
                Funds will be released only after the service is marked as complete.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default App;