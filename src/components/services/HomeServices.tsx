import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Star, Clock, ShieldCheck, ChevronRight, Zap, MapPin } from 'lucide-react';
import { HomeService, Booking } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface HomeServicesProps {
  services: HomeService[];
  onBook: (service: HomeService) => void;
}

const HomeServices: React.FC<HomeServicesProps> = ({ services, onBook }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'styling', label: 'Styling' },
    { id: 'interior', label: 'Interior' },
    { id: 'beauty', label: 'Beauty' },
    { id: 'wellness', label: 'Wellness' },
  ];

  const filteredServices = services.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         s.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="h-full w-full bg-black flex flex-col">
      {/* Header Section */}
      <div className="px-6 pt-24 pb-6 space-y-6">
        <div>
          <h2 className="text-3xl font-black italic tracking-tighter uppercase leading-none">Home Services</h2>
          <p className="text-slate-400 text-xs font-medium mt-2">Professional AI-vetted services delivered to your door.</p>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input 
              placeholder="Search services..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border-white/10 h-12 pl-10 rounded-2xl focus:ring-indigo-500/50"
            />
          </div>
          <Button variant="outline" size="icon" className="h-12 w-12 rounded-2xl bg-white/5 border-white/10">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                activeCategory === cat.id 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-white/5 text-slate-400 hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="flex-1 px-6 pb-24 overflow-y-auto no-scrollbar">
        <div className="grid grid-cols-1 gap-6">
          {filteredServices.map((service) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img 
                  src={service.thumbnail} 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  alt={service.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-[10px] font-black">{service.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-indigo-600/80 text-white font-black uppercase text-[8px] tracking-widest">
                    {service.category}
                  </Badge>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight italic leading-tight">{service.title}</h3>
                    <p className="text-slate-400 text-[10px] font-bold uppercase mt-1">by {service.provider}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-indigo-400">${service.price.toFixed(2)}</div>
                    <div className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Per Session</div>
                  </div>
                </div>

                <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">
                  {service.description}
                </p>

                <div className="flex items-center gap-4 py-2 border-y border-white/5">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[9px] font-bold uppercase tracking-tight">
                    <Clock className="w-3 h-3" />
                    60-90 Min
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 text-[9px] font-bold uppercase tracking-tight">
                    <MapPin className="w-3 h-3" />
                    On-Site
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400 text-[9px] font-black uppercase tracking-tight ml-auto">
                    <ShieldCheck className="w-3 h-3" />
                    AI Vetted
                  </div>
                </div>

                <Button 
                  onClick={() => onBook(service)}
                  className="w-full bg-white text-black hover:bg-slate-200 font-black h-12 rounded-2xl uppercase text-xs tracking-widest"
                >
                  <Zap className="w-4 h-4 mr-2 fill-current" />
                  Instant Booking
                </Button>
              </div>
            </motion.div>
          ))}
          
          {filteredServices.length === 0 && (
            <div className="py-20 text-center">
              <div className="bg-white/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-700" />
              </div>
              <h3 className="font-black uppercase text-sm">No services found</h3>
              <p className="text-slate-500 text-xs mt-1">Try a different search or category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeServices;