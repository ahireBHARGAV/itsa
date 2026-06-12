"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/ui/DashboardLayout';
import { useAppStore } from '@/lib/store';
import Link from 'next/link';

export default function AdminPage() {
  const { teams, addTeam } = useAppStore();
  
  const [newTeamName, setNewTeamName] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [showCopyNotice, setShowCopyNotice] = useState(false);

  const sortedTeams = [...teams].sort((a, b) => b.coins - a.coins);

  const generateCode = () => {
    // Generate a random 6 character code (e.g., TEAM-A3X9)
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = 'TEAM-';
    for (let i = 0; i < 4; i++) {
       code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleAddTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName) return;
    
    let codeToAdd = generatedCode;
    if (!codeToAdd) {
       codeToAdd = generateCode();
       setGeneratedCode(codeToAdd);
    }
    
    addTeam(newTeamName, codeToAdd);
    setNewTeamName('');
    setGeneratedCode('');
    
    // Show quick feedback
    setShowCopyNotice(true);
    setTimeout(() => setShowCopyNotice(false), 2500);
  };

  const handleManualGenerate = () => {
     setGeneratedCode(generateCode());
  };

  return (
    <DashboardLayout>
      <main className="pt-28 pb-32 px-8 max-w-5xl mx-auto flex flex-col gap-8">
        
        <header className="space-y-4">
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-white">ADMIN COMMAND</h1>
          <p className="text-secondary font-body">Overview of participating teams and quick navigation.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Section 1: Teams Overview */}
           <div className="bg-surface-container-high p-8 shadow-2xl flex flex-col h-full">
             <div className="flex items-center gap-2 mb-8">
               <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
               <span className="font-label text-[10px] tracking-widest uppercase text-primary">Live Leaderboard</span>
             </div>
             
             <div className="space-y-4 flex-1 overflow-y-auto pr-2" style={{ maxHeight: '400px', scrollbarWidth: 'thin', scrollbarColor: '#404040 #141414' }}>
                <div className="flex justify-between items-center text-[10px] font-label text-outline uppercase tracking-widest border-b border-white/5 pb-2">
                  <span>Team Name</span>
                  <span>Balance</span>
                </div>
                
                {sortedTeams.map((team, index) => (
                  <div key={team.id} className="flex justify-between items-center py-3 border-b border-surface-container-lowest">
                    <div className="flex items-center gap-4">
                       <span className="text-[10px] text-outline font-label uppercase tracking-widest w-4">{index + 1}.</span>
                       <span className="font-headline font-bold text-white text-lg">{team.name}</span>
                       <span className="text-[10px] bg-white/5 text-secondary px-2 py-1 uppercase tracking-widest">Code: {team.secretCode}</span>
                    </div>
                    <span className="font-label text-2xl font-bold text-primary tracking-tighter">{team.coins}</span>
                  </div>
                ))}

                {sortedTeams.length === 0 && (
                   <p className="py-4 text-center text-outline text-xs uppercase tracking-widest font-label">No teams registered</p>
                )}
             </div>
           </div>

           {/* Section 2: Management Controls */}
           <div className="flex flex-col gap-6">
             {/* Add Team Box */}
             <div className="bg-surface-container-low p-8 shadow-2xl relative border border-white/5">
                <div className="flex items-center gap-2 mb-6">
                   <span className="material-symbols-outlined text-secondary text-sm">person_add</span>
                   <h3 className="font-headline font-bold text-lg text-white">Onboard New Team</h3>
                </div>
                
                <form onSubmit={handleAddTeam} className="space-y-4">
                   <div>
                     <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-1 block">Team Name</label>
                     <input 
                       type="text" 
                       value={newTeamName}
                       onChange={(e) => setNewTeamName(e.target.value)}
                       placeholder="Enter team alias"
                       className="w-full bg-surface-container-lowest border-none text-white font-body py-3 px-4 focus:ring-1 focus:ring-primary placeholder:text-outline-variant outline-none"
                       required
                     />
                   </div>
                   
                   <div>
                     <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-1 block">Secret Code (Access Key)</label>
                     <div className="flex gap-2">
                       <input 
                         type="text" 
                         value={generatedCode}
                         onChange={(e) => setGeneratedCode(e.target.value)}
                         placeholder="Auto-generated if empty"
                         className="flex-1 bg-surface-container-lowest border-none text-white font-label tracking-widest py-3 px-4 focus:ring-1 focus:ring-primary placeholder:text-outline-variant outline-none"
                       />
                       <button 
                         type="button" 
                         onClick={handleManualGenerate}
                         className="bg-surface-container-highest hover:bg-surface-bright text-outline hover:text-white px-4 transition-colors"
                         title="Generate Random Code"
                       >
                         <span className="material-symbols-outlined text-sm">autorenew</span>
                       </button>
                     </div>
                   </div>
                   
                   <div className="pt-2">
                     <button type="submit" className="w-full bg-primary text-on-primary font-headline font-bold py-3 uppercase tracking-widest text-xs hover:brightness-110 active:scale-95 transition-all">
                       Register Team
                     </button>
                   </div>
                   
                   {showCopyNotice && (
                      <p className="font-label text-[10px] text-primary uppercase tracking-widest text-center animate-pulse">
                         Team Successfully Added!
                      </p>
                   )}
                </form>
             </div>
             
             {/* Navigation to Bidding */}
             <Link href="/admin/bidding" className="group bg-surface-container-low hover:bg-surface-container-high transition-colors p-6 shadow-2xl border border-transparent hover:border-primary/30 flex items-center gap-6 relative overflow-hidden flex-1 min-h-[140px]">
               <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="w-16 h-16 bg-surface-container-highest flex-shrink-0 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                 <span className="material-symbols-outlined text-2xl text-primary">gavel</span>
               </div>
               <div>
                  <h3 className="font-headline font-bold text-xl text-white mb-1">Bidding Portal</h3>
                  <p className="text-secondary font-body text-xs">Manage statements and launch the floor.</p>
               </div>
             </Link>

             {/* Navigation to Store */}
             <Link href="/admin/store" className="group bg-surface-container-low hover:bg-surface-container-high transition-colors p-6 shadow-2xl border border-transparent hover:border-primary/30 flex items-center gap-6 relative overflow-hidden flex-1 min-h-[140px]">
               <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="w-16 h-16 bg-surface-container-highest flex-shrink-0 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                 <span className="material-symbols-outlined text-2xl text-primary">store</span>
               </div>
               <div>
                  <h3 className="font-headline font-bold text-xl text-white mb-1">Store Logistics</h3>
                  <p className="text-secondary font-body text-xs">Manage tools infrastructure and component pricing.</p>
               </div>
             </Link>
             
           </div>
        </div>

      </main>
    </DashboardLayout>
  );
}
