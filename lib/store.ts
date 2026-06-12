import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Team {
  id: string;
  name: string;
  secretCode: string;
  coins: number;
}

export type LotStatus = 'hidden' | 'active' | 'bidding' | 'sold';

export interface ProblemStatement {
  id: string;
  title: string;
  startBid: number;
  status: LotStatus;
  winnerId?: string;
  finalPrice?: number;
}

export interface Bid {
  teamId: string;
  amount: number;
  timestamp: number;
}

export interface StoreItem {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
}

interface AppState {
  teams: Team[];
  activeTeamId: string | null;
  isAdmin: boolean;
  
  lots: ProblemStatement[];
  bids: Record<string, Bid[]>;
  storeItems: StoreItem[];

  addTeam: (name: string, secretCode: string) => void;
  login: (secretCode: string) => boolean;
  logout: () => void;
  getAdminMode: () => boolean;
  setAdminMode: (isAdmin: boolean) => void;

  // Admin Lot management
  addLot: (title: string, startBid: number) => void;
  removeLot: (id: string) => void;
  setLotStatus: (id: string, status: LotStatus) => void;
  startBidding: (id: string) => void;
  placeBid: (lotId: string, teamId: string, amount: number) => boolean;
  sellLot: (lotId: string, winnerId: string, finalPrice: number) => void;

  // Store Management
  addStoreItem: (name: string, description: string, price: number, icon: string) => void;
  removeStoreItem: (id: string) => void;
  updateStoreItemPrice: (id: string, newPrice: number) => void;
  purchaseStoreItem: (itemId: string, teamId: string) => boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set: any, get: any): AppState => ({
      teams: [
        { id: '1', name: 'Alpha Ventures', secretCode: 'ALPHA123', coins: 1500 },
        { id: '2', name: 'Nebula Capital', secretCode: 'NEBULA789', coins: 1200 },
      ],
      activeTeamId: null as string | null,
      isAdmin: false,
      lots: [
        { id: 'lot1', title: 'AI Tools & Compute', startBid: 15, status: 'active' },
        { id: 'lot2', title: 'Cloud Infrastructure', startBid: 20, status: 'hidden' },
      ],
      bids: {},
      storeItems: [
        { id: 'item1', name: 'GitHub Copilot', description: 'Enterprise-grade AI pair programmer designed for rapid scaling and clean architecture deployment.', price: 2500, icon: 'code' },
        { id: 'item2', name: 'Claude 3.5 Sonnet', description: 'The pinnacle of logical reasoning and creative coding, providing high-fidelity responses.', price: 4200, icon: 'psychology' },
        { id: 'item3', name: 'Replit AI', description: 'Cloud-native collaborative environment with integrated agentic workflows for team development.', price: 1800, icon: 'terminal' },
        { id: 'item4', name: 'Midjourney Pro', description: 'High-resolution visual generation for premium pitch decks and marketing assets.', price: 3000, icon: 'palette' },
      ],

      addTeam: (name: string, secretCode: string) => set((state: any) => ({
        teams: [...state.teams, { id: Date.now().toString(), name, secretCode, coins: 1000 }]
      })),
      login: (secretCode: string) => {
        if (secretCode === 'ADMIN-KEY-2026') {
          set({ isAdmin: true, activeTeamId: null });
          return true;
        }
        
        const team = get().teams.find((t: any) => t.secretCode === secretCode);
        if (team) {
          set({ activeTeamId: team.id, isAdmin: false });
          return true;
        }
        
        return false;
      },
      logout: () => set({ activeTeamId: null, isAdmin: false }),
      getAdminMode: () => get().isAdmin,
      setAdminMode: (isAdmin: boolean) => set({ isAdmin }),

      addLot: (title: string, startBid: number) => set((state: AppState) => ({
        lots: [...state.lots, { id: Date.now().toString(), title, startBid, status: 'hidden' }]
      })),
      
      removeLot: (id: string) => set((state: AppState) => ({
        lots: state.lots.filter(l => l.id !== id)
      })),

      setLotStatus: (id: string, status: LotStatus) => set((state: AppState) => ({
        lots: state.lots.map(l => l.id === id ? { ...l, status } : l)
      })),

      startBidding: (id: string) => set((state: AppState) => ({
        lots: state.lots.map(l => {
          // If a lot was currently bidding, set it back to active unless it's the target lot
          if (l.status === 'bidding') return { ...l, status: 'active' };
          if (l.id === id) return { ...l, status: 'bidding' };
          return l;
        })
      })),

      placeBid: (lotId: string, teamId: string, amount: number) => {
        const state = get() as AppState;
        const currentBids = state.bids[lotId] || [];
        
        // Validation: Ensure higher than current max bid
        const maxBid = currentBids.reduce((max, b) => b.amount > max ? b.amount : max, 0);
        const lot = state.lots.find(l => l.id === lotId);
        const starting = lot ? lot.startBid : 0;
        
        if (amount <= maxBid || amount < starting) return false;

        const team = state.teams.find(t => t.id === teamId);
        if (!team || team.coins < amount) return false;

        set((state: AppState) => ({
          bids: {
            ...state.bids,
            [lotId]: [...(state.bids[lotId] || []), { teamId, amount, timestamp: Date.now() }]
          }
        }));
        
        return true;
      },

      sellLot: (lotId: string, winnerId: string, finalPrice: number) => set((state: AppState) => {
        return {
          lots: state.lots.map(l => l.id === lotId ? { ...l, status: 'sold', winnerId, finalPrice } : l),
          teams: state.teams.map(t => t.id === winnerId ? { ...t, coins: t.coins - finalPrice } : t)
        };
      }),

      addStoreItem: (name: string, description: string, price: number, icon: string) => set((state: AppState) => ({
        storeItems: [...state.storeItems, { id: Date.now().toString(), name, description, price, icon }]
      })),

      removeStoreItem: (id: string) => set((state: AppState) => ({
        storeItems: state.storeItems.filter(i => i.id !== id)
      })),

      updateStoreItemPrice: (id: string, newPrice: number) => set((state: AppState) => ({
        storeItems: state.storeItems.map(i => i.id === id ? { ...i, price: newPrice } : i)
      })),

      purchaseStoreItem: (itemId: string, teamId: string) => {
        const state = get() as AppState;
        const targetTeam = state.teams.find(t => t.id === teamId);
        const targetItem = state.storeItems.find(i => i.id === itemId);

        if (!targetTeam || !targetItem || targetTeam.coins < targetItem.price) return false;

        set((state: AppState) => ({
          teams: state.teams.map(t => t.id === teamId ? { ...t, coins: t.coins - targetItem.price } : t)
          // We could add a 'transactions' array to log purchases if needed.
        }));
        
        return true;
      }
    }),
    {
      name: 'venture-bid-auth-storage',
    }
  )
);
