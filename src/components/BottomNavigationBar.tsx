import React from 'react';
import { Home, Users, Plus, MessageSquare, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BottomNavigationBarProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const BottomNavigationBar: React.FC<BottomNavigationBarProps> = ({ 
  activeTab = 'home', 
  onTabChange 
}) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'friends', label: 'Friends', icon: Users },
    { id: 'live', label: '', icon: Plus, isSpecial: true },
    { id: 'inbox', label: 'Inbox', icon: MessageSquare },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-white/10 px-2 pb-safe z-50">
      <div className="flex items-center justify-around h-16 max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          if (tab.isSpecial) {
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange?.(tab.id)}
                className="relative flex items-center justify-center group"
                aria-label="Add Content"
              >
                <div className="absolute inset-0 bg-cyan-400 rounded-lg -ml-[2px] mt-[1px] group-active:translate-x-[-1px]" />
                <div className="absolute inset-0 bg-red-500 rounded-lg ml-[2px] -mt-[1px] group-active:translate-x-[1px]" />
                <div className="relative bg-white text-black px-3 py-1 rounded-lg">
                  <Icon className="w-6 h-6 stroke-[3]" />
                </div>
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange?.(tab.id)}
              className={cn(
                "flex flex-col items-center justify-center space-y-1 w-16 transition-colors",
                isActive ? "text-white" : "text-white/50 hover:text-white/80"
              )}
            >
              <Icon className={cn("w-6 h-6", isActive && "stroke-[2.5]")} />
              <span className="text-[10px] font-medium uppercase tracking-tight">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigationBar;