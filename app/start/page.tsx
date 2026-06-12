"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';

export default function StartPage() {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const router = useRouter();
  const login = useAppStore(state => state.login);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(code)) {
      setError(false);
      // Determine where to route based on if they logged in as ADMIN or Team
      const isAdmin = useAppStore.getState().isAdmin;
      if (isAdmin) {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center font-['Inter'] relative overflow-hidden selection:bg-primary selection:text-on-primary">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-surface-container-high rounded-full blur-[120px] opacity-20 translate-x-1/3 -translate-y-1/3 z-0" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-primary rounded-full blur-[120px] opacity-10 -translate-x-1/2 translate-y-1/3 z-0" />
      
      <div className="z-10 w-full max-w-md px-8 text-center space-y-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-['Manrope'] font-black tracking-tighter text-white uppercase transform scale-y-110">
            VentureBid
          </h1>
          <p className="text-secondary tracking-widest text-xs uppercase font-['Space_Grotesk']">
            Secure Team Authentication
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input 
              type="text" 
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="ENTER UNIQUE CODE"
              className={`w-full bg-surface-container border-b-2 outline-none text-white font-['Space_Grotesk'] text-center py-5 uppercase tracking-[0.2em] transition-colors
                ${error ? 'border-error text-error placeholder:text-error/50' : 'border-outline-variant focus:border-primary placeholder:text-outline-variant'}`}
            />
            {error && (
              <p className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-error font-bold uppercase tracking-widest">
                Access Denied
              </p>
            )}
          </div>

          <button 
            type="submit" 
            className="w-full bg-primary text-on-primary font-['Manrope'] font-extrabold py-4 mt-8 hover:bg-white hover:scale-[1.02] active:scale-95 transition-all duration-300"
          >
            INITIALIZE SESSION
          </button>
        </form>
      </div>

      {/* Admin Demo Hint */}
      <div className="absolute bottom-8 text-outline text-[10px] font-['Space_Grotesk'] tracking-[0.2em] opacity-50 space-y-1 text-center">
        <p>FOR DEMO PURPOSES:</p>
        <p>TEAM CODE: <span className="text-white">ALPHA123</span></p>
        <p>ADMIN CODE: <span className="text-white">ADMIN-KEY-2026</span></p>
      </div>
    </div>
  );
}
