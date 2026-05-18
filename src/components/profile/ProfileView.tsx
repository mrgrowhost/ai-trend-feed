import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Grid, Bookmark, Heart, Link as LinkIcon, Edit3, Image as ImageIcon, Sparkles, ChevronRight, Calendar, Eye, ShieldAlert } from 'lucide-react';
import { UserProfile, UserPost, Booking } from '@/types';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import EditProfile from './EditProfile';
import AIEditor from './AIEditor';
import { toast } from 'sonner';

interface ProfileViewProps {
  user: UserProfile;
  posts: UserPost[];
  bookings: Booking[];
  onUpdateUser: (user: UserProfile) => void;
  onOpenWallet: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, posts, bookings, onUpdateUser, onOpenWallet }) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAIEditorOpen, setIsAIEditorOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<UserPost | null>(null);

  const handlePostClick = (post: UserPost) => {
    setSelectedPost(post);
    setIsAIEditorOpen(true);
  };

  return (
    <div className="h-full w-full bg-black overflow-y-auto no-scrollbar">
      {/* Cover & Avatar Header */}
      <div className="relative h-64 w-full">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${user.coverImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black" />
        </div>
        
        <div className="absolute -bottom-12 left-6 flex items-end gap-4">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500 to-emerald-400 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-500" />
            <img 
              src={user.avatar} 
              className="relative h-24 w-24 rounded-3xl object-cover border-2 border-black" 
              alt={user.name} 
            />
            <div className="absolute bottom-1 right-1 h-4 w-4 bg-emerald-500 border-2 border-black rounded-full shadow-lg" />
          </div>
          <div className="pb-2">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black italic tracking-tighter uppercase">{user.name}</h1>
              {user.isUnder18 && (
                <Badge variant="outline" className="bg-orange-500/10 text-orange-400 border-orange-500/20 text-[8px] uppercase font-black px-1.5 h-4">
                  Parent Linked
                </Badge>
              )}
            </div>
            <p className="text-slate-400 text-sm font-medium">@{user.username}</p>
          </div>
        </div>

        <div className="absolute bottom-4 right-6 flex gap-2">
          <Button 
            size="icon" 
            variant="secondary" 
            className="rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border-indigo-500/20 text-indigo-400 backdrop-blur-md"
            onClick={onOpenWallet}
            title="View Wallet"
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button 
            size="sm" 
            variant="secondary" 
            className="rounded-xl bg-white/10 hover:bg-white/20 border-white/10 backdrop-blur-md"
            onClick={() => setIsEditOpen(true)}
          >
            <Edit3 className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button 
            size="icon" 
            variant="secondary" 
            className="rounded-xl bg-white/10 hover:bg-white/20 border-white/10 backdrop-blur-md"
          >
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Profile Info & Stats */}
      <div className="mt-16 px-6 space-y-6">
        <div className="space-y-2">
          <p className="text-sm text-slate-200 leading-relaxed font-medium">
            {user.bio}
          </p>
          <div className="flex flex-wrap gap-3">
            {user.links.map((link, idx) => (
              <a 
                key={idx} 
                href={link} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 text-indigo-400 text-xs font-bold hover:underline"
              >
                <LinkIcon className="w-3 h-3" />
                {link.replace('https://', '')}
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-around py-4 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-lg font-black">{user.stats.friends.toLocaleString()}</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Friends</div>
          </div>
          <div className="h-8 w-px bg-white/10 self-center" />
          <div className="text-center">
            <div className="text-lg font-black">{user.stats.following.toLocaleString()}</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Following</div>
          </div>
          <div className="h-8 w-px bg-white/10 self-center" />
          <div className="text-center">
            <div className="text-lg font-black">{(user.stats.likes / 1000).toFixed(1)}K</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Likes</div>
          </div>
        </div>

        {user.isUnder18 && (
          <div className="bg-orange-500/5 border border-orange-500/10 p-4 rounded-2xl flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-orange-500" />
            <div>
              <div className="text-[10px] font-black uppercase text-orange-500">Safety Priority</div>
              <div className="text-xs text-orange-200/70 font-medium">Under-18 account linked to guardian: dawn.parent</div>
            </div>
          </div>
        )}

        {/* Content Tabs */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full bg-transparent border-b border-white/10 rounded-none h-12 p-0 flex justify-between">
            <TabsTrigger 
              value="posts" 
              className="flex-1 bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-500 data-[state=active]:text-white data-[state=active]:bg-transparent font-black uppercase text-[10px] tracking-widest"
            >
              <Grid className="w-4 h-4 mr-2" />
              Posts
            </TabsTrigger>
            <TabsTrigger 
              value="bookings" 
              className="flex-1 bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-500 data-[state=active]:text-white data-[state=active]:bg-transparent font-black uppercase text-[10px] tracking-widest"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Bookings
            </TabsTrigger>
            <TabsTrigger 
              value="saved" 
              className="flex-1 bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-500 data-[state=active]:text-white data-[state=active]:bg-transparent font-black uppercase text-[10px] tracking-widest"
            >
              <Bookmark className="w-4 h-4 mr-2" />
              Saved
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-4 pb-24">
            <div className="grid grid-cols-3 gap-1">
              {posts.map((post) => (
                <motion.div 
                  key={post.id}
                  whileHover={{ scale: 0.98 }}
                  whileTap={{ scale: 0.95 }}
                  className="aspect-square relative group cursor-pointer overflow-hidden rounded-md"
                  onClick={() => handlePostClick(post)}
                >
                  <img src={post.url} className="h-full w-full object-cover" alt="Post" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <div className="flex items-center gap-1 text-white font-black text-xs">
                      <Heart className="w-4 h-4 fill-white" />
                      {post.likes}
                    </div>
                    <div className="flex items-center gap-1 text-white font-black text-xs">
                      <Sparkles className="w-4 h-4" />
                      AI
                    </div>
                  </div>
                </motion.div>
              ))}
              <motion.div 
                whileHover={{ scale: 0.98 }}
                className="aspect-square bg-white/5 border border-dashed border-white/20 rounded-md flex flex-col items-center justify-center gap-2"
                onClick={() => toast.info('AI Media Upload coming soon!')}
              >
                <ImageIcon className="w-6 h-6 text-slate-500" />
                <span className="text-[10px] font-bold text-slate-500 uppercase">Add New</span>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="mt-4 pb-24 space-y-3">
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <div key={booking.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <div className="font-black uppercase text-sm tracking-tight">{booking.serviceTitle}</div>
                    <div className="text-slate-400 text-xs font-medium">{booking.date} at {booking.time}</div>
                    <div className="mt-2">
                      <Badge className={cn(
                        "text-[8px] uppercase font-black",
                        booking.status === 'confirmed' ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                      )}>
                        {booking.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-indigo-400 font-black">${booking.price.toFixed(2)}</div>
                    <Button variant="ghost" size="sm" className="h-7 text-[10px] uppercase font-black text-slate-500">
                      Manage
                      <ChevronRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="bg-white/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <Calendar className="w-8 h-8 text-slate-600" />
                </div>
                <div>
                  <h3 className="font-black uppercase text-sm">No Active Bookings</h3>
                  <p className="text-slate-500 text-xs mt-1">Explore our AI Home Services to book your first session.</p>
                </div>
                <Button className="bg-indigo-600 rounded-xl font-black uppercase text-xs h-10 px-8">
                  Browse Services
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="saved" className="mt-4 py-20 text-center">
            <Bookmark className="w-12 h-12 text-slate-700 mx-auto mb-4" />
            <h3 className="font-black uppercase text-sm">Collections</h3>
            <p className="text-slate-500 text-xs mt-1 px-12">Your saved products and style inspirations will appear here.</p>
          </TabsContent>
        </Tabs>
      </div>

      <EditProfile 
        isOpen={isEditOpen} 
        onClose={() => setIsEditOpen(false)} 
        user={user}
        onUpdate={onUpdateUser}
      />

      <AIEditor 
        isOpen={isAIEditorOpen}
        onClose={() => setIsAIEditorOpen(false)}
        mediaUrl={selectedPost?.url || ''}
      />
    </div>
  );
};

// Utility function used in TabsContent for badge colors
function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default ProfileView;