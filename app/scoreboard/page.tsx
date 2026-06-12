"use client";

import React from 'react';
import DashboardLayout from '@/components/ui/DashboardLayout';

export default function ScoreboardPage() {
  return (
    <DashboardLayout>
      <main className="pt-28 pb-32 px-8 max-w-[1600px] mx-auto relative z-10">
        <div className="grid grid-cols-12 gap-8">
          {/* Hero / Timer Section */}
          <div className="col-span-12 space-y-8">
            <div className="bg-surface-container-low p-8 flex flex-col md:flex-row justify-between items-center gap-8">
              <div>
                <h1 className="font-headline text-5xl font-extrabold tracking-tighter text-white leading-none">THE ARENA</h1>
                <p className="text-secondary font-body mt-2 tracking-wide opacity-80 uppercase text-xs font-semibold">Current Round: Series A Funding</p>
              </div>
              <div className="flex flex-col items-center md:items-end">
                <span className="font-label text-xs text-secondary tracking-[0.3em] uppercase mb-1">Time Remaining</span>
                <div className="font-label text-6xl font-bold text-white tracking-tighter leading-none flex items-baseline gap-1">
                  <span>04</span><span className="text-outline-variant">:</span><span>22</span>
                </div>
              </div>
            </div>

            {/* Scoreboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {/* Team Card (Rank 1) */}
              <div className="group relative bg-surface-bright p-1 transition-all duration-500 hover:scale-[1.02]">
                <div className="bg-surface-container-high p-6 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-label text-[10px] text-primary tracking-widest uppercase opacity-60">Rank 01</span>
                      <h3 className="font-headline text-2xl font-bold text-white mt-1">Team C</h3>
                    </div>
                    <div className="w-8 h-8 bg-gradient-to-br from-white to-[#c4c7c5] flex items-center justify-center rounded-sm">
                      <span className="material-symbols-outlined text-on-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                    </div>
                  </div>
                  <div className="mt-12">
                    <span className="font-label text-[10px] text-secondary tracking-widest uppercase block mb-1">Balance</span>
                    <div className="font-label text-5xl font-bold text-white tracking-tighter italic">245</div>
                  </div>
                </div>
                <div className="absolute inset-0 border border-primary/20 pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              </div>

              {/* Team Card (Rank 2) */}
              <div className="group bg-surface-container-low p-6 h-full flex flex-col justify-between transition-all duration-500 hover:bg-surface-container-high">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-label text-[10px] text-secondary tracking-widest uppercase">Rank 02</span>
                    <h3 className="font-headline text-2xl font-bold text-white mt-1">Team A</h3>
                  </div>
                </div>
                <div className="mt-12">
                  <span className="font-label text-[10px] text-secondary tracking-widest uppercase block mb-1">Balance</span>
                  <div className="font-label text-5xl font-bold text-white tracking-tighter">180</div>
                </div>
              </div>

              {/* Team Card (Rank 3) */}
              <div className="group bg-surface-container-low p-6 h-full flex flex-col justify-between transition-all duration-500 hover:bg-surface-container-high">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-label text-[10px] text-secondary tracking-widest uppercase">Rank 03</span>
                    <h3 className="font-headline text-2xl font-bold text-white mt-1">Team F</h3>
                  </div>
                </div>
                <div className="mt-12">
                  <span className="font-label text-[10px] text-secondary tracking-widest uppercase block mb-1">Balance</span>
                  <div className="font-label text-5xl font-bold text-white tracking-tighter">140</div>
                </div>
              </div>

              {/* Team Card (Rank 4) */}
              <div className="group bg-surface-container-low p-6 h-full flex flex-col justify-between transition-all duration-500 hover:bg-surface-container-high">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-label text-[10px] text-secondary tracking-widest uppercase">Rank 04</span>
                    <h3 className="font-headline text-2xl font-bold text-white mt-1">Team E</h3>
                  </div>
                </div>
                <div className="mt-12">
                  <span className="font-label text-[10px] text-secondary tracking-widest uppercase block mb-1">Balance</span>
                  <div className="font-label text-5xl font-bold text-white tracking-tighter">115</div>
                </div>
              </div>

              {/* Team Card (Rank 5) */}
              <div className="group bg-surface-container-low p-6 h-full flex flex-col justify-between transition-all duration-500 hover:bg-surface-container-high">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-label text-[10px] text-secondary tracking-widest uppercase">Rank 05</span>
                    <h3 className="font-headline text-2xl font-bold text-white mt-1">Team B</h3>
                  </div>
                </div>
                <div className="mt-12">
                  <span className="font-label text-[10px] text-secondary tracking-widest uppercase block mb-1">Balance</span>
                  <div className="font-label text-5xl font-bold text-white tracking-tighter">100</div>
                </div>
              </div>

              {/* Team Card (Rank 6) */}
              <div className="group bg-surface-container-low p-6 h-full flex flex-col justify-between transition-all duration-500 hover:bg-surface-container-high">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-label text-[10px] text-secondary tracking-widest uppercase">Rank 06</span>
                    <h3 className="font-headline text-2xl font-bold text-white mt-1">Team D</h3>
                  </div>
                </div>
                <div className="mt-12">
                  <span className="font-label text-[10px] text-secondary tracking-widest uppercase block mb-1">Balance</span>
                  <div className="font-label text-5xl font-bold text-white tracking-tighter">85</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>      
      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-20">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-primary blur-[160px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-secondary blur-[120px] rounded-full"></div>
      </div>
    </DashboardLayout>
  );
}
