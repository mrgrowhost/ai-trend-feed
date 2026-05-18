import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Sliders, Wand2, Check, Download, Share2, Layers } from 'lucide-react';
import { toast } from 'sonner';

interface AIEditorProps {
  isOpen: boolean;
  onClose: () => void;
  mediaUrl: string;
}

const FILTERS = [
  { id: 'none', label: 'Original', filter: 'none' },
  { id: 'dawn', label: 'Dawn Glow', filter: 'brightness(1.2) saturate(1.4) hue-rotate(10deg)' },
  { id: 'cyber', label: 'Cyber Neon', filter: 'contrast(1.2) saturate(1.8) hue-rotate(-20deg) brightness(1.1)' },
  { id: 'noir', label: 'Future Noir', filter: 'grayscale(1) contrast(1.5) brightness(0.8)' },
  { id: 'ethereal', label: 'Ethereal', filter: 'blur(0.5px) brightness(1.1) saturate(0.8) sepia(0.2)' },
  { id: 'glitch', label: 'AI Glitch', filter: 'contrast(2) saturate(0) invert(0.1)' },
];

const AIEditor: React.FC<AIEditorProps> = ({ isOpen, onClose, mediaUrl }) => {
  const [activeFilter, setActiveFilter] = useState(FILTERS[0]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleApplyAI = () => {
    setIsProcessing(true);
    // Simulate AI processing
    setTimeout(() => {
      setIsProcessing(false);
      toast.success('AI Enhancement Applied!', {
        description: 'Deep-learning upscaling and color balancing complete.',
        icon: <Wand2 className="w-4 h-4 text-indigo-400" />
      });
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-950 border-white/10 text-white max-w-[95vw] md:max-w-2xl rounded-3xl p-0 overflow-hidden">
        <div className="flex flex-col md:flex-row h-[80vh] md:h-[600px]">
          {/* Media Preview Area */}
          <div className="flex-1 bg-black relative flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeFilter.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={mediaUrl} 
                className="max-h-full w-full object-contain transition-all duration-500"
                style={{ filter: activeFilter.filter }}
              />
            </AnimatePresence>
            
            {isProcessing && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                <div className="relative">
                  <div className="h-16 w-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
                  <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-indigo-400 animate-pulse" />
                </div>
                <p className="text-sm font-black uppercase tracking-widest animate-pulse">AI is Enhancing...</p>
              </div>
            )}

            <div className="absolute top-4 left-4 flex gap-2">
              <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                <span className="text-[10px] font-black uppercase tracking-tighter">AI Editor Pro</span>
              </div>
            </div>
          </div>

          {/* Tools Panel */}
          <div className="w-full md:w-64 bg-slate-900 border-l border-white/10 p-6 flex flex-col">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-xl font-black italic tracking-tighter uppercase">AI Filters</DialogTitle>
              <DialogDescription className="text-slate-400 text-[10px] uppercase font-bold tracking-tight">
                Enhance your media with neural styles
              </DialogDescription>
            </DialogHeader>

            <div className="flex-1 space-y-6 overflow-y-auto no-scrollbar pb-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Style Presets</span>
                  <Layers className="w-3 h-3 text-slate-500" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                  {FILTERS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setActiveFilter(f)}
                      className={`flex items-center gap-3 p-2 rounded-xl border transition-all ${
                        activeFilter.id === f.id 
                          ? 'bg-indigo-600/20 border-indigo-500 text-white' 
                          : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20'
                      }`}
                    >
                      <div 
                        className="w-8 h-8 rounded-lg bg-cover bg-center"
                        style={{ backgroundImage: `url(${mediaUrl})`, filter: f.filter }}
                      />
                      <span className="text-[10px] font-black uppercase tracking-tight">{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Neural Tools</span>
                <Button 
                  variant="outline" 
                  onClick={handleApplyAI}
                  disabled={isProcessing}
                  className="w-full h-12 bg-gradient-to-tr from-indigo-500/10 to-emerald-500/10 border-indigo-500/20 rounded-xl flex items-center justify-center gap-2 hover:bg-white/5 transition-all group"
                >
                  <Wand2 className="w-4 h-4 text-indigo-400 group-hover:rotate-12 transition-transform" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Auto Enhance</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full h-12 bg-white/5 border-white/10 rounded-xl flex items-center justify-center gap-2 hover:bg-white/10"
                >
                  <Sliders className="w-4 h-4 text-slate-400" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Refine</span>
                </Button>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex gap-2">
              <Button 
                onClick={onClose}
                className="flex-1 bg-white text-black hover:bg-slate-200 font-black h-12 rounded-xl uppercase text-xs tracking-tight"
              >
                <Check className="w-4 h-4 mr-2" />
                Done
              </Button>
              <Button size="icon" variant="outline" className="h-12 w-12 rounded-xl bg-white/5 border-white/10">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AIEditor;