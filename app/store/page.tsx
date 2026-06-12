"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/ui/DashboardLayout';
import { useAppStore } from '@/lib/store';

export default function StorePage() {
  const { storeItems, teams, activeTeamId, purchaseStoreItem, isAdmin } = useAppStore();
  
  const userTeam = teams.find(t => t.id === activeTeamId);
  const coins = userTeam ? userTeam.coins : 0;

  const [notification, setNotification] = useState('');

  const handlePurchase = (itemId: string) => {
    if (isAdmin) {
      setNotification('Admins cannot purchase items.');
      setTimeout(() => setNotification(''), 3000);
      return;
    }
    if (!activeTeamId) return;

    const success = purchaseStoreItem(itemId, activeTeamId);
    if (!success) {
      setNotification('Insufficient funds or invalid transaction.');
    } else {
      setNotification('Component successfully acquired!');
    }
    setTimeout(() => setNotification(''), 3000);
  };

  return (
    <DashboardLayout>
      <main className="pt-24 pb-32 relative">
        {notification && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-primary text-on-primary font-headline font-bold uppercase tracking-widest px-8 py-3 z-50 animate-in fade-in slide-in-from-top-4 shadow-2xl">
            {notification}
          </div>
        )}
        <div className="max-w-[1600px] mx-auto px-4 md:px-12 py-12">
          {/* Header */}
          <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-white/40 mb-[-8px]">
                <div className="h-px w-12 bg-white/40"></div>
                <span className="text-[10px] font-label uppercase tracking-[0.3em]">Sterling Infrastructure</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-white uppercase italic">Tool Shop</h1>
              <p className="text-secondary max-w-md text-sm leading-relaxed font-medium">Equip your team with state-of-the-art AI infrastructure. All assets are permanent to the prestige alpha vault.</p>
            </div>
            
            {!isAdmin && userTeam && (
              <div className="text-right p-6 bg-surface-container/50 border border-white/5 rounded-sm min-w-[240px]">
                <p className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary mb-2">Available Balance</p>
                <div className="flex items-center justify-end gap-3 text-white">
                  <span className="font-label text-5xl font-bold tracking-tighter">{coins}</span>
                  <span className="material-symbols-outlined text-4xl opacity-50" style={{ fontVariationSettings: "'FILL' 1" }}>monetization_on</span>
                </div>
              </div>
            )}
            {isAdmin && (
              <div className="text-right p-6 bg-surface-container/50 border border-white/5 rounded-sm min-w-[240px]">
                 <p className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary mb-2">Admin Mode</p>
                 <span className="font-label text-xl font-bold tracking-tighter text-primary">READ ONLY</span>
              </div>
            )}
          </header>

          <div className="grid grid-cols-12 gap-8">
            {/* Tool Grid */}
            <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {storeItems.map(item => {
                 const canAfford = coins >= item.price;
                 return (
                  <div key={item.id} className="bg-surface-container p-8 border border-white/5 flex flex-col justify-between hover:border-white hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] transition-all duration-500 group min-h-[340px] rounded-sm">
                    <div>
                      <div className="flex justify-between items-start mb-8">
                        <div className="w-14 h-14 bg-gradient-to-br from-[#282828] to-[#141414] border border-white/10 flex items-center justify-center group-hover:border-white/40 transition-colors">
                          <span className="material-symbols-outlined text-3xl text-white">{item.icon}</span>
                        </div>
                        <span className="text-[9px] font-label font-bold text-secondary border border-white/5 px-3 py-1 uppercase tracking-[0.2em] group-hover:text-white transition-colors">Component</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:translate-x-1 transition-transform">{item.name}</h3>
                      <p className="text-secondary text-sm leading-relaxed font-medium">{item.description}</p>
                    </div>
                    <div className="flex items-end justify-between pt-8 mt-auto border-t border-white/5 relative">
                      <div>
                        <p className="font-label text-[10px] text-secondary tracking-widest uppercase mb-1">Acquisition Cost</p>
                        <p className={`text-2xl font-bold tracking-tighter ${!isAdmin && !canAfford ? 'text-error' : 'text-white'}`}>
                           {item.price} <span className="text-xs font-label opacity-50">VC</span>
                        </p>
                      </div>
                      <button 
                        onClick={() => handlePurchase(item.id)}
                        disabled={isAdmin || (!isAdmin && !canAfford)}
                        className={`px-10 py-3 font-black text-[10px] uppercase tracking-[0.2em] transition-all 
                          ${isAdmin || !canAfford 
                            ? 'bg-surface-container-lowest text-outline cursor-not-allowed border border-white/5' 
                            : 'bg-white text-black hover:scale-105'}`}
                      >
                        {isAdmin ? 'Locked' : canAfford ? 'Purchase' : 'Need Funds'}
                      </button>
                    </div>
                  </div>
                 );
              })}

            </div>
          </div>

          {/* Promotion Banner */}
          <section className="mt-20 border border-white/10 relative group overflow-hidden rounded-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-[#282828] to-[#141414] opacity-90"></div>
            <div className="relative z-10 p-8 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 text-white mb-4">
                  <span className="material-symbols-outlined">auto_awesome</span>
                  <span className="text-xs font-black uppercase tracking-[0.4em] opacity-60">Elite Protocol Elevation</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 tracking-tighter uppercase italic">Prestige Upgrade Available</h2>
                <p className="text-secondary text-sm md:text-lg leading-relaxed mb-10">Unlock the Enterprise Sandbox tier and gain access to custom fine-tuned models and 100k bonus VentureCoins. Limited to top 1% teams.</p>
                <button className="bg-gradient-to-br from-white to-[#c4c7c5] text-black px-8 md:px-12 py-5 font-black uppercase text-xs tracking-[0.3em] hover:scale-105 transition-all shadow-[0_20px_40px_-10px_rgba(255,255,255,0.1)]">Claim Vault Access</button>
              </div>
              <div className="w-full md:w-1/3 aspect-video relative group-hover:scale-105 transition-transform duration-700">
                <img alt="Abstract metallic structures" className="object-cover h-full w-full grayscale opacity-40 mix-blend-screen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWPyxGh0a6iLOvM8BGNzmEtQLzADGTXyP4uwY20W3HH6bXLqJ2rtfvJdUP5zLw-qGSFlgKH5-OSdR08eFcZii5k6ymHTxueC2cM1fMdlFkBKWtJAr6u5DsdxBfHmdSuiDSHsx7RcKHP3sqVOy89ZhB5Ohq2tB5NSTY0XetLM8upg4FgwmkJKm8uXG5UO-ir_g9MwP9CRlM0ulLNpQi3lsxsWRDYh0lYQngrgFJWsH_TqI4zobj13Jg-spIJ8hx9iXHTElCBp_JknXs" />
                <div className="absolute inset-0 border border-white/20 m-4"></div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </DashboardLayout>
  );
}
