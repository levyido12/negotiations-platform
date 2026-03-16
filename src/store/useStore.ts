import { create } from 'zustand';
import type {
  InventoryItem,
  MasterAgentConfig,
  ProductAgentConfig,
  NegotiationRoom,
  Deal,
  Match,
  ActionItem,
  DashboardMetrics,
  Company,
} from '../types';
import {
  inventoryItems,
  masterAgents,
  productAgents,
  negotiationRooms,
  deals,
  matches,
  actionItems,
  dashboardMetrics,
  companies,
} from '../data/mockData';

interface AppState {
  // Data
  companies: Company[];
  inventory: InventoryItem[];
  masterAgents: MasterAgentConfig[];
  productAgents: ProductAgentConfig[];
  negotiations: NegotiationRoom[];
  deals: Deal[];
  matches: Match[];
  actions: ActionItem[];
  metrics: DashboardMetrics;

  // UI State
  currentCompany: Company | null;
  sidebarCollapsed: boolean;
  activeNegotiationId: string | null;

  // Actions
  setCurrentCompany: (company: Company) => void;
  toggleSidebar: () => void;
  setActiveNegotiation: (id: string | null) => void;
  updateInventoryItem: (id: string, updates: Partial<InventoryItem>) => void;
  updateMasterAgent: (id: string, updates: Partial<MasterAgentConfig>) => void;
  updateProductAgent: (id: string, updates: Partial<ProductAgentConfig>) => void;
  updateDealStatus: (id: string, status: Deal['status']) => void;
  approveDeal: (dealId: string, side: 'buyer' | 'seller', approvedBy: string) => void;
  dismissAction: (id: string) => void;
  addNegotiationMessage: (roomId: string, message: NegotiationRoom['messages'][0]) => void;
}

export const useStore = create<AppState>((set) => ({
  companies,
  inventory: inventoryItems,
  masterAgents,
  productAgents,
  negotiations: negotiationRooms,
  deals,
  matches,
  actions: actionItems,
  metrics: dashboardMetrics,

  currentCompany: companies[0],
  sidebarCollapsed: false,
  activeNegotiationId: null,

  setCurrentCompany: (company) => set({ currentCompany: company }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setActiveNegotiation: (id) => set({ activeNegotiationId: id }),

  updateInventoryItem: (id, updates) =>
    set((s) => ({
      inventory: s.inventory.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    })),

  updateMasterAgent: (id, updates) =>
    set((s) => ({
      masterAgents: s.masterAgents.map((agent) =>
        agent.id === id ? { ...agent, ...updates } : agent
      ),
    })),

  updateProductAgent: (id, updates) =>
    set((s) => ({
      productAgents: s.productAgents.map((agent) =>
        agent.id === id ? { ...agent, ...updates } : agent
      ),
    })),

  updateDealStatus: (id, status) =>
    set((s) => ({
      deals: s.deals.map((deal) =>
        deal.id === id ? { ...deal, status } : deal
      ),
    })),

  approveDeal: (dealId, side, approvedBy) =>
    set((s) => ({
      deals: s.deals.map((deal) => {
        if (deal.id !== dealId) return deal;
        const approval = { approved: true, approvedBy, approvedAt: new Date().toISOString() };
        if (side === 'buyer') {
          const newStatus = deal.sellerApproval?.approved ? 'both_approved' : 'buyer_approved';
          return { ...deal, buyerApproval: approval, status: newStatus };
        } else {
          const newStatus = deal.buyerApproval?.approved ? 'both_approved' : 'seller_approved';
          return { ...deal, sellerApproval: approval, status: newStatus };
        }
      }),
    })),

  dismissAction: (id) =>
    set((s) => ({
      actions: s.actions.map((a) =>
        a.id === id ? { ...a, status: 'dismissed' as const } : a
      ),
    })),

  addNegotiationMessage: (roomId, message) =>
    set((s) => ({
      negotiations: s.negotiations.map((room) =>
        room.id === roomId
          ? { ...room, messages: [...room.messages, message] }
          : room
      ),
    })),
}));
