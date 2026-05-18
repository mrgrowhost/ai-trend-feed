import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Wallet, ArrowDownRight, ArrowUpRight, ShieldCheck, History, CreditCard, QrCode } from 'lucide-react';
import { WalletState, Transaction } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

interface WalletDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: WalletState;
}

const WalletDrawer: React.FC<WalletDrawerProps> = ({ isOpen, onClose, wallet }) => {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh] rounded-t-3xl bg-slate-950 border-white/10 p-0 text-white overflow-hidden flex flex-col">
        <div className="p-6 bg-gradient-to-br from-indigo-900/40 via-slate-950 to-slate-950">
          <SheetHeader className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <SheetTitle className="text-white text-2xl font-black">Digital Wallet</SheetTitle>
                <SheetDescription className="text-indigo-300">Unified world ecosystem payments</SheetDescription>
              </div>
              <div className="p-2 bg-indigo-500/20 rounded-xl">
                <ShieldCheck className="w-6 h-6 text-indigo-400" />
              </div>
            </div>
          </SheetHeader>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <div className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-1">Available Balance</div>
              <div className="text-3xl font-black text-white">${wallet.balance.toFixed(2)}</div>
            </div>
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-4">
              <div className="text-[10px] text-emerald-400/60 font-bold uppercase tracking-widest mb-1 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Escrow Locked
              </div>
              <div className="text-3xl font-black text-emerald-400">${wallet.escrow.toFixed(2)}</div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button className="flex-1 bg-white text-black hover:bg-white/90 font-bold py-6 rounded-2xl">
              <ArrowDownRight className="mr-2 w-5 h-5" /> Deposit
            </Button>
            <Button className="flex-1 bg-white/10 hover:bg-white/20 text-white font-bold py-6 rounded-2xl">
              <QrCode className="mr-2 w-5 h-5" /> Receive
            </Button>
          </div>
        </div>

        <div className="flex-1 px-6 pb-10">
          <div className="flex items-center justify-between py-4 border-b border-white/5">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-white/40" />
              <span className="text-sm font-bold text-white/60">Recent Activity</span>
            </div>
            <button className="text-xs text-indigo-400 font-bold">View All</button>
          </div>

          <ScrollArea className="h-full">
            <div className="flex flex-col gap-4 py-4">
              {wallet.transactions.length === 0 ? (
                <div className="text-center py-20 text-white/20 italic">No transactions yet</div>
              ) : (
                wallet.transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-xl ${tx.type === 'in' ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
                        {tx.type === 'in' ? (
                          <ArrowDownRight className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <ArrowUpRight className="w-5 h-5 text-red-400" />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-bold">{tx.description}</div>
                        <div className="text-[10px] text-white/40">{tx.date}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-black ${tx.type === 'in' ? 'text-emerald-400' : 'text-white'}`}>
                        {tx.type === 'in' ? '+' : '-'}${tx.amount.toFixed(2)}
                      </div>
                      <Badge variant="outline" className="text-[8px] h-4 mt-1 border-white/10 text-white/40">
                        {tx.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default WalletDrawer;