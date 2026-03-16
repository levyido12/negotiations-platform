import type {
  Company,
  Product,
  InventoryItem,
  MasterAgentConfig,
  ProductAgentConfig,
  Match,
  NegotiationRoom,
  Deal,
  DashboardMetrics,
  ActionItem,
} from '../types';

export const companies: Company[] = [
  { id: 'c1', name: 'Fresh Valley Farms', role: 'seller', rating: 4.8, location: 'California, USA', totalDeals: 142 },
  { id: 'c2', name: 'Pacific Produce Co.', role: 'seller', rating: 4.6, location: 'Oregon, USA', totalDeals: 89 },
  { id: 'c3', name: 'Metro Food Distributors', role: 'buyer', rating: 4.7, location: 'New York, USA', totalDeals: 234 },
  { id: 'c4', name: 'Green Basket Markets', role: 'buyer', rating: 4.5, location: 'Chicago, USA', totalDeals: 167 },
  { id: 'c5', name: 'SunHarvest Growers', role: 'seller', rating: 4.9, location: 'Florida, USA', totalDeals: 201 },
  { id: 'c6', name: 'NorthStar Groceries', role: 'buyer', rating: 4.3, location: 'Boston, USA', totalDeals: 78 },
  { id: 'c7', name: 'AgriPrime Supply', role: 'seller', rating: 4.4, location: 'Texas, USA', totalDeals: 56 },
  { id: 'c8', name: 'CityFresh Direct', role: 'buyer', rating: 4.6, location: 'San Francisco, USA', totalDeals: 112 },
];

export const products: Product[] = [
  {
    id: 'p1', name: 'Organic Roma Tomatoes', category: 'vegetables', unit: 'kg',
    specifications: { origin: 'California', organic: true, grade: 'A', shelfLife: '7-10 days', certifications: ['USDA Organic', 'Non-GMO'], minOrderQuantity: 100, maxOrderQuantity: 10000 },
  },
  {
    id: 'p2', name: 'Fresh Strawberries', category: 'fruits', unit: 'kg',
    specifications: { origin: 'Florida', organic: false, grade: 'Premium', shelfLife: '3-5 days', certifications: ['FDA Approved'], minOrderQuantity: 50, maxOrderQuantity: 5000 },
  },
  {
    id: 'p3', name: 'Baby Spinach', category: 'vegetables', unit: 'kg',
    specifications: { origin: 'Oregon', organic: true, grade: 'A', shelfLife: '5-7 days', certifications: ['USDA Organic'], minOrderQuantity: 25, maxOrderQuantity: 3000 },
  },
  {
    id: 'p4', name: 'Avocado Hass', category: 'fruits', unit: 'kg',
    specifications: { origin: 'California', organic: false, grade: 'A', shelfLife: '5-7 days', certifications: ['Non-GMO'], minOrderQuantity: 200, maxOrderQuantity: 8000 },
  },
  {
    id: 'p5', name: 'Fresh Basil', category: 'herbs', unit: 'kg',
    specifications: { origin: 'Texas', organic: true, grade: 'Premium', shelfLife: '3-5 days', certifications: ['USDA Organic'], minOrderQuantity: 10, maxOrderQuantity: 500 },
  },
];

// Seller-side inventory only (supply)
export const inventoryItems: InventoryItem[] = [
  {
    id: 'inv1', product: products[0], companyId: 'c1', quantity: 5000, availableQuantity: 3200,
    priceRange: { min: 2.5, max: 4.0 }, targetPrice: 3.2, currency: 'USD', location: 'Salinas, CA',
    availableFrom: '2026-03-15', availableTo: '2026-04-15',
    constraints: { minQuantityPerDeal: 200, maxQuantityPerDeal: 2000, preferredDeliveryDays: ['Monday', 'Wednesday', 'Friday'], acceptedPaymentTerms: ['Net 15', 'Net 30'], qualityRequirements: 'Min 90% Grade A' },
    status: 'active', productAgentId: 'pa1',
  },
  {
    id: 'inv2', product: products[1], companyId: 'c5', quantity: 3000, availableQuantity: 2800,
    priceRange: { min: 5.0, max: 8.0 }, targetPrice: 6.5, currency: 'USD', location: 'Tampa, FL',
    availableFrom: '2026-03-14', availableTo: '2026-03-28',
    constraints: { minQuantityPerDeal: 100, maxQuantityPerDeal: 1500, preferredDeliveryDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], acceptedPaymentTerms: ['Net 15', 'COD'], qualityRequirements: 'Premium grade, min 85% berries intact' },
    status: 'active', productAgentId: 'pa3',
  },
  {
    id: 'inv3', product: products[2], companyId: 'c2', quantity: 1000, availableQuantity: 850,
    priceRange: { min: 4.0, max: 6.5 }, targetPrice: 5.2, currency: 'USD', location: 'Portland, OR',
    availableFrom: '2026-03-15', availableTo: '2026-04-05',
    constraints: { minQuantityPerDeal: 50, maxQuantityPerDeal: 500, preferredDeliveryDays: ['Tuesday', 'Thursday'], acceptedPaymentTerms: ['Net 15', 'Net 30'] },
    status: 'active',
  },
  {
    id: 'inv4', product: products[3], companyId: 'c1', quantity: 4000, availableQuantity: 4000,
    priceRange: { min: 3.0, max: 5.5 }, targetPrice: 4.2, currency: 'USD', location: 'Salinas, CA',
    availableFrom: '2026-03-20', availableTo: '2026-04-20',
    constraints: { minQuantityPerDeal: 300, maxQuantityPerDeal: 2500, preferredDeliveryDays: ['Monday', 'Wednesday', 'Friday'], acceptedPaymentTerms: ['Net 30', 'Net 45'] },
    status: 'active', productAgentId: 'pa2',
  },
  {
    id: 'inv5', product: products[4], companyId: 'c7', quantity: 500, availableQuantity: 420,
    priceRange: { min: 10.0, max: 16.0 }, targetPrice: 13.0, currency: 'USD', location: 'Austin, TX',
    availableFrom: '2026-03-16', availableTo: '2026-03-30',
    constraints: { minQuantityPerDeal: 10, maxQuantityPerDeal: 200, preferredDeliveryDays: ['Monday', 'Wednesday'], acceptedPaymentTerms: ['Net 15', 'COD'] },
    status: 'active',
  },
  {
    id: 'inv6', product: products[0], companyId: 'c5', quantity: 2000, availableQuantity: 1400,
    priceRange: { min: 2.8, max: 4.5 }, targetPrice: 3.5, currency: 'USD', location: 'Orlando, FL',
    availableFrom: '2026-03-18', availableTo: '2026-04-10',
    constraints: { minQuantityPerDeal: 100, maxQuantityPerDeal: 1000, preferredDeliveryDays: ['Tuesday', 'Thursday', 'Friday'], acceptedPaymentTerms: ['Net 30'] },
    status: 'paused',
  },
];

// ─── Master Agents (Company-level) ─────────────────────────────
export const masterAgents: MasterAgentConfig[] = [
  {
    id: 'ma1', companyId: 'c1', name: 'Valley Negotiator',
    personality: { type: 'balanced', openingStrategy: 'fair', concessionRate: 0.5, patience: 0.7, trustFactor: 0.6, riskTolerance: 0.4 },
    guardrails: { maxConcessions: 5, absoluteMinPrice: 2.0, maxNegotiationRounds: 10, requireApprovalAbove: 5000, maxDailyDeals: 10 },
    status: 'active',
    guidelines: [
      'Start with a fair opening price based on market value',
      'Make gradual concessions — no more than 5% per round',
      'Prioritize long-term relationships over short-term gains',
      'Consider buyer rating and history when making decisions',
      'Always maintain minimum margin of 15%',
    ],
    createdAt: '2026-02-01T00:00:00Z',
  },
  {
    id: 'ma2', companyId: 'c5', name: 'SunHarvest Premium',
    personality: { type: 'conservative', openingStrategy: 'high', concessionRate: 0.2, patience: 0.9, trustFactor: 0.8, riskTolerance: 0.2 },
    guardrails: { maxConcessions: 3, absoluteMinPrice: 4.0, maxNegotiationRounds: 12, requireApprovalAbove: 8000, maxDailyDeals: 5 },
    status: 'active',
    guidelines: [
      'Position as premium quality supplier — never undercut on price',
      'Start high and concede slowly',
      'Emphasize certifications and quality in conversations',
      'Prefer fewer, higher-margin deals',
      'Only engage with buyers rated 4.0+',
    ],
    createdAt: '2026-02-10T00:00:00Z',
  },
  {
    id: 'ma3', companyId: 'c3', name: 'Metro Buyer Bot',
    personality: { type: 'aggressive', openingStrategy: 'low', concessionRate: 0.3, patience: 0.5, trustFactor: 0.4, riskTolerance: 0.7 },
    guardrails: { maxConcessions: 4, absoluteMaxPrice: 4.0, maxNegotiationRounds: 8, requireApprovalAbove: 10000, maxDailyDeals: 15 },
    status: 'active',
    guidelines: [
      'Open aggressively — 15-20% below target price',
      'Leverage volume for better pricing',
      'Walk away if price exceeds quality-adjusted market rate',
      'Fast-track deals with trusted suppliers (rating > 4.5)',
      'Bundle orders when possible for volume discount',
    ],
    createdAt: '2026-02-05T00:00:00Z',
  },
  {
    id: 'ma4', companyId: 'c4', name: 'Green Basket Smart Buyer',
    personality: { type: 'collaborative', openingStrategy: 'fair', concessionRate: 0.6, patience: 0.8, trustFactor: 0.7, riskTolerance: 0.5 },
    guardrails: { maxConcessions: 6, absoluteMaxPrice: 7.5, maxNegotiationRounds: 10, requireApprovalAbove: 6000, maxDailyDeals: 8 },
    status: 'active',
    guidelines: [
      'Seek win-win outcomes for long-term partnerships',
      'Be transparent about volume needs and timelines',
      'Reward consistent quality with better terms',
      'Split the difference when negotiations stall',
      'Consider total cost of ownership, not just unit price',
    ],
    createdAt: '2026-02-08T00:00:00Z',
  },
];

// ─── Product Agents (Per-product overrides) ─────────────────────
export const productAgents: ProductAgentConfig[] = [
  {
    id: 'pa1', masterAgentId: 'ma1', productId: 'p1', productName: 'Organic Roma Tomatoes',
    name: 'Tomato Specialist',
    personalityOverrides: { concessionRate: 0.4 },
    guardrailOverrides: { absoluteMinPrice: 2.5, requireApprovalAbove: 4000 },
    utilityCurve: [
      { price: 2.5, utility: 0.1 }, { price: 3.0, utility: 0.4 }, { price: 3.5, utility: 0.7 }, { price: 4.0, utility: 0.95 }, { price: 4.5, utility: 1.0 },
    ],
    guidelines: [
      'Highlight USDA Organic and Non-GMO certifications',
      'Emphasize 7-10 day shelf life as competitive advantage',
      'Target minimum $3.00/kg for Grade A product',
      'Offer volume discounts above 1,000kg orders',
    ],
    status: 'active',
    priority: 'high',
  },
  {
    id: 'pa2', masterAgentId: 'ma1', productId: 'p4', productName: 'Avocado Hass',
    name: 'Avocado Dealer',
    personalityOverrides: { patience: 0.5, riskTolerance: 0.6 },
    guardrailOverrides: { absoluteMinPrice: 3.0, maxNegotiationRounds: 8 },
    utilityCurve: [
      { price: 3.0, utility: 0.05 }, { price: 3.5, utility: 0.2 }, { price: 4.0, utility: 0.5 }, { price: 4.5, utility: 0.75 }, { price: 5.0, utility: 0.9 }, { price: 5.5, utility: 1.0 },
    ],
    guidelines: [
      'Avocados are time-sensitive — prioritize speed over margin',
      'Accept faster payment terms for slightly lower prices',
      'Push for larger order quantities to move inventory',
      'California origin is a premium — do not discount below $3.50',
    ],
    status: 'active',
    priority: 'medium',
  },
  {
    id: 'pa3', masterAgentId: 'ma2', productId: 'p2', productName: 'Fresh Strawberries',
    name: 'Berry Premium',
    personalityOverrides: { openingStrategy: 'high' as const },
    guardrailOverrides: { absoluteMinPrice: 5.0, maxConcessions: 2 },
    utilityCurve: [
      { price: 5.0, utility: 0.1 }, { price: 5.5, utility: 0.3 }, { price: 6.0, utility: 0.5 }, { price: 6.5, utility: 0.75 }, { price: 7.0, utility: 0.9 }, { price: 8.0, utility: 1.0 },
    ],
    guidelines: [
      'Premium strawberries — never drop below $5.50 without approval',
      'Lead with quality metrics: 85%+ intact berry rate',
      'Short shelf life (3-5 days) means premium pricing is justified',
      'Prefer COD or Net 15 — no extended payment terms',
    ],
    status: 'active',
    priority: 'high',
  },
];

// Keep buyer-side inventory items for matches (these come from the matching engine, not our inventory)
const buyerDemands: InventoryItem[] = [
  {
    id: 'bd1', product: products[0], companyId: 'c3', quantity: 2000, availableQuantity: 2000,
    priceRange: { min: 2.0, max: 3.5 }, targetPrice: 2.8, currency: 'USD', location: 'New York, NY',
    availableFrom: '2026-03-18', availableTo: '2026-04-10',
    constraints: { minQuantityPerDeal: 500, maxQuantityPerDeal: 2000, preferredDeliveryDays: ['Tuesday', 'Thursday'], acceptedPaymentTerms: ['Net 30', 'Net 45'] },
    status: 'active',
  },
  {
    id: 'bd2', product: products[1], companyId: 'c4', quantity: 1500, availableQuantity: 1500,
    priceRange: { min: 4.5, max: 7.0 }, targetPrice: 5.8, currency: 'USD', location: 'Chicago, IL',
    availableFrom: '2026-03-16', availableTo: '2026-03-30',
    constraints: { minQuantityPerDeal: 200, maxQuantityPerDeal: 1000, preferredDeliveryDays: ['Monday', 'Wednesday', 'Friday'], acceptedPaymentTerms: ['Net 30'] },
    status: 'active',
  },
  {
    id: 'bd3', product: products[2], companyId: 'c6', quantity: 600, availableQuantity: 600,
    priceRange: { min: 3.5, max: 6.0 }, targetPrice: 4.8, currency: 'USD', location: 'Boston, MA',
    availableFrom: '2026-03-17', availableTo: '2026-04-01',
    constraints: { minQuantityPerDeal: 100, maxQuantityPerDeal: 400, preferredDeliveryDays: ['Monday', 'Wednesday'], acceptedPaymentTerms: ['Net 30'] },
    status: 'active',
  },
  {
    id: 'bd4', product: products[3], companyId: 'c8', quantity: 2500, availableQuantity: 2500,
    priceRange: { min: 2.8, max: 5.0 }, targetPrice: 3.8, currency: 'USD', location: 'San Francisco, CA',
    availableFrom: '2026-03-22', availableTo: '2026-04-22',
    constraints: { minQuantityPerDeal: 500, maxQuantityPerDeal: 2500, preferredDeliveryDays: ['Tuesday', 'Thursday', 'Friday'], acceptedPaymentTerms: ['Net 15', 'Net 30'] },
    status: 'active',
  },
];

export const matches: Match[] = [
  {
    id: 'm1', buyerInventory: buyerDemands[0], sellerInventory: inventoryItems[0], matchScore: 87,
    matchFactors: [
      { factor: 'Price Overlap', score: 82, weight: 0.3, detail: 'Overlap range: $2.50-$3.50/kg' },
      { factor: 'Quantity Match', score: 90, weight: 0.25, detail: 'Demand 2000kg within supply capacity' },
      { factor: 'Location', score: 75, weight: 0.15, detail: 'Cross-country shipping required' },
      { factor: 'Timing', score: 95, weight: 0.2, detail: 'Strong date overlap' },
      { factor: 'Quality', score: 92, weight: 0.1, detail: 'Exceeds requirements' },
    ],
    status: 'negotiating', createdAt: '2026-03-13T08:00:00Z',
  },
  {
    id: 'm2', buyerInventory: buyerDemands[1], sellerInventory: inventoryItems[1], matchScore: 79,
    matchFactors: [
      { factor: 'Price Overlap', score: 75, weight: 0.3, detail: 'Overlap range: $5.00-$7.00/kg' },
      { factor: 'Quantity Match', score: 85, weight: 0.25, detail: 'Good alignment on volume' },
      { factor: 'Location', score: 70, weight: 0.15, detail: 'FL to IL — moderate distance' },
      { factor: 'Timing', score: 88, weight: 0.2, detail: 'Good date overlap' },
      { factor: 'Quality', score: 78, weight: 0.1, detail: 'Meets requirements' },
    ],
    status: 'negotiating', createdAt: '2026-03-13T09:15:00Z',
  },
  {
    id: 'm3', buyerInventory: buyerDemands[2], sellerInventory: inventoryItems[2], matchScore: 91,
    matchFactors: [
      { factor: 'Price Overlap', score: 88, weight: 0.3, detail: 'Overlap range: $4.00-$6.00/kg' },
      { factor: 'Quantity Match', score: 95, weight: 0.25, detail: 'Excellent volume alignment' },
      { factor: 'Location', score: 85, weight: 0.15, detail: 'OR to MA — east coast delivery' },
      { factor: 'Timing', score: 93, weight: 0.2, detail: 'Near-perfect date alignment' },
      { factor: 'Quality', score: 96, weight: 0.1, detail: 'Premium organic quality' },
    ],
    status: 'pending', createdAt: '2026-03-13T10:30:00Z',
  },
  {
    id: 'm4', buyerInventory: buyerDemands[3], sellerInventory: inventoryItems[3], matchScore: 83,
    matchFactors: [
      { factor: 'Price Overlap', score: 80, weight: 0.3, detail: 'Overlap range: $3.00-$5.00/kg' },
      { factor: 'Quantity Match', score: 88, weight: 0.25, detail: 'Demand within supply range' },
      { factor: 'Location', score: 95, weight: 0.15, detail: 'Same state — minimal shipping' },
      { factor: 'Timing', score: 78, weight: 0.2, detail: 'Partial date overlap' },
      { factor: 'Quality', score: 82, weight: 0.1, detail: 'Meets requirements' },
    ],
    status: 'pending', createdAt: '2026-03-13T11:00:00Z',
  },
];

export const negotiationRooms: NegotiationRoom[] = [
  {
    id: 'nr1', match: matches[0], buyerAgent: masterAgents[2], sellerAgent: masterAgents[0],
    status: 'active', rounds: 4, maxRounds: 10,
    startedAt: '2026-03-13T08:30:00Z', updatedAt: '2026-03-13T14:22:00Z',
    messages: [
      { id: 'msg1', sender: 'system', type: 'system', content: 'Negotiation room opened for Organic Roma Tomatoes between Metro Food Distributors and Fresh Valley Farms.', timestamp: '2026-03-13T08:30:00Z' },
      { id: 'msg2', sender: 'buyer_agent', type: 'offer', content: "Hello! We're interested in sourcing 1,500kg of your Organic Roma Tomatoes. Given current market rates and our volume commitment, we'd like to propose the following terms.", offer: { price: 2.4, quantity: 1500, deliveryDate: '2026-03-25', paymentTerms: 'Net 30' }, timestamp: '2026-03-13T08:31:00Z', reasoning: 'Opening 20% below target. Large volume justifies aggressive pricing.' },
      { id: 'msg3', sender: 'seller_agent', type: 'counter_offer', content: "Thank you for your interest. Our Organic Roma Tomatoes are USDA certified with Grade A quality. For 1,500kg, we can offer competitive pricing, but $2.40/kg is below our cost basis. Here's our counter.", offer: { price: 3.5, quantity: 1500, deliveryDate: '2026-03-24', paymentTerms: 'Net 15' }, timestamp: '2026-03-13T08:32:00Z', reasoning: 'Counter at premium. Quality justifies higher price.' },
      { id: 'msg4', sender: 'buyer_agent', type: 'counter_offer', content: "We appreciate the quality credentials. However, $3.50/kg is above market rate for this volume. Let's meet closer to the middle.", offer: { price: 2.8, quantity: 1500, deliveryDate: '2026-03-25', paymentTerms: 'Net 15' }, timestamp: '2026-03-13T09:15:00Z', reasoning: 'Moved up 17%. Conceded on payment terms.' },
      { id: 'msg5', sender: 'seller_agent', type: 'counter_offer', content: "I appreciate the improved payment terms. Here's an adjusted offer that works for both sides.", offer: { price: 3.2, quantity: 1500, deliveryDate: '2026-03-25', paymentTerms: 'Net 15' }, timestamp: '2026-03-13T10:00:00Z', reasoning: 'Conceded 9%. Holding near target price.' },
      { id: 'msg6', sender: 'buyer_agent', type: 'counter_offer', content: "We're getting closer. If you can come down to $3.00, we have a deal. We'll also commit to recurring orders.", offer: { price: 3.0, quantity: 1500, deliveryDate: '2026-03-25', paymentTerms: 'Net 15' }, timestamp: '2026-03-13T11:30:00Z', reasoning: 'Final push. Offering future business as leverage.' },
    ],
    currentOffer: { price: 3.0, quantity: 1500, deliveryDate: '2026-03-25', paymentTerms: 'Net 15' },
  },
  {
    id: 'nr2', match: matches[1], buyerAgent: masterAgents[3], sellerAgent: masterAgents[1],
    status: 'awaiting_approval', rounds: 6, maxRounds: 10,
    startedAt: '2026-03-13T09:30:00Z', updatedAt: '2026-03-13T13:45:00Z',
    messages: [
      { id: 'msg7', sender: 'system', type: 'system', content: 'Negotiation room opened for Fresh Strawberries between Green Basket Markets and SunHarvest Growers.', timestamp: '2026-03-13T09:30:00Z' },
      { id: 'msg8', sender: 'buyer_agent', type: 'offer', content: "We'd love to source your premium strawberries for our Chicago locations.", offer: { price: 5.2, quantity: 800, deliveryDate: '2026-03-22', paymentTerms: 'Net 30' }, timestamp: '2026-03-13T09:31:00Z', reasoning: 'Fair opening. Collaborative approach.' },
      { id: 'msg9', sender: 'seller_agent', type: 'counter_offer', content: "Our strawberries are premium grade with 85%+ intact berries. For this quality, we suggest a slight premium.", offer: { price: 6.8, quantity: 800, deliveryDate: '2026-03-21', paymentTerms: 'Net 15' }, timestamp: '2026-03-13T09:32:00Z', reasoning: 'Starting high. Premium quality justification.' },
      { id: 'msg10', sender: 'buyer_agent', type: 'counter_offer', content: "The quality sounds excellent. Let's find middle ground — how about $6.00/kg?", offer: { price: 6.0, quantity: 800, deliveryDate: '2026-03-22', paymentTerms: 'Net 15' }, timestamp: '2026-03-13T10:15:00Z', reasoning: 'Split the difference. Accepted shorter payment terms.' },
      { id: 'msg11', sender: 'seller_agent', type: 'counter_offer', content: "Let me offer $6.30/kg — reflecting the premium quality while being fair.", offer: { price: 6.3, quantity: 800, deliveryDate: '2026-03-22', paymentTerms: 'Net 15' }, timestamp: '2026-03-13T11:00:00Z', reasoning: 'Small concession. Testing buyer willingness.' },
      { id: 'msg12', sender: 'buyer_agent', type: 'accept', content: "$6.30/kg works for us. The premium quality justifies the price. Let's close this!", offer: { price: 6.3, quantity: 800, deliveryDate: '2026-03-22', paymentTerms: 'Net 15' }, timestamp: '2026-03-13T11:30:00Z', reasoning: 'Accepted. Price within utility range.' },
      { id: 'msg13', sender: 'system', type: 'system', content: 'Both agents agreed. Deal escalated to human supervisors for approval.', timestamp: '2026-03-13T11:31:00Z' },
    ],
    currentOffer: { price: 6.3, quantity: 800, deliveryDate: '2026-03-22', paymentTerms: 'Net 15' },
    deal: {
      id: 'd2', negotiationRoomId: 'nr2', buyer: companies[3], seller: companies[4], product: products[1],
      finalOffer: { price: 6.3, quantity: 800, deliveryDate: '2026-03-22', paymentTerms: 'Net 15' },
      status: 'buyer_approved',
      buyerApproval: { approved: true, approvedBy: 'Sarah Chen', approvedAt: '2026-03-13T12:00:00Z' },
      createdAt: '2026-03-13T11:31:00Z', inventoryVerified: false,
    },
  },
];

export const deals: Deal[] = [
  {
    id: 'd1', negotiationRoomId: 'nr0', buyer: companies[5], seller: companies[1], product: products[2],
    finalOffer: { price: 5.0, quantity: 300, deliveryDate: '2026-03-20', paymentTerms: 'Net 30' },
    status: 'completed',
    buyerApproval: { approved: true, approvedBy: 'Mike Johnson', approvedAt: '2026-03-11T14:00:00Z' },
    sellerApproval: { approved: true, approvedBy: 'Lisa Wang', approvedAt: '2026-03-11T15:30:00Z' },
    createdAt: '2026-03-11T10:00:00Z', completedAt: '2026-03-11T16:00:00Z', inventoryVerified: true,
  },
  {
    id: 'd2', negotiationRoomId: 'nr2', buyer: companies[3], seller: companies[4], product: products[1],
    finalOffer: { price: 6.3, quantity: 800, deliveryDate: '2026-03-22', paymentTerms: 'Net 15' },
    status: 'buyer_approved',
    buyerApproval: { approved: true, approvedBy: 'Sarah Chen', approvedAt: '2026-03-13T12:00:00Z' },
    createdAt: '2026-03-13T11:31:00Z', inventoryVerified: false,
  },
  {
    id: 'd3', negotiationRoomId: 'nr_old1', buyer: companies[7], seller: companies[0], product: products[3],
    finalOffer: { price: 4.0, quantity: 1200, deliveryDate: '2026-03-18', paymentTerms: 'Net 30' },
    status: 'pending_verification',
    buyerApproval: { approved: true, approvedBy: 'David Park', approvedAt: '2026-03-12T09:00:00Z' },
    sellerApproval: { approved: true, approvedBy: 'Emma Davis', approvedAt: '2026-03-12T10:30:00Z' },
    createdAt: '2026-03-12T08:00:00Z', inventoryVerified: false,
  },
  {
    id: 'd4', negotiationRoomId: 'nr_old2', buyer: companies[3], seller: companies[6], product: products[4],
    finalOffer: { price: 12.0, quantity: 50, deliveryDate: '2026-03-19', paymentTerms: 'Net 15' },
    status: 'completed',
    buyerApproval: { approved: true, approvedBy: 'Sarah Chen', approvedAt: '2026-03-10T11:00:00Z' },
    sellerApproval: { approved: true, approvedBy: 'Tom Rodriguez', approvedAt: '2026-03-10T13:00:00Z' },
    createdAt: '2026-03-10T08:00:00Z', completedAt: '2026-03-10T14:00:00Z', inventoryVerified: true,
  },
];

export const dashboardMetrics: DashboardMetrics = {
  totalDeals: 23, activeNegotiations: 5, pendingApprovals: 3,
  totalRevenue: 148750, successRate: 72, avgNegotiationTime: '2.4 hrs', inventoryUtilization: 68,
};

export const actionItems: ActionItem[] = [
  { id: 'act1', type: 'approval', title: 'Approve Strawberry Deal — SunHarvest', description: 'Green Basket Markets has approved. Awaiting seller (SunHarvest) approval for 800kg Fresh Strawberries at $6.30/kg.', priority: 'high', relatedDealId: 'd2', relatedNegotiationId: 'nr2', createdAt: '2026-03-13T12:00:00Z', status: 'pending' },
  { id: 'act2', type: 'review', title: 'Review Avocado Deal Terms', description: 'Avocado Hass deal between CityFresh Direct and Fresh Valley Farms pending inventory verification. Total value: $4,800.', priority: 'medium', relatedDealId: 'd3', createdAt: '2026-03-12T10:30:00Z', status: 'pending' },
  { id: 'act3', type: 'question', title: 'Agent Needs Guidance — Tomato Negotiation', description: "Tomato Specialist agent is asking: 'Seller is firm at $3.20/kg. Should I accept or hold at $3.00/kg?' Round 4/10.", priority: 'high', relatedNegotiationId: 'nr1', createdAt: '2026-03-13T14:22:00Z', status: 'pending' },
  { id: 'act4', type: 'alert', title: 'Strawberry Inventory Low', description: "SunHarvest Growers' strawberry inventory is at 93% allocated. Only 200kg remaining for new deals.", priority: 'medium', createdAt: '2026-03-13T13:00:00Z', status: 'pending' },
  { id: 'act5', type: 'approval', title: 'New Match Found — Baby Spinach', description: 'High-confidence match (91%) between NorthStar Groceries and Pacific Produce Co. for Baby Spinach. Approve to start negotiation.', priority: 'medium', relatedNegotiationId: 'nr3', createdAt: '2026-03-13T10:30:00Z', status: 'pending' },
];
