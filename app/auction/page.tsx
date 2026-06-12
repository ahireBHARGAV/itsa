"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/ui/DashboardLayout';
import { useAppStore } from '@/lib/store';

export default function AuctionPage() {
  const { lots, bids, teams, activeTeamId, placeBid, isAdmin } = useAppStore();

  const activeLots = lots.filter(l => l.status === 'active');
  const liveLot = lots.find(l => l.status === 'bidding');
  
  const liveBids = liveLot ? bids[liveLot.id] || [] : [];
  const sortedBids = [...liveBids].sort((a, b) => b.amount - a.amount);
  
  const highestBid = sortedBids.length > 0 ? sortedBids[0] : null;
  const highestTeam = highestBid ? teams.find(t => t.id === highestBid.teamId) : null;
  
  const currentMax = highestBid ? highestBid.amount : (liveLot ? liveLot.startBid - 5 : 0);
  const nextRequiredBid = currentMax + 5;
  const userTeam = teams.find(t => t.id === activeTeamId);

  const [notification, setNotification] = useState('');

  const handlePlaceBid = () => {
    if (isAdmin || !activeTeamId) {
      setNotification('Only authenticated teams can place bids.');
      return;
    }
    
    if (liveLot) {
      const success = placeBid(liveLot.id, activeTeamId, nextRequiredBid);
      if (!success) {
        if (userTeam && userTeam.coins < nextRequiredBid) {
           setNotification('Insufficient Coins!');
        } else {
           setNotification('Bid rejected. Refreshing state...');
        }
      } else {
        setNotification('Bid successfully placed!');
        setTimeout(() => setNotification(''), 3000);
      }
    }
  };

  return (
    <DashboardLayout>
      <main className="pt-24 pb-32 px-4 md:px-8 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar: Upcoming Items */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="p-6 bg-surface-container-low rounded-sm">
            <h3 className="font-label text-xs uppercase tracking-[0.2em] text-secondary mb-6">Upcoming Queue</h3>
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#404040 #141414' }}>
              {activeLots.map((lot, idx) => (
                <div key={lot.id} className="group p-4 bg-surface-container-lowest hover:bg-surface-container-high transition-all cursor-default border-l-2 border-transparent hover:border-primary">
                  <p className="text-[10px] font-label text-outline uppercase tracking-widest mb-1">Lot #{String(idx + 1).padStart(3, '0')}</p>
                  <h4 className="font-headline font-bold text-sm text-on-surface">{lot.title}</h4>
                  <div className="mt-2 flex justify-between items-center">
                    <span className="text-xs font-label text-secondary">Start: {lot.startBid}c</span>
                    <span className="material-symbols-outlined text-xs text-outline">lock</span>
                  </div>
                </div>
              ))}
              {activeLots.length === 0 && (
                <p className="text-xs text-outline font-label uppercase tracking-widest text-center py-4">Queue is empty.</p>
              )}
            </div>
          </div>

          {/* Recent Activity Ticker */}
          <div className="p-6 bg-surface-container-low rounded-sm min-h-[150px]">
             <h3 className="font-label text-xs uppercase tracking-[0.2em] text-secondary mb-4">Live Floor Book</h3>
             <div className="space-y-3">
               {sortedBids.slice(0, 5).map((bid, i) => {
                 const t = teams.find(team => team.id === bid.teamId);
                 const isLatest = i === 0;
                 return (
                   <div key={bid.timestamp} className="flex items-center gap-3 text-xs">
                     <div className={`w-1.5 h-1.5 rounded-full ${isLatest ? 'bg-primary animate-pulse' : 'bg-outline-variant'}`}></div>
                     <span className={`font-bold ${isLatest ? 'text-white' : 'text-secondary'}`}>{t?.name || 'Unknown'}</span>
                     <span className="text-outline">bid {bid.amount} coins</span>
                   </div>
                 );
               })}
               {sortedBids.length === 0 && (
                 <p className="text-xs text-outline italic">Awaiting floor opening sequence...</p>
               )}
             </div>
          </div>
        </aside>

        {/* Central Bidding Canvas */}
        <section className="lg:col-span-9 flex flex-col gap-8">
           {liveLot ? (
             <>
                <div className="relative overflow-hidden bg-surface-container-high p-1 lg:p-12 min-h-[500px] flex items-center justify-center transition-all duration-700">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.05)_0%,_transparent_70%)]"></div>
                  
                  <div className="relative z-10 w-full max-w-2xl bg-surface-bright p-8 lg:p-12 shadow-[0_48px_100px_-24px_rgba(0,0,0,0.6)] border-t border-white/10 flex flex-col items-center text-center">
                    <span className="font-label text-xs uppercase tracking-[0.4em] text-secondary mb-4 flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
                       Now Auctioning
                    </span>
                    <h1 className="font-headline font-extrabold text-4xl lg:text-5xl tracking-tight text-white mb-4">{liveLot.title}</h1>
                    <p className="text-secondary max-w-md mx-auto mb-12 font-body">Exclusive acquisition rights to {liveLot.title.toLowerCase()} configurations. Prepare your capital allocation for secure checkout.</p>
                    
                    <div className="grid grid-cols-2 gap-12 w-full max-w-sm">
                      <div className="text-center">
                        <p className="font-label text-[10px] uppercase tracking-widest text-outline mb-1">Starting Price</p>
                        <p className="font-label text-2xl font-bold text-white">{liveLot.startBid} Coins</p>
                      </div>
                      <div className="text-center">
                        <p className="font-label text-[10px] uppercase tracking-widest text-outline mb-1">Lot Status</p>
                        <p className="font-label text-2xl font-bold text-primary">Live</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bidding Controls Dashboard */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 bg-surface-container-low p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex flex-col items-center md:items-start">
                      <span className="font-label text-xs uppercase tracking-widest text-outline mb-2">Current Highest Bid</span>
                      <div className="flex items-baseline gap-4">
                        <span className="font-label text-6xl font-bold text-white tracking-tighter transition-all">
                           {highestBid ? highestBid.amount : liveLot.startBid}
                        </span>
                        <span className="font-label text-xl text-secondary uppercase tracking-widest">Coins</span>
                      </div>
                      <p className="mt-4 flex items-center gap-2">
                         {highestTeam ? (
                            <>
                              <span className="font-headline font-bold text-white">{highestTeam.name}</span>
                              <span className="text-outline text-sm">is currently leading</span>
                            </>
                         ) : (
                            <span className="text-outline text-sm italic">Floor is open to starting bids</span>
                         )}
                      </p>
                    </div>
                  </div>

                  <div className="bg-surface-container-high p-8 flex flex-col items-stretch justify-center gap-4 relative">
                    {notification && (
                      <div className="absolute top-2 left-0 w-full text-center text-[10px] text-primary font-bold uppercase tracking-widest">
                         {notification}
                      </div>
                    )}
                    <div className="flex items-center justify-between px-2">
                      <span className="text-xs font-label text-secondary uppercase">Quick Increment</span>
                      <span className="text-xs font-bold text-white">+5 Coins</span>
                    </div>
                    <button 
                       onClick={handlePlaceBid}
                       disabled={isAdmin || !activeTeamId || (userTeam && userTeam.coins < nextRequiredBid)}
                       className={`font-headline font-extrabold py-5 px-8 rounded-sm transition-all duration-300 uppercase tracking-widest text-sm flex items-center justify-center gap-3
                         ${isAdmin || !activeTeamId || (userTeam && userTeam.coins < nextRequiredBid) ? 
                           'bg-surface-container-lowest text-outline cursor-not-allowed border border-outline-variant/10' : 
                           'bg-gradient-to-br from-white to-[#c4c7c5] text-on-primary hover:scale-[1.02] active:scale-95 shadow-[0_12px_24px_-8px_rgba(255,255,255,0.3)]'}`}
                    >
                      Place Bid
                      <span className="material-symbols-outlined">trending_up</span>
                    </button>
                    <p className="text-[10px] text-center text-outline uppercase tracking-tighter">
                       Next required bid: {nextRequiredBid} Coins
                    </p>
                  </div>
                </div>
             </>
           ) : (
             <div className="relative overflow-hidden bg-surface-container-high p-12 min-h-[600px] flex flex-col items-center justify-center text-center">
                 <span className="material-symbols-outlined text-6xl text-outline mb-6">hourglass_empty</span>
                 <h2 className="font-headline font-extrabold text-3xl text-white mb-4">Floor Floor Standby</h2>
                 <p className="text-secondary font-body max-w-sm">The administrative authority has not launched a live problem statement block yet. Please standby for the live signal.</p>
             </div>
           )}
        </section>
      </main>
    </DashboardLayout>
  );
}
