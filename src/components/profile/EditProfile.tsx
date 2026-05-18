import React, { useState } from 'react';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { UserProfile } from '@/types';
import { toast } from 'sonner';
import { ShieldAlert, Info, Check, X } from 'lucide-react';

interface EditProfileProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUpdate: (user: UserProfile) => void;
}

const EditProfile: React.FC<EditProfileProps> = ({ isOpen, onClose, user, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    username: user.username,
    bio: user.bio,
    links: user.links.join(', ')
  });

  // Calculate if fields are editable based on time restrictions
  const canChangeName = () => {
    const lastChanged = new Date(user.lastChangedName).getTime();
    const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000;
    return Date.now() - lastChanged > sevenDaysInMs;
  };

  const canChangeUsername = () => {
    const lastChanged = new Date(user.lastChangedUsername).getTime();
    const thirtyDaysInMs = 30 * 24 * 60 * 60 * 1000;
    return Date.now() - lastChanged > thirtyDaysInMs;
  };

  const getDaysRemaining = (lastDate: string, limitDays: number) => {
    const lastChanged = new Date(lastDate).getTime();
    const limitInMs = limitDays * 24 * 60 * 60 * 1000;
    const remaining = limitInMs - (Date.now() - lastChanged);
    return Math.ceil(remaining / (24 * 60 * 60 * 1000));
  };

  const handleSave = () => {
    const updatedUser: UserProfile = {
      ...user,
      name: formData.name,
      username: formData.username,
      bio: formData.bio,
      links: formData.links.split(',').map(l => l.trim()).filter(l => l !== ''),
      lastChangedName: formData.name !== user.name ? new Date().toISOString() : user.lastChangedName,
      lastChangedUsername: formData.username !== user.username ? new Date().toISOString() : user.lastChangedUsername,
    };

    onUpdate(updatedUser);
    toast.success('Profile updated successfully!', {
      description: 'Changes have been synchronized with your DALA profile.',
      icon: <Check className="w-4 h-4 text-emerald-500" />
    });
    onClose();
  };

  return (
    <Drawer open={isOpen} onOpenChange={onClose}>
      <DrawerContent className="bg-slate-950 border-white/10 text-white max-h-[90vh]">
        <div className="max-w-md mx-auto w-full px-6 pb-12 overflow-y-auto no-scrollbar">
          <DrawerHeader className="px-0">
            <DrawerTitle className="text-2xl font-black italic tracking-tighter uppercase">Edit Profile</DrawerTitle>
            <DrawerDescription className="text-slate-400 font-medium">
              Update your presence in the Dawn Style Heaven.
            </DrawerDescription>
          </DrawerHeader>

          <div className="space-y-6 mt-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Display Name</Label>
                {!canChangeName() && (
                  <Badge variant="outline" className="text-[8px] bg-red-500/10 text-red-400 border-red-500/20">
                    Locked for {getDaysRemaining(user.lastChangedName, 7)} days
                  </Badge>
                )}
              </div>
              <div className="relative">
                <Input 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  disabled={!canChangeName()}
                  className="bg-white/5 border-white/10 h-12 rounded-xl focus:ring-indigo-500/50 disabled:opacity-50"
                />
                {!canChangeName() && <ShieldAlert className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500/50" />}
              </div>
              <p className="text-[9px] text-slate-500 font-medium flex items-center gap-1">
                <Info className="w-3 h-3" />
                Visible to everyone. Changeable every 7 days.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Username</Label>
                {!canChangeUsername() && (
                  <Badge variant="outline" className="text-[8px] bg-red-500/10 text-red-400 border-red-500/20">
                    Locked for {getDaysRemaining(user.lastChangedUsername, 30)} days
                  </Badge>
                )}
              </div>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold">@</div>
                <Input 
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value.toLowerCase().replace(/\s/g, '')})}
                  disabled={!canChangeUsername()}
                  className="bg-white/5 border-white/10 h-12 rounded-xl pl-8 focus:ring-indigo-500/50 disabled:opacity-50"
                />
                {!canChangeUsername() && <ShieldAlert className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500/50" />}
              </div>
              <p className="text-[9px] text-slate-500 font-medium flex items-center gap-1">
                <Info className="w-3 h-3" />
                Unique identifier. Changeable every 30 days.
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Bio</Label>
              <Textarea 
                value={formData.bio}
                onChange={(e) => setFormData({...formData, bio: e.target.value})}
                placeholder="Tell the world about your style..."
                className="bg-white/5 border-white/10 min-h-[100px] rounded-xl focus:ring-indigo-500/50 resize-none"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Links (comma separated)</Label>
              <Input 
                value={formData.links}
                onChange={(e) => setFormData({...formData, links: e.target.value})}
                placeholder="https://dawn.style, https://yourshop.com"
                className="bg-white/5 border-white/10 h-12 rounded-xl focus:ring-indigo-500/50"
              />
            </div>
          </div>

          <DrawerFooter className="px-0 pt-8 gap-3">
            <Button 
              onClick={handleSave}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black h-12 rounded-xl uppercase text-xs tracking-widest"
            >
              Save Changes
            </Button>
            <DrawerClose asChild>
              <Button variant="ghost" className="w-full text-slate-500 hover:text-white font-bold text-xs uppercase">
                Cancel
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

// Internal Badge component if not imported
const Badge = ({ children, className, variant }: any) => (
  <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${className}`}>
    {children}
  </span>
);

export default EditProfile;