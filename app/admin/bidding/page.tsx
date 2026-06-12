"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/ui/DashboardLayout';
import { useAppStore } from '@/lib/store';

export default function AdminBiddingPage() {
  const { lots, bids, teams, addLot, removeLot, setLotStatus, startBidding, sellLot } = useAppStore();
  const [newTitle, setNewTitle] = useState('');
  const [newStartBid, setNewStartBid] = useState('');

  // The lot currently open for bidding
  const liveLot = lots.find(l => l.status === 'bidding');
  const liveLotBids = liveLot ? bids[liveLot.id] || [] : [];
  
  // Sort bids descending to get the highest bid
  const sortedBids = [...liveLotBids].sort((a, b) => b.amount - a.amount);
  const highestBid = sortedBids.length > 0 ? sortedBids[0] : null;
  const highestTeam = highestBid ? teams.find(t => t.id === highestBid.teamId) : null;

  const handleAddLot = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle && newStartBid) {
      addLot(newTitle, parseInt(newStartBid, 10));
      setNewTitle('');
      setNewStartBid('');
    }
  };

  const handleSell = () => {
    if (liveLot && highestBid) {
      sellLot(liveLot.id, highestBid.teamId, highestBid.amount);
    }
  };

  return (
    <DashboardLayout>
      <main className="pt-28 pb-32 px-8 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Management & Queue */}
        <section className="lg:col-span-7 space-y-8">
          <header className="space-y-2">
            <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-white">BIDDING CONTROL</h1>
            <p className="text-secondary font-body">Manage problem statements and launch live bidding rounds.</p>
          </header>

          <div className="bg-surface-container-high p-8 flex flex-col gap-8 shadow-2xl relative">
            <div>
              <h2 className="font-label text-xs tracking-[0.2em] text-outline uppercase mb-4 block">1. Add Problem Statement</h2>
              <form onSubmit={handleAddLot} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input 
                  type="text" 
                  value={newTitle} 
                  onChange={e => setNewTitle(e.target.value)} 
                  placeholder="Statement Title" 
                  className="md:col-span-2 w-full bg-surface-container-low border-none text-white font-body py-3 px-4 focus:ring-1 focus:ring-primary placeholder:text-outline-variant outline-none" 
                  required 
                />
                <input 
                  type="number" 
                  value={newStartBid} 
                  onChange={e => setNewStartBid(e.target.value)} 
                  placeholder="Start Bid Value" 
                  className="w-full bg-surface-container-low border-none text-white font-body py-3 px-4 focus:ring-1 focus:ring-primary placeholder:text-outline-variant outline-none" 
                  required 
                />
                <button type="submit" className="md:col-span-3 w-full bg-surface-container-lowest text-primary border border-outline-variant/30 font-headline font-bold py-3 hover:bg-primary hover:text-black transition-colors rounded-sm uppercase tracking-widest text-xs">
                  Upload Problem Statement
                </button>
              </form>
            </div>
            
            <hr className="border-white/10" />

            <div>
              <h2 className="font-label text-xs tracking-[0.2em] text-outline uppercase mb-4 block">2. Statement Management</h2>
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#404040 #141414' }}>
                {lots.map(lot => (
                  <div key={lot.id} className={`p-4 border-l-4 group flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all
                    ${lot.status === 'bidding' ? 'border-primary bg-primary/10' : 
                      lot.status === 'active' ? 'border-secondary bg-surface-container-low' : 
                      lot.status === 'sold' ? 'border-green-500 bg-surface-container-lowest opacity-50' :
                      'border-outline-variant bg-surface-container-lowest opacity-80'}`}
                  >
                    <div>
                      <h4 className="font-headline font-bold text-white text-lg">{lot.title}</h4>
                      <div className="flex gap-4 text-xs font-label uppercase tracking-widest mt-1">
                        <span className="text-secondary">Start: {lot.startBid}c</span>
                        <span className={{
                          'hidden': 'text-outline',
                          'active': 'text-secondary font-bold',
                          'bidding': 'text-primary font-bold animate-pulse',
                          'sold': 'text-green-500 font-bold'
                        }[lot.status]}>
                          Status: {lot.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                       {/* Activation Toggles */}
                       {lot.status === 'hidden' && (
                         <button onClick={() => setLotStatus(lot.id, 'active')} className="text-[10px] bg-secondary/20 hover:bg-secondary/40 text-white font-bold py-2 px-3 uppercase tracking-widest rounded-sm transition-colors">
                           Activate
                         </button>
                       )}
                       {lot.status === 'active' && (
                         <button onClick={() => setLotStatus(lot.id, 'hidden')} className="text-[10px] border border-outline-variant hover:border-secondary text-secondary py-2 px-3 uppercase tracking-widest rounded-sm transition-colors">
                           Deactivate
                         </button>
                       )}
                       
                       {/* Launch Auction / Remove */}
                       {lot.status === 'active' && (
                         <button onClick={() => startBidding(lot.id)} className="text-[10px] bg-primary hover:brightness-110 text-on-primary font-bold py-2 px-3 uppercase tracking-widest rounded-sm transition-colors flex items-center gap-1">
                           <span className="material-symbols-outlined text-[14px]">play_arrow</span> Start Bidding
                         </button>
                       )}
                       
                       {(lot.status === 'hidden' || lot.status === 'sold') && (
                         <button onClick={() => removeLot(lot.id)} className="text-[10px] hover:text-error text-outline py-2 px-2 uppercase tracking-widest transition-colors" title="Delete">
                           <span className="material-symbols-outlined text-[16px]">delete</span>
                         </button>
                       )}
                    </div>
                  </div>
                ))}
                
                {lots.length === 0 && (
                  <p className="text-xs text-outline font-label uppercase tracking-widest text-center py-8">No statements uploaded yet.</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Live Audience Control */}
        <aside className="lg:col-span-5 space-y-6">
           <div className="bg-surface-container-high p-8 flex flex-col items-center justify-center min-h-[500px] border border-white/5 relative overflow-hidden">
             {liveLot ? (
               <>
                 <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0"></div>
                 <div className="relative z-10 w-full text-center flex flex-col items-center h-full">
                    <span className="w-3 h-3 bg-primary rounded-full animate-pulse mb-6 shadow-[0_0_15px_rgba(200,198,202,0.8)]"></span>
                    <h3 className="font-label text-xs uppercase tracking-[0.4em] text-secondary mb-4">LIVE ON FLOOR</h3>
                    <h2 className="font-headline font-extrabold text-3xl text-white mb-2">{liveLot.title}</h2>
                    <p className="font-label text-xs text-outline tracking-widest uppercase mb-12">Starting Bid: {liveLot.startBid}c</p>

                    <div className="flex-1 w-full bg-surface-container-lowest p-6 flex flex-col justify-center border border-white/5 mb-8">
                      <span className="font-label text-[10px] uppercase tracking-widest text-secondary mb-2 block">Current Highest Bid</span>
                      {highestBid ? (
                        <>
                          <div className="flex items-baseline justify-center gap-2 mb-2">
                             <span className="font-label text-6xl font-bold text-white tracking-tighter">{highestBid.amount}</span>
                             <span className="font-label text-secondary uppercase text-sm">Coins</span>
                          </div>
                          <p className="text-primary font-bold text-sm bg-primary/10 px-4 py-1 inline-block uppercase tracking-widest">{highestTeam?.name}</p>
                        </>
                      ) : (
                        <p className="font-label text-lg font-bold text-outline italic">No bids placed</p>
                      )}
                    </div>
                    
                    <div className="w-full grid grid-cols-2 gap-4">
                      <button onClick={() => setLotStatus(liveLot.id, 'active')} className="border border-outline-variant hover:bg-surface-container-low text-secondary font-headline font-bold py-4 uppercase tracking-widest text-xs transition-colors rounded-sm">
                        Cancel Pitch
                      </button>
                      <button 
                         onClick={handleSell}
                         disabled={!highestBid}
                         className={`font-headline font-extrabold py-4 uppercase tracking-widest text-xs transition-transform rounded-sm flex items-center justify-center gap-2
                           ${highestBid ? 'bg-gradient-to-br from-white to-[#c4c7c5] text-on-primary hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]' : 'bg-surface-container-low text-outline cursor-not-allowed'}`}
                      >
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>gavel</span> 
                        Sell Statement
                      </button>
                    </div>
                 </div>
               </>
             ) : (
               <div className="text-center opacity-50 relative z-10 flex flex-col items-center">
                 <span className="material-symbols-outlined text-6xl text-outline mb-4">hourglass_empty</span>
                 <p className="font-label text-sm uppercase tracking-[0.2em] text-secondary">AWAITING LIVE START</p>
                 <p className="text-xs text-outline mt-2 max-w-[250px] leading-relaxed">Activate and Select 'Start Bidding' on a problem statement configuration to initiate floor action.</p>
               </div>
             )}
           </div>
        </aside>

      </main>
    </DashboardLayout>
  );
}
