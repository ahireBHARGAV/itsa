"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/ui/DashboardLayout';
import { useAppStore } from '@/lib/store';

export default function AdminStorePage() {
  const { storeItems, addStoreItem, removeStoreItem, updateStoreItemPrice } = useAppStore();

  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newIcon, setNewIcon] = useState('inventory_2'); // Default material icon

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newDesc || !newPrice || !newIcon) return;
    
    addStoreItem(newName, newDesc, parseInt(newPrice, 10), newIcon);
    
    setNewName('');
    setNewDesc('');
    setNewPrice('');
    setNewIcon('inventory_2');
  };

  const handlePriceUpdate = (id: string, currentPrice: number) => {
    const val = prompt("Enter new price in coins:", currentPrice.toString());
    if (val !== null && val !== "") {
      const parsed = parseInt(val, 10);
      if (!isNaN(parsed)) {
        updateStoreItemPrice(id, parsed);
      }
    }
  };

  return (
    <DashboardLayout>
      <main className="pt-24 pb-32 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-8">
        <header className="mb-8">
          <div className="flex items-center gap-2 text-primary mb-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-label text-[10px] tracking-widest uppercase">Admin Access</span>
          </div>
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-white uppercase italic">Stores & Logistics</h1>
          <p className="text-secondary font-body max-w-xl mt-2">Manage the underlying tools and infrastructure blocks available for teams to acquire during the simulation.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Tools Overview */}
          <div className="lg:col-span-8 flex flex-col gap-6">
             <div className="bg-surface-container p-6 shadow-2xl">
               <h3 className="font-label text-xs uppercase tracking-[0.2em] text-secondary mb-6 border-b border-white/5 pb-4">Active Inventory Config</h3>
               
               <div className="grid grid-cols-1 gap-4">
                 {storeItems.map(item => (
                    <div key={item.id} className="group bg-surface-container-lowest p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-2 border-transparent hover:border-primary transition-all">
                       <div className="flex items-start gap-4 flex-1">
                          <div className="w-12 h-12 flex-shrink-0 bg-surface-container border border-white/5 flex items-center justify-center">
                             <span className="material-symbols-outlined text-white text-2xl">{item.icon}</span>
                          </div>
                          <div>
                             <h4 className="font-headline text-white font-bold tracking-tight mb-1">{item.name}</h4>
                             <p className="font-body text-xs text-secondary leading-relaxed max-w-md">{item.description}</p>
                          </div>
                       </div>
                       
                       <div className="flex items-center gap-6 justify-end">
                          <div className="text-right">
                             <p className="font-label text-[10px] uppercase tracking-widest text-outline mb-1">Pricing</p>
                             <div className="flex items-center gap-2 group-hover:text-primary transition-colors cursor-pointer" onClick={() => handlePriceUpdate(item.id, item.price)}>
                               <span className="font-label text-2xl font-bold tracking-tighter text-white">{item.price}</span>
                               <span className="text-[10px] font-label opacity-50 uppercase">VC</span>
                               <span className="material-symbols-outlined text-xs opacity-0 group-hover:opacity-100">edit</span>
                             </div>
                          </div>
                          <div className="h-10 w-px bg-white/5"></div>
                          <button 
                            onClick={() => removeStoreItem(item.id)}
                            className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white p-3 transition-colors rounded-sm"
                            title="Remove completely"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                       </div>
                    </div>
                 ))}

                 {storeItems.length === 0 && (
                   <div className="text-center py-12 bg-surface-container-low">
                     <span className="material-symbols-outlined text-4xl text-outline mb-2">inventory_2</span>
                     <p className="font-label text-xs uppercase tracking-widest text-outline">Inventory Exhausted / Empty</p>
                   </div>
                 )}
               </div>
             </div>
          </div>

          {/* Right Column: Add Form */}
          <div className="lg:col-span-4">
             <div className="bg-surface-container p-6 shadow-2xl sticky top-28">
               <h3 className="font-label text-xs uppercase tracking-[0.2em] text-secondary mb-6 flex items-center gap-2">
                 <span className="material-symbols-outlined text-sm">add_box</span>
                 Onboard Component
               </h3>
               
               <form onSubmit={handleAddSubmit} className="space-y-5">
                 <div>
                   <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-2 block">Item Name</label>
                   <input 
                     type="text" 
                     value={newName}
                     onChange={(e) => setNewName(e.target.value)}
                     className="w-full bg-surface-container-lowest border border-white/5 text-white font-headline font-bold py-3 px-4 focus:border-primary outline-none"
                     placeholder="e.g. AWS Cloud Sandbox"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-2 block">Short Descriptor</label>
                   <textarea 
                     value={newDesc}
                     onChange={(e) => setNewDesc(e.target.value)}
                     className="w-full bg-surface-container-lowest border border-white/5 text-secondary font-body text-xs leading-relaxed py-3 px-4 focus:border-primary outline-none"
                     rows={3}
                     placeholder="What does this do?"
                     required
                   />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-2 block">Pricing (Coins)</label>
                     <input 
                       type="number" 
                       value={newPrice}
                       onChange={(e) => setNewPrice(e.target.value)}
                       min="0"
                       className="w-full bg-surface-container-lowest border border-white/5 text-white font-label py-3 px-4 focus:border-primary outline-none"
                       placeholder="e.g. 1500"
                       required
                     />
                   </div>
                   <div>
                     <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-2 flex items-center justify-between">
                        Icon <a href="https://fonts.google.com/icons" target="_blank" rel="noreferrer" className="text-primary hover:underline lowercase text-[8px]">Find Icons</a>
                     </label>
                     <input 
                       type="text" 
                       value={newIcon}
                       onChange={(e) => setNewIcon(e.target.value)}
                       className="w-full bg-surface-container-lowest border border-white/5 text-white font-label py-3 px-4 focus:border-primary outline-none"
                       placeholder="e.g. terminal"
                       required
                     />
                   </div>
                 </div>

                 <div className="pt-4 border-t border-white/5">
                   <button type="submit" className="w-full bg-gradient-to-br from-white to-[#c4c7c5] text-black font-headline font-extrabold py-4 uppercase tracking-widest text-xs hover:scale-[1.02] active:scale-95 transition-all shadow-[0_12px_24px_-8px_rgba(255,255,255,0.3)]">
                     Add To Storefront
                   </button>
                 </div>
               </form>
             </div>
          </div>
        </div>

      </main>
    </DashboardLayout>
  );
}
