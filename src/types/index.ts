export type UserRole = 'buyer' | 'seller';

export interface Company {
  id: string;
  name: string;
  role: UserRole;
  logo?: string;
  rating: number;
  location: string;
  totalDeals: number;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  unit: string;
  imageUrl?: string;
  specifications: ProductSpecification;
}

export type ProductCategory =
  | 'fruits'
  | 'vegetables'
  | 'herbs'
  | 'grains'
  | 'dairy'
  | 'meat'
  | 'seafood';

export interface ProductSpecification {
  origin?: string;
  organic: boolean;
  grade: string;
  shelfLife?: string;
  certifications?: string[];
  minOrderQuantity?: number;
  maxOrderQuantity?: number;
}

export interface InventoryItem {
  id: string;
  product: Product;
  companyId: string;
  quantity: number;
  availableQuantity: number;
  priceRange: { min: number; max: number };
  targetPrice: number;
  currency: string;
  location: string;
  availableFrom: string;
  availableTo: string;
  constraints: InventoryConstraints;
  status: 'active' | 'paused' | 'depleted';
  productAgentId?: string;
}

export interface InventoryConstraints {
  minQuantityPerDeal: number;
  maxQuantityPerDeal: number;
  preferredDeliveryDays: string[];
  acceptedPaymentTerms: string[];
  qualityRequirements?: string;
  geographicRestrictions?: string[];
}

// ─── Agent Hierarchy ────────────────────────────────────────────
// MasterAgent: Company-level defaults. All product agents inherit from this.
// ProductAgent: Per-product overrides. Only overridden fields differ from master.

export interface MasterAgentConfig {
  id: string;
  companyId: string;
  name: string;
  personality: AgentPersonality;
  guardrails: AgentGuardrails;
  customPrompt?: string;
  status: 'active' | 'paused';
  guidelines: string[];
  createdAt: string;
}

export interface ProductAgentConfig {
  id: string;
  masterAgentId: string;
  productId: string;
  productName: string;
  name: string;
  // Overrides — if undefined, inherits from master
  personalityOverrides?: Partial<AgentPersonality>;
  guardrailOverrides?: Partial<AgentGuardrails>;
  utilityCurve: UtilityCurvePoint[];
  customPrompt?: string;
  guidelines: string[];
  status: 'active' | 'paused' | 'inherited';
  priority: 'high' | 'medium' | 'low'; // how much we want to sell this product
}

export type AgentPersonalityType =
  | 'aggressive'
  | 'balanced'
  | 'conservative'
  | 'collaborative'
  | 'custom';

export interface AgentPersonality {
  type: AgentPersonalityType;
  openingStrategy: 'high' | 'fair' | 'low';
  concessionRate: number;
  patience: number;
  trustFactor: number;
  riskTolerance: number;
}

export interface AgentGuardrails {
  maxConcessions: number;
  absoluteMinPrice?: number;
  absoluteMaxPrice?: number;
  maxNegotiationRounds: number;
  requireApprovalAbove?: number;
  requireApprovalBelow?: number;
  blacklistedCompanies?: string[];
  maxDailyDeals?: number;
  autoRejectConditions?: string[];
}

export interface UtilityCurvePoint {
  price: number;
  utility: number;
}

export interface Match {
  id: string;
  buyerInventory: InventoryItem;
  sellerInventory: InventoryItem;
  matchScore: number;
  matchFactors: MatchFactor[];
  status: 'pending' | 'negotiating' | 'completed' | 'expired';
  createdAt: string;
}

export interface MatchFactor {
  factor: string;
  score: number;
  weight: number;
  detail: string;
}

export interface NegotiationRoom {
  id: string;
  match: Match;
  buyerAgent: MasterAgentConfig;
  sellerAgent: MasterAgentConfig;
  status: NegotiationStatus;
  messages: NegotiationMessage[];
  currentOffer?: Offer;
  rounds: number;
  maxRounds: number;
  startedAt: string;
  updatedAt: string;
  endedAt?: string;
  deal?: Deal;
}

export type NegotiationStatus =
  | 'active'
  | 'pending_deal'
  | 'awaiting_approval'
  | 'approved'
  | 'rejected'
  | 'no_deal'
  | 'expired';

export interface NegotiationMessage {
  id: string;
  sender: 'buyer_agent' | 'seller_agent' | 'system';
  type: 'message' | 'offer' | 'counter_offer' | 'accept' | 'reject' | 'system';
  content: string;
  offer?: Offer;
  timestamp: string;
  reasoning?: string;
}

export interface Offer {
  price: number;
  quantity: number;
  deliveryDate: string;
  paymentTerms: string;
  additionalTerms?: string[];
}

export interface Deal {
  id: string;
  negotiationRoomId: string;
  buyer: Company;
  seller: Company;
  product: Product;
  finalOffer: Offer;
  status: DealStatus;
  buyerApproval?: Approval;
  sellerApproval?: Approval;
  createdAt: string;
  completedAt?: string;
  inventoryVerified: boolean;
}

export type DealStatus =
  | 'pending_approval'
  | 'buyer_approved'
  | 'seller_approved'
  | 'both_approved'
  | 'pending_verification'
  | 'completed'
  | 'rejected'
  | 'cancelled';

export interface Approval {
  approved: boolean;
  approvedBy?: string;
  approvedAt?: string;
  notes?: string;
}

export interface DashboardMetrics {
  totalDeals: number;
  activeNegotiations: number;
  pendingApprovals: number;
  totalRevenue: number;
  successRate: number;
  avgNegotiationTime: string;
  inventoryUtilization: number;
}

export interface ActionItem {
  id: string;
  type: 'approval' | 'question' | 'alert' | 'review';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  relatedDealId?: string;
  relatedNegotiationId?: string;
  createdAt: string;
  status: 'pending' | 'completed' | 'dismissed';
}
