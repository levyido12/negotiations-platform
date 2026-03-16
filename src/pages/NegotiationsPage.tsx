import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  DollarSign, Package, Truck, CreditCard, X, Send,
  CheckCircle2, XCircle, AlertCircle, Star,
  Activity, Edit3,
  ChevronRight, Gauge, HelpCircle,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/common/StatusBadge';
import { ProgressBar } from '../components/common/ProgressBar';
import {
  cn, formatCurrency, formatTime, getRelativeTime, getCategoryIcon,
} from '../utils/helpers';
import type { NegotiationRoom, NegotiationMessage } from '../types';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

// PRD-compliant state labels
function getStateLabel(status: string): string {
  switch (status) {
    case 'active': return 'Negotiation in Progress';
    case 'pending_deal': return 'Pending Deal Formation';
    case 'awaiting_approval': return 'Awaiting Your Approval';
    case 'approved': return 'Approved \u2014 Pending Registration';
    case 'rejected': return 'Negotiation Ended \u2014 No Agreement';
    case 'no_deal': return 'Negotiation Ended \u2014 No Agreement';
    case 'expired': return 'Closed \u2014 Expired';
    default: return status;
  }
}

function getStateLabelColor(status: string): string {
  switch (status) {
    case 'active': return 'bg-success-50 text-success-700 border-success-200';
    case 'awaiting_approval': return 'bg-warning-50 text-warning-700 border-warning-200';
    case 'approved': return 'bg-brand-50 text-brand-700 border-brand-200';
    case 'rejected':
    case 'no_deal': return 'bg-danger-50 text-danger-700 border-danger-200';
    default: return 'bg-surface-100 text-surface-600 border-surface-200';
  }
}

function MessageBubble({ message }: { message: NegotiationMessage }) {
  if (message.type === 'system') {
    return (
      <div className="flex justify-center my-4">
        <div className="bg-surface-100 text-surface-500 text-[11px] px-4 py-2 rounded-full max-w-md text-center font-medium">
          {message.content}
        </div>
      </div>
    );
  }

  const isBuyer = message.sender === 'buyer_agent';
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('flex gap-2.5 mb-5', isBuyer ? 'justify-start' : 'justify-end')}
    >
      {isBuyer && (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center flex-shrink-0 mt-1">
          <Bot className="w-4 h-4 text-brand-600" />
        </div>
      )}
      <div className={cn('max-w-[70%]', isBuyer ? 'items-start' : 'items-end')}>
        <div className={cn(
          'rounded-2xl px-4 py-3 text-sm leading-relaxed',
          isBuyer
            ? 'bg-white border border-surface-200 text-surface-800 rounded-tl-md shadow-sm'
            : 'bg-gradient-to-r from-surface-800 to-surface-900 text-white rounded-tr-md shadow-md'
        )}>
          <p>{message.content}</p>
        </div>

        {message.offer && (
          <div className={cn(
            'rounded-xl border p-3.5 text-xs space-y-2 mt-2 shadow-sm',
            isBuyer ? 'bg-white border-surface-200' : 'bg-surface-50 border-surface-200'
          )}>
            <div className="flex items-center gap-1.5 font-bold text-surface-900">
              {message.type === 'accept' ? (
                <><CheckCircle2 className="w-3.5 h-3.5 text-success-500" /> Deal Accepted</>
              ) : message.type === 'reject' ? (
                <><XCircle className="w-3.5 h-3.5 text-danger-500" /> Offer Rejected</>
              ) : (
                <><DollarSign className="w-3.5 h-3.5 text-brand-500" /> {message.type === 'offer' ? 'Opening Offer' : 'Counter Offer'}</>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5">
                <DollarSign className="w-3 h-3 text-surface-400" />
                <span className="text-surface-500">Price:</span>
                <span className="font-bold text-surface-900">{formatCurrency(message.offer.price)}/kg</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Package className="w-3 h-3 text-surface-400" />
                <span className="text-surface-500">Qty:</span>
                <span className="font-bold text-surface-900">{message.offer.quantity.toLocaleString()} kg</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-3 h-3 text-surface-400" />
                <span className="text-surface-500">Delivery:</span>
                <span className="font-bold text-surface-900">{new Date(message.offer.deliveryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CreditCard className="w-3 h-3 text-surface-400" />
                <span className="text-surface-500">Terms:</span>
                <span className="font-bold text-surface-900">{message.offer.paymentTerms}</span>
              </div>
            </div>
            <div className="pt-2 border-t border-surface-100 text-surface-600 font-bold flex items-center justify-between">
              <span>Total Value</span>
              <span className="text-surface-900">{formatCurrency(message.offer.price * message.offer.quantity)}</span>
            </div>
          </div>
        )}

        {message.reasoning && (
          <div className={cn(
            'text-[10px] px-3 py-1.5 rounded-lg mt-1.5 flex items-start gap-1.5',
            isBuyer ? 'bg-surface-50 text-surface-400' : 'bg-surface-50 text-surface-400'
          )}>
            <Gauge className="w-3 h-3 mt-0.5 flex-shrink-0" />
            <span className="italic">{message.reasoning}</span>
          </div>
        )}

        <span className="text-[10px] text-surface-400 px-1 mt-1 block">{formatTime(message.timestamp)}</span>
      </div>
      {!isBuyer && (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-success-100 to-emerald-200 flex items-center justify-center flex-shrink-0 mt-1">
          <Bot className="w-4 h-4 text-success-600" />
        </div>
      )}
    </motion.div>
  );
}

// Deal Snapshot Panel (right sidebar in room view)
function DealSnapshotPanel({ room }: { room: NegotiationRoom }) {
  const matchScore = room.match.matchScore;
  const utilityScore = room.currentOffer
    ? Math.min(Math.round(((room.currentOffer.price - room.match.sellerInventory.priceRange.min) / (room.match.sellerInventory.priceRange.max - room.match.sellerInventory.priceRange.min)) * 100), 100)
    : 0;
  const distanceFromGoal = room.currentOffer
    ? Math.round(Math.abs(room.currentOffer.price - room.match.sellerInventory.targetPrice) / room.match.sellerInventory.targetPrice * 100)
    : 0;
  const inventoryPct = Math.round((room.match.sellerInventory.availableQuantity / room.match.sellerInventory.quantity) * 100);

  return (
    <div className="w-[300px] flex-shrink-0 bg-gradient-to-b from-surface-50 to-white border-l border-surface-200 flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-surface-100">
        <p className="text-[10px] font-semibold text-surface-400 uppercase tracking-widest mb-1">Deal Snapshot</p>
        <p className="text-xs text-surface-500">Live negotiation metrics</p>
      </div>

      {/* Current Best Offer */}
      {room.currentOffer && (
        <div className="p-4 border-b border-surface-100">
          <p className="text-[10px] font-semibold text-surface-400 uppercase tracking-widest mb-3">Current Offer</p>
          <div className="bg-white rounded-xl border border-surface-200 p-3 space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-xs text-surface-500">Price</span>
              <span className="text-base font-bold text-surface-900">{formatCurrency(room.currentOffer.price)}/kg</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-surface-500">Quantity</span>
              <span className="text-sm font-semibold text-surface-900">{room.currentOffer.quantity.toLocaleString()} kg</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-surface-500">Delivery</span>
              <span className="text-sm font-semibold text-surface-900">{new Date(room.currentOffer.deliveryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-surface-500">Payment</span>
              <span className="text-sm font-semibold text-surface-900">{room.currentOffer.paymentTerms}</span>
            </div>
            <div className="pt-2 border-t border-surface-100 flex justify-between items-center">
              <span className="text-xs font-semibold text-surface-600">Total</span>
              <span className="text-lg font-bold text-brand-600">{formatCurrency(room.currentOffer.price * room.currentOffer.quantity)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Utility & Distance */}
      <div className="p-4 border-b border-surface-100 space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-semibold text-surface-400 uppercase tracking-widest">Utility Score</span>
            <span className={cn('text-sm font-bold', utilityScore >= 70 ? 'text-success-600' : utilityScore >= 40 ? 'text-warning-600' : 'text-danger-600')}>{utilityScore}/100</span>
          </div>
          <div className="h-2.5 bg-surface-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${utilityScore}%` }}
              transition={{ duration: 0.8 }}
              className={cn('h-full rounded-full', utilityScore >= 70 ? 'bg-gradient-to-r from-success-400 to-success-500' : utilityScore >= 40 ? 'bg-gradient-to-r from-warning-400 to-warning-500' : 'bg-gradient-to-r from-danger-400 to-danger-500')}
            />
          </div>
        </div>

        {/* Utility Decomposition */}
        <div className="mt-3">
          <button
            className="text-[10px] font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1"
            onClick={() => {
              const el = document.getElementById(`decomp-${room.id}`);
              if (el) el.classList.toggle('hidden');
            }}
          >
            <ChevronRight className="w-3 h-3" /> Show breakdown
          </button>
          <div id={`decomp-${room.id}`} className="hidden mt-2 space-y-2">
            {[
              { label: 'Price', value: Math.min(Math.round(((room.currentOffer?.price || 0) - room.match.sellerInventory.priceRange.min) / (room.match.sellerInventory.priceRange.max - room.match.sellerInventory.priceRange.min) * 100), 100), color: 'bg-brand-500' },
              { label: 'Quantity Fit', value: Math.min(Math.round((room.currentOffer?.quantity || 0) / room.match.sellerInventory.constraints.maxQuantityPerDeal * 100), 100), color: 'bg-accent-violet' },
              { label: 'Delivery', value: 85, color: 'bg-success-500' },
              { label: 'Payment Terms', value: room.currentOffer?.paymentTerms === 'Net 15' ? 90 : room.currentOffer?.paymentTerms === 'Net 30' ? 70 : 50, color: 'bg-warning-500' },
            ].map((attr) => (
              <div key={attr.label}>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-surface-500">{attr.label}</span>
                  <span className="font-bold text-surface-700">{attr.value}%</span>
                </div>
                <div className="h-1.5 bg-surface-200 rounded-full overflow-hidden mt-0.5">
                  <div className={cn('h-full rounded-full', attr.color)} style={{ width: `${attr.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-semibold text-surface-400 uppercase tracking-widest">Distance from Goal</span>
            <span className={cn('text-sm font-bold', distanceFromGoal <= 5 ? 'text-success-600' : distanceFromGoal <= 15 ? 'text-warning-600' : 'text-danger-600')}>{distanceFromGoal}%</span>
          </div>
          <div className="h-2.5 bg-surface-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100 - distanceFromGoal, 100)}%` }}
              transition={{ duration: 0.8 }}
              className={cn('h-full rounded-full', distanceFromGoal <= 5 ? 'bg-gradient-to-r from-success-400 to-success-500' : distanceFromGoal <= 15 ? 'bg-gradient-to-r from-warning-400 to-warning-500' : 'bg-gradient-to-r from-danger-400 to-danger-500')}
            />
          </div>
          <p className="text-[10px] text-surface-400 mt-1">Target: {formatCurrency(room.match.sellerInventory.targetPrice)}/kg</p>
        </div>
      </div>

      {/* Match & Inventory */}
      <div className="p-4 space-y-4">
        <div>
          <p className="text-[10px] font-semibold text-surface-400 uppercase tracking-widest mb-2">Match Score</p>
          <div className="flex items-center gap-3">
            <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold border',
              matchScore >= 85 ? 'bg-success-50 text-success-700 border-success-200' : matchScore >= 70 ? 'bg-warning-50 text-warning-700 border-warning-200' : 'bg-danger-50 text-danger-700 border-danger-200'
            )}>
              {matchScore}
            </div>
            <div className="flex-1">
              <ProgressBar value={matchScore} color={matchScore >= 85 ? 'bg-success-500' : matchScore >= 70 ? 'bg-warning-500' : 'bg-danger-500'} size="sm" />
              <p className="text-[10px] text-surface-400 mt-1">{matchScore >= 85 ? 'Strong match' : matchScore >= 70 ? 'Good match' : 'Fair match'}</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-[10px] font-semibold text-surface-400 uppercase tracking-widest mb-2">Inventory Status</p>
          <div className="bg-white rounded-xl border border-surface-200 p-3">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-surface-500">Available</span>
              <span className="font-semibold text-surface-900">{room.match.sellerInventory.availableQuantity.toLocaleString()} kg</span>
            </div>
            <ProgressBar value={inventoryPct} color={inventoryPct > 50 ? 'bg-success-500' : inventoryPct > 20 ? 'bg-warning-500' : 'bg-danger-500'} size="sm" showLabel />
            {inventoryPct < 30 && (
              <div className="flex items-center gap-1 mt-2 text-[10px] text-warning-600 font-medium">
                <AlertCircle className="w-3 h-3" /> Low inventory risk
              </div>
            )}
          </div>
        </div>

        <div>
          <p className="text-[10px] font-semibold text-surface-400 uppercase tracking-widest mb-2">Negotiation Progress</p>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-surface-500">Round {room.rounds}/{room.maxRounds}</span>
            <span className="font-semibold text-surface-900">{Math.round((room.rounds / room.maxRounds) * 100)}%</span>
          </div>
          <ProgressBar value={(room.rounds / room.maxRounds) * 100} color="bg-brand-500" size="sm" />
        </div>
      </div>

      {/* PRD Notice */}
      {room.status === 'awaiting_approval' && (
        <div className="mx-4 mb-4 p-3 bg-warning-50 border border-warning-200 rounded-xl">
          <p className="text-[10px] text-warning-700 font-medium leading-relaxed">
            Approval does not finalize this deal. Finalization occurs only after system registration.
          </p>
        </div>
      )}
    </div>
  );
}

function NegotiationRoomView({ room, onClose }: { room: NegotiationRoom; onClose: () => void }) {
  const [clarification, setClarification] = useState('');
  const [showModification, setShowModification] = useState(false);
  const [rankingScore, setRankingScore] = useState(0);
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [modTerms, setModTerms] = useState({
    price: room.currentOffer?.price || 0,
    quantity: room.currentOffer?.quantity || 0,
    deliveryDate: room.currentOffer?.deliveryDate || '',
    paymentTerms: room.currentOffer?.paymentTerms || '',
  });

  const product = room.match.sellerInventory.product;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="bg-white rounded-2xl border border-surface-200 flex h-[calc(100vh-160px)] overflow-hidden shadow-card"
    >
      <div className="flex-1 flex flex-col min-w-0">
        {/* Status Header */}
        <div className="px-5 py-4 border-b border-surface-100 bg-gradient-to-r from-white to-surface-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-surface-50 to-surface-100 border border-surface-200 flex items-center justify-center text-lg">
                {getCategoryIcon(product.category)}
              </div>
              <div>
                <h3 className="text-sm font-bold text-surface-900">{product.name}</h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-[11px] text-surface-400">
                    {room.buyerAgent.name} <span className="text-surface-300">vs</span> {room.sellerAgent.name}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge label={getStateLabel(room.status)} colorClass={getStateLabelColor(room.status)} pulse={room.status === 'active'} size="md" />
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-surface-50 transition-colors">
                <X className="w-4 h-4 text-surface-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Participants */}
        <div className="px-5 py-2.5 bg-surface-50/50 border-b border-surface-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center">
              <Bot className="w-3 h-3 text-brand-600" />
            </div>
            <span className="font-medium text-surface-700">{room.buyerAgent.name}</span>
            <span className="text-surface-400">(Buyer)</span>
          </div>
          <div className="flex items-center gap-1.5 text-surface-300">
            <Activity className="w-3.5 h-3.5" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium text-surface-700">{room.sellerAgent.name}</span>
            <span className="text-surface-400">(Seller)</span>
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-success-100 to-emerald-200 flex items-center justify-center">
              <Bot className="w-3 h-3 text-success-600" />
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {room.messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
        </div>

        {/* Supervisor Controls */}
        {room.status === 'active' && (
          <div className="px-5 py-3 border-t border-surface-200 bg-white">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <HelpCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                <input
                  type="text"
                  value={clarification}
                  onChange={(e) => setClarification(e.target.value)}
                  placeholder="Send clarification to your agent..."
                  className="w-full pl-10 pr-10 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-surface-100 text-brand-500">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {room.status === 'awaiting_approval' && !showModification && !showApproveConfirm && (
          <div className="px-5 py-4 border-t border-surface-200 bg-gradient-to-r from-warning-50 to-white">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-warning-600 flex-shrink-0" />
              <p className="text-sm font-medium text-warning-700 flex-1">Deal terms agreed by agents. Your approval is required.</p>
              <button
                onClick={() => setShowApproveConfirm(true)}
                className="px-4 py-2 bg-gradient-to-r from-success-600 to-success-700 text-white text-sm font-medium rounded-xl hover:from-success-700 hover:to-success-800 transition-all shadow-sm"
              >
                Approve
              </button>
              <button
                onClick={() => setShowModification(true)}
                className="px-4 py-2 bg-white border border-surface-300 text-sm font-medium text-surface-700 rounded-xl hover:bg-surface-50 transition-colors flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" /> Modify
              </button>
              <button className="px-4 py-2 bg-white border border-danger-200 text-sm font-medium text-danger-600 rounded-xl hover:bg-danger-50 transition-colors">
                Reject
              </button>
            </div>
          </div>
        )}

        {/* Approve with ranking */}
        {showApproveConfirm && (
          <div className="px-5 py-4 border-t border-surface-200 bg-gradient-to-r from-success-50 to-white animate-fade-in">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-sm font-semibold text-surface-900">Rate this negotiation</p>
                <p className="text-[11px] text-surface-400">Required before approval</p>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => setRankingScore(s)}
                    className="p-0.5 transition-transform hover:scale-110"
                  >
                    <Star className={cn('w-6 h-6', s <= rankingScore ? 'text-warning-500 fill-warning-500' : 'text-surface-300')} />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <button onClick={() => setShowApproveConfirm(false)} className="px-3 py-1.5 text-sm text-surface-500 hover:text-surface-700">Cancel</button>
                <button
                  disabled={rankingScore === 0}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-xl transition-all',
                    rankingScore > 0 ? 'bg-success-600 text-white hover:bg-success-700 shadow-sm' : 'bg-surface-200 text-surface-400 cursor-not-allowed'
                  )}
                >
                  Confirm Approval
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Structured Modification Form */}
        {showModification && (
          <div className="px-5 py-4 border-t border-surface-200 bg-gradient-to-r from-brand-50 to-white animate-fade-in">
            <div className="flex items-center gap-2 mb-3">
              <Edit3 className="w-4 h-4 text-brand-600" />
              <p className="text-sm font-semibold text-surface-900">Request Modification</p>
              <p className="text-[11px] text-surface-400 ml-1">Edit specific terms to send back to agents</p>
            </div>
            <div className="grid grid-cols-4 gap-3 mb-3">
              <div>
                <label className="text-[10px] font-semibold text-surface-500 uppercase tracking-wider">Price ($/kg)</label>
                <input type="number" step="0.1" value={modTerms.price} onChange={(e) => setModTerms({ ...modTerms, price: parseFloat(e.target.value) })} className="mt-1 w-full px-3 py-2 bg-white border border-surface-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
              </div>
              <div>
                <label className="text-[10px] font-semibold text-surface-500 uppercase tracking-wider">Quantity (kg)</label>
                <input type="number" value={modTerms.quantity} onChange={(e) => setModTerms({ ...modTerms, quantity: parseInt(e.target.value) })} className="mt-1 w-full px-3 py-2 bg-white border border-surface-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
              </div>
              <div>
                <label className="text-[10px] font-semibold text-surface-500 uppercase tracking-wider">Delivery Date</label>
                <input type="date" value={modTerms.deliveryDate} onChange={(e) => setModTerms({ ...modTerms, deliveryDate: e.target.value })} className="mt-1 w-full px-3 py-2 bg-white border border-surface-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
              </div>
              <div>
                <label className="text-[10px] font-semibold text-surface-500 uppercase tracking-wider">Payment Terms</label>
                <select value={modTerms.paymentTerms} onChange={(e) => setModTerms({ ...modTerms, paymentTerms: e.target.value })} className="mt-1 w-full px-3 py-2 bg-white border border-surface-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20">
                  <option>Net 15</option>
                  <option>Net 30</option>
                  <option>Net 45</option>
                  <option>COD</option>
                </select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button onClick={() => setShowModification(false)} className="px-3 py-1.5 text-sm text-surface-500 hover:text-surface-700">Cancel</button>
              <button className="px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-xl hover:bg-brand-700 transition-colors shadow-sm">
                Send Modification Request
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Deal Snapshot Panel */}
      <DealSnapshotPanel room={room} />
    </motion.div>
  );
}

export function NegotiationsPage() {
  const { negotiations } = useStore();
  const [selectedRoom, setSelectedRoom] = useState<NegotiationRoom | null>(null);

  const liveCount = negotiations.filter((n) => n.status === 'active').length;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-5">
      {/* Live bar */}
      <motion.div variants={item} className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success-400" />
          </span>
          <span className="text-sm font-bold text-surface-900">{liveCount} Live</span>
        </div>
        <span className="text-xs text-surface-400">{negotiations.length} total rooms</span>
        <div className="flex-1 h-px bg-surface-200" />
      </motion.div>

      {selectedRoom ? (
        <NegotiationRoomView room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {negotiations.map((room) => {
            const product = room.match.sellerInventory.product;
            const progress = (room.rounds / room.maxRounds) * 100;
            return (
              <motion.div
                key={room.id}
                variants={item}
                onClick={() => setSelectedRoom(room)}
                className={cn(
                  'bg-white rounded-2xl border overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-card-hover group',
                  room.status === 'active' ? 'border-success-200 hover:border-success-300' : 'border-surface-200 hover:border-surface-300'
                )}
              >
                <div className={cn('h-1', room.status === 'active' ? 'bg-gradient-to-r from-success-400 to-success-500' : 'bg-gradient-to-r from-warning-400 to-warning-500')} />
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-surface-50 to-surface-100 border border-surface-200 flex items-center justify-center text-xl">
                      {getCategoryIcon(product.category)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-surface-900 group-hover:text-brand-700 transition-colors">{product.name}</h3>
                      <p className="text-[11px] text-surface-400">
                        {room.buyerAgent.name} <span className="text-surface-300">vs</span> {room.sellerAgent.name}
                      </p>
                    </div>
                    <StatusBadge label={getStateLabel(room.status)} colorClass={getStateLabelColor(room.status)} pulse={room.status === 'active'} />
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="text-center">
                      <p className="text-[10px] text-surface-400 uppercase">Round</p>
                      <p className="text-sm font-bold text-surface-900">{room.rounds}/{room.maxRounds}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-surface-400 uppercase">Price</p>
                      <p className="text-sm font-bold text-surface-900">{room.currentOffer ? formatCurrency(room.currentOffer.price) : '\u2014'}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-surface-400 uppercase">Match</p>
                      <p className="text-sm font-bold text-surface-900">{room.match.matchScore}%</p>
                    </div>
                  </div>

                  <ProgressBar value={progress} color={room.status === 'active' ? 'bg-success-500' : 'bg-warning-500'} size="sm" />

                  <div className="flex items-center justify-between mt-3 text-[11px] text-surface-400">
                    <span>{getRelativeTime(room.updatedAt)}</span>
                    <span className="font-medium text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                      Enter Room <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
          {negotiations.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 rounded-2xl bg-surface-50 flex items-center justify-center mb-4">
                <Bot className="w-8 h-8 text-surface-400" />
              </div>
              <h3 className="text-lg font-semibold text-surface-900 mb-1">No active negotiations</h3>
              <p className="text-sm text-surface-500 max-w-sm">Your agents are idle. Run the matching engine to find buyer-seller pairs and start negotiations.</p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
