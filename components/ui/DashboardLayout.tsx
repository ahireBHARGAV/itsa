"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/lib/store';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = useAppStore(state => state.isAdmin);

  return (
    <div className="bg-background text-on-background font-body selection:bg-primary selection:text-on-primary">
      {/* TopNavBar */}
      <nav className="bg-[#121416] dark:bg-[#121416] flex justify-between items-center w-full px-4 md:px-8 h-20 max-w-full docked full-width top-0 z-50">
        <div className="flex items-center gap-8">
          <span className="text-2xl font-black tracking-tighter text-white uppercase font-headline">VentureBid</span>
          <div className="hidden md:flex gap-6 items-center">
            {!isAdmin && (
              <>
                <Link 
                  href="/scoreboard" 
                  className={`${pathname === '/scoreboard' ? 'text-white border-b-2 border-white pb-1' : 'text-[#c4c7c5] hover:text-white transition-colors'} font-headline font-bold tracking-tight`}
                >
                  Scoreboard
                </Link>
                <Link 
                  href="/auction" 
                  className={`${pathname === '/auction' ? 'text-white border-b-2 border-white pb-1' : 'text-[#c4c7c5] hover:text-white transition-colors'} font-headline font-bold tracking-tight`}
                >
                  Auction
                </Link>
              </>
            )}
            {isAdmin && (
              <>
                <Link 
                  href="/admin" 
                  className={`${pathname === '/admin' ? 'text-white border-b-2 border-white pb-1' : 'text-[#c4c7c5] hover:text-white transition-colors'} font-headline font-bold tracking-tight`}
                >
                  Admin
                </Link>
                <Link 
                  href="/admin/bidding" 
                  className={`${pathname === '/admin/bidding' ? 'text-white border-b-2 border-white pb-1' : 'text-[#c4c7c5] hover:text-white transition-colors'} font-headline font-bold tracking-tight`}
                >
                  Bidding
                </Link>
              </>
            )}
            {!isAdmin && (
              <Link 
                href="/dashboard" 
                className={`${pathname === '/dashboard' ? 'text-white border-b-2 border-white pb-1' : 'text-[#c4c7c5] hover:text-white transition-colors'} font-headline font-bold tracking-tight`}
              >
                My Team
              </Link>
            )}
            <Link 
              href="/store" 
              className={`${pathname === '/store' ? 'text-white border-b-2 border-white pb-1' : 'text-[#c4c7c5] hover:text-white transition-colors'} font-headline font-bold tracking-tight`}
            >
              Store
            </Link>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-label uppercase tracking-widest text-secondary">Live Status: Active</span>
            <span className="text-white font-label font-bold">100 Coins</span>
          </div>
          <div className="flex gap-4">
            <button className="hover:bg-[#282a2c] transition-all duration-300 p-2 rounded-sm scale-95 active:scale-90 duration-200">
              <span className="material-symbols-outlined text-white">notifications</span>
            </button>
            <button className="hover:bg-[#282a2c] transition-all duration-300 p-2 rounded-sm scale-95 active:scale-90 duration-200">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>account_circle</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Page Content */}
      <div className="min-h-screen relative overflow-hidden">
        {!isAdmin && (
           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0 pointer-events-none"></div>
        )}
        <div className="relative z-10 h-full w-full">
          {children}
        </div>
      </div>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-center items-center gap-12 pb-safe bg-[#0c0e10] dark:bg-[#0c0e10] h-16 z-50 shadow-[0_-4px_24px_rgba(196,199,197,0.05)]">
        <div className="flex flex-col items-center justify-center text-white bg-[#282a2c] rounded-sm px-6 py-1 cubic-bezier(0.2,0,0,1) transform duration-500 hover:text-[#c4c7c5] cursor-pointer">
          <span className="material-symbols-outlined mb-1">timer</span>
          <span className="font-['Space_Grotesk'] uppercase tracking-widest text-[10px]">Round 1</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[#474747] px-6 py-1 cubic-bezier(0.2,0,0,1) transform duration-500 hover:text-[#c4c7c5] cursor-pointer">
          <span className="material-symbols-outlined mb-1">architecture</span>
          <span className="font-['Space_Grotesk'] uppercase tracking-widest text-[10px]">Build Round</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[#474747] px-6 py-1 cubic-bezier(0.2,0,0,1) transform duration-500 hover:text-[#c4c7c5] cursor-pointer">
          <span className="material-symbols-outlined mb-1">campaign</span>
          <span className="font-['Space_Grotesk'] uppercase tracking-widest text-[10px]">Pitch Round</span>
        </div>
      </nav>
    </div>
  );
}
