import React from 'react';
import { motion } from 'framer-motion';
import { Search, Bell, ShieldCheck, Award } from 'lucide-react';
import { WORLDS } from '../mockData';
import { WorldType } from '../types';

interface WorldHeaderProps {
  activeWorld: WorldType;
  onWorldChange: (world: WorldType) => void;
  onToggleCommandCenter: () => void;
  isCommandCenterOpen: boolean;
}

const WorldHeader: React.FC<WorldHeaderProps> = ({ 
  activeWorld, 
  onWorldChange, 
  onToggleCommandCenter,
  isCommandCenterOpen
}) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-[100] bg-gradient-to-b from-black/90 via-black/50 to-transparent pt-safe pb-4 backdrop-blur-[2px]">
      <div className="flex items-center justify-between px-4 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xl font-black text-white italic tracking-tighter">DAWN STYLE HEAVEN</span>
          <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={onToggleCommandCenter}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-500 ${
              isCommandCenterOpen 
                ? 'bg-indigo-600 border-indigo-400 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]' 
                : 'bg-white/10 hover:bg-white/20 backdrop-blur-xl border-white/20 text-white'
            }`}
          >
            {isCommandCenterOpen ? <Award className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4 text-indigo-400" />}
            <span className="text-[10px] font-black uppercase tracking-wider hidden xs:inline">
              {isCommandCenterOpen ? 'Exit Command' : 'Certify'}
            </span>
          </button>
          
          <button className="flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-xl w-9 h-9 rounded-full border border-white/20 text-white">
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isCommandCenterOpen && (
        <div className="flex items-center gap-3 px-4 overflow-x-auto no-scrollbar mask-fade-right">
          {WORLDS.map((world) => (
            <button
              key={world.id}
              onClick={() => onWorldChange(world.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${
                activeWorld === world.id 
                  ? `${world.color} text-white scale-105 shadow-xl` 
                  : 'bg-white/5 text-white/40 hover:text-white/60 backdrop-blur-md border border-white/5'
              }`}
            >
              {world.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorldHeader;