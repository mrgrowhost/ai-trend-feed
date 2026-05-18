import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, ShoppingBag, Calendar, Gift, Zap, ShieldCheck, TrendingUp, Award } from 'lucide-react';
import { ContentItem } from '../types';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

interface ContentCardProps {
  item: ContentItem;
  onInteract: (type: string, item: ContentItem) => void;
}

const ContentCard: React.FC<ContentCardProps> = ({ item, onInteract }) => {
  const isLive = item.status === 'LIVE';

  return (
    <div className="relative h-full w-full bg-black overflow-hidden flex flex-col justify-center">
      {/* Background Image/Video */}
      <img 
        src={item.url} 
        alt={item.description}
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

      {/* AI Intelligence Indicators */}
      <div className="absolute top-32 left-4 flex flex-col gap-2 z-20">
        <AnimatePresence>
          {item.aiInsights?.map((insight, idx) => (
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              key={insight}
              className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-white/10 px-2 py-1 rounded-md"
            >
              {insight.includes('Price') ? <TrendingUp className="w-3 h-3 text-emerald-400" /> : <Zap className="w-3 h-3 text-yellow-400" />}
              <span className="text-[10px] text-white/90 font-medium">{insight}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Badges Area */}
      <div className="absolute top-28 right-4 flex flex-col items-end gap-2 z-20">
        {isLive && (
          <Badge className="bg-red-600 animate-pulse text-white border-none px-3 py-1 font-bold">
            LIVE
          </Badge>
        )}
        {item.creator.isUnder18 && (
          <Badge variant="outline" className="bg-indigo-500/20 text-indigo-400 border-indigo-500/30 text-[9px] uppercase font-black">
            Parent Linked
          </Badge>
        )}
      </div>

      {/* Interaction Sidebar */}
      <div className="absolute right-4 bottom-32 flex flex-col items-center gap-6 z-20">
        <div className="flex flex-col items-center gap-1">
          <Avatar className="w-12 h-12 border-2 border-white shadow-xl">
            <AvatarImage src={item.creator.avatar} />
            <AvatarFallback>{item.creator.name[0]}</AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-2 bg-red-500 rounded-full p-0.5 border-2 border-black">
            <Gift className="w-3 h-3 text-white" />
          </div>
        </div>

        <button onClick={() => onInteract('like', item)} className="group flex flex-col items-center gap-1">
          <div className="p-3 bg-black/40 backdrop-blur-md rounded-full group-active:scale-150 transition-transform">
            <Heart className="w-7 h-7 text-white fill-white/0 group-hover:text-red-500 group-hover:fill-red-500" />
          </div>
          <span className="text-white text-xs font-bold">{item.likes}</span>
        </button>

        <button onClick={() => onInteract('comment', item)} className="flex flex-col items-center gap-1">
          <div className="p-3 bg-black/40 backdrop-blur-md rounded-full">
            <MessageCircle className="w-7 h-7 text-white" />
          </div>
          <span className="text-white text-xs font-bold">{item.comments}</span>
        </button>

        <button onClick={() => onInteract('share', item)} className="flex flex-col items-center gap-1">
          <div className="p-3 bg-black/40 backdrop-blur-md rounded-full">
            <Share2 className="w-7 h-7 text-white" />
          </div>
          <span className="text-white text-xs font-bold">Share</span>
        </button>
      </div>

      {/* Bottom Content Area */}
      <div className="absolute bottom-0 left-0 right-0 p-6 pt-10 bg-gradient-to-t from-black/90 to-transparent z-10">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h3 className="text-white font-bold text-lg">@{item.creator.name}</h3>
              {item.creator.verified && <ShieldCheck className="w-4 h-4 text-blue-400 fill-blue-400/20" />}
              <span className="text-white/40 text-sm">• {item.creator.followers}</span>
            </div>
            {(item.creator.personalityType || item.creator.recognition) && (
              <div className="flex items-center gap-2">
                {item.creator.personalityType && (
                  <span className="text-[9px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                    <Zap className="w-2 h-2 fill-emerald-400" /> {item.creator.personalityType}
                  </span>
                )}
                {item.creator.recognition && (
                  <span className="text-[9px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1">
                    <Award className="w-2 h-2" /> {item.creator.recognition}
                  </span>
                )}
              </div>
            )}
          </div>
          
          <p className="text-white/90 text-sm line-clamp-2 max-w-[80%]">
            {item.description}
          </p>

          {/* Commerce Action Card */}
          {item.price && (
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mt-2 bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-2xl flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  {item.world === 'fashion' ? <ShoppingBag className="text-pink-400" /> : <Calendar className="text-blue-400" />}
                </div>
                <div>
                  <div className="text-[10px] text-white/50 uppercase font-bold tracking-tighter">
                    {item.world === 'fashion' ? 'Direct From Creator' : 'Instant Booking'}
                  </div>
                  <div className="text-white font-bold text-sm">{item.productName}</div>
                </div>
              </div>
              <Button 
                onClick={() => onInteract('buy', item)}
                className="bg-white text-black hover:bg-white/90 font-black px-6 rounded-xl"
              >
                ${item.price.toFixed(0)}
              </Button>
            </motion.div>
          )}

          {isLive && !item.price && (
            <div className="mt-2 flex gap-2">
              <Button 
                onClick={() => {
                  toast.success(`Sent 100 💎 to @${item.creator.name}`);
                  onInteract('gift', item);
                }}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl h-12"
              >
                <Gift className="mr-2 h-5 w-5" />
                Send Gift
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentCard;