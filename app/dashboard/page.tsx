"use client";

import React from 'react';
import DashboardLayout from '@/components/ui/DashboardLayout';
import { useAppStore } from '@/lib/store';

export default function DashboardPage() {
  const { teams, activeTeamId } = useAppStore();
  const userTeam = teams.find(t => t.id === activeTeamId);
  const coins = userTeam ? userTeam.coins : 0;
  const teamName = userTeam ? userTeam.name : "VIEWER";

  return (
    <DashboardLayout>
      <main className="pt-24 pb-32 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h4 className="font-label text-secondary uppercase tracking-[0.3em] text-xs mb-2">Command Center</h4>
            <h1 className="font-headline font-extrabold text-5xl md:text-7xl tracking-tighter text-primary uppercase">{teamName}</h1>
          </div>
          <div className="bg-surface-container-high p-6 flex flex-col items-end min-w-[240px]">
            <span className="font-label text-secondary text-[10px] uppercase tracking-widest mb-1">Vault Liquidity</span>
            <div className="flex items-baseline gap-2">
              <span className="font-label text-5xl font-bold text-primary">{coins}</span>
              <span className="font-label text-secondary text-lg uppercase">Coins</span>
            </div>
          </div>
        </header>
        
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Live Feed / Status */}
          <section className="md:col-span-4 lg:col-span-3 bg-surface-container-low p-6 flex flex-col h-[500px]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-label text-sm font-bold uppercase tracking-widest text-primary">Live Floor</h3>
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            </div>
            <div className="flex-1 overflow-y-auto style={{ scrollbarWidth: 'none' }} space-y-4">
              <div className="p-4 bg-surface-container-highest border-l-2 border-primary">
                <p className="text-[10px] font-label text-secondary uppercase mb-1">02:45 PM • Outbid</p>
                <p className="text-sm font-medium text-white mb-2">Team Delta outbid you on <span className="text-primary">Stripe API Access</span></p>
                <button className="text-[10px] font-label text-primary uppercase border-b border-primary/20 hover:border-primary transition-all">Counter Bid</button>
              </div>
              <div className="p-4 bg-surface-container shadow-sm">
                <p className="text-[10px] font-label text-secondary uppercase mb-1">02:30 PM • Success</p>
                <p className="text-sm font-medium text-white">Won: <span className="text-primary">v0.dev AI Tool</span></p>
              </div>
              <div className="p-4 bg-surface-container shadow-sm">
                <p className="text-[10px] font-label text-secondary uppercase mb-1">02:12 PM • Event</p>
                <p className="text-sm font-medium text-[#c4c7c5]">Round 1: Problem Domains is now closed.</p>
              </div>
              <div className="p-4 bg-surface-container shadow-sm">
                <p className="text-[10px] font-label text-secondary uppercase mb-1">01:55 PM • Bid Placed</p>
                <p className="text-sm font-medium text-white">Your bid of 15 coins accepted for <span className="text-primary">Stripe API</span></p>
              </div>
            </div>
          </section>

          {/* Inventory / Assets */}
          <section className="md:col-span-8 lg:col-span-6 bg-surface p-0 flex flex-col gap-6">
            <div className="bg-surface-container-high p-8 flex-1">
              <h3 className="font-label text-sm font-bold uppercase tracking-widest text-primary mb-8">Acquired Assets</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-surface-container-lowest p-6 group hover:bg-surface-bright transition-all duration-300">
                  <div className="flex justify-between items-start mb-6">
                    <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
                    <span className="font-label text-[10px] text-primary border border-primary/20 px-2 py-0.5">ROUND 1</span>
                  </div>
                  <h4 className="font-headline font-bold text-lg text-white mb-1">Finance &amp; Money</h4>
                  <p className="text-xs text-secondary font-body">Problem Domain</p>
                </div>
                <div className="bg-surface-container-lowest p-6 group hover:bg-surface-bright transition-all duration-300">
                  <div className="flex justify-between items-start mb-6">
                    <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>deployed_code</span>
                    <span className="font-label text-[10px] text-primary border border-primary/20 px-2 py-0.5">ROUND 2</span>
                  </div>
                  <h4 className="font-headline font-bold text-lg text-white mb-1">v0.dev</h4>
                  <p className="text-xs text-secondary font-body">AI Tool Stack</p>
                </div>
              </div>
              <div className="mt-4 border-2 border-dashed border-outline-variant/30 h-32 flex flex-col items-center justify-center">
                <span className="material-symbols-outlined text-outline-variant mb-2">add_circle</span>
                <span className="font-label text-[10px] text-outline-variant uppercase tracking-widest">Awaiting Pitch Round</span>
              </div>
            </div>
          </section>

          {/* Strategy & Team */}
          <section className="md:col-span-12 lg:col-span-3 space-y-6">
            <div className="bg-surface-container-low p-6">
              <h3 className="font-label text-sm font-bold uppercase tracking-widest text-primary mb-4">Team Roster</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-sm bg-surface-container-highest flex items-center justify-center text-[10px] font-bold">JD</div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">John Dorsey</span>
                    <span className="text-[10px] text-secondary uppercase">Lead Architect</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-sm bg-surface-container-highest flex items-center justify-center text-[10px] font-bold">SM</div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Sarah Miller</span>
                    <span className="text-[10px] text-secondary uppercase">Finance Expert</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-white to-[#c4c7c5] p-6 text-on-primary">
              <h3 className="font-label text-[10px] font-bold uppercase tracking-widest mb-4">Auction Strategy</h3>
              <p className="text-xs leading-relaxed mb-6 opacity-80 font-medium">Focus on high-moat infrastructure. Keep 40 coins reserved for the Final Pitch multiplier.</p>
              <button className="w-full bg-on-primary text-white py-3 font-label text-[10px] font-bold uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all">
                Update Strategy
              </button>
            </div>
          </section>
        </div>
      </main>
    </DashboardLayout>
  );
}
