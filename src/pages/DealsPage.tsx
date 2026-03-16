import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Handshake, CheckCircle2, Clock,
  ArrowRight, Building2, Package, DollarSign, Truck,
  CreditCard, ShieldCheck, Loader2, Star, MessageSquare, Send,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/common/StatusBadge';
import { ProgressBar } from '../components/common/ProgressBar';
import type { Deal, DealStatus } from '../types';
import {
  cn, formatCurrency, formatDate, formatDateTime,
  getDealStatusColor, getDealStatusLabel, getCategoryIcon,
} from '../utils/helpers';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

/* ─── Star Rating Widget ──────────────────────────────────────── */

function StarRating({
  value,
  onChange,
  readonly = false,
  size = 'md',
}: {
  value: number;
  onChange?: (v: number) => void;
  readonly?: boolean;
  size?: 'sm' | 'md';
}) {
  const [hovered, setHovered] = useState(0);
  const sz = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = readonly ? star <= value : star <= (hovered || value);
        return (
          <button
            key={star}
            type="button"
            disabled={readonly}
            className={cn(
              'transition-colors',
              readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110 transition-transform',
            )}
            onMouseEnter={() => !readonly && setHovered(star)}
            onMouseLeave={() => !readonly && setHovered(0)}
            onClick={() => onChange?.(star)}
          >
            <Star
              className={cn(
                sz,
                filled
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-transparent text-surface-300',
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

/* ─── Approval Step ───────────────────────────────────────────── */

function ApprovalStep({
  label,
  approved,
  approvedBy,
  approvedAt,
  pending,
  stepIndex,
}: {
  label: string;
  approved?: boolean;
  approvedBy?: string;
  approvedAt?: string;
  pending?: boolean;
  stepIndex: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: stepIndex * 0.08, duration: 0.25 }}
      className={cn(
        'flex items-center gap-3 p-3 rounded-xl border transition-all duration-300',
        approved
          ? 'bg-success-50 border-success-200 shadow-sm'
          : pending
            ? 'bg-warning-50 border-warning-200 shadow-sm ring-1 ring-warning-200/50'
            : 'bg-surface-50 border-surface-200',
      )}
    >
      {approved ? (
        <CheckCircle2 className="w-5 h-5 text-success-500 flex-shrink-0" />
      ) : pending ? (
        <Clock className="w-5 h-5 text-warning-500 flex-shrink-0 animate-pulse" />
      ) : (
        <div className="w-5 h-5 rounded-full border-2 border-surface-300 flex-shrink-0" />
      )}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-surface-900">{label}</p>
        {approved && approvedBy && (
          <p className="text-xs text-surface-500 truncate">
            by {approvedBy} · {approvedAt ? formatDateTime(approvedAt) : ''}
          </p>
        )}
        {pending && <p className="text-xs text-warning-600">Awaiting approval</p>}
      </div>
    </motion.div>
  );
}

/* ─── Pipeline Progress Helpers ───────────────────────────────── */

function getPipelineProgress(deal: Deal): number {
  const statusProgress: Record<DealStatus, number> = {
    pending_approval: 10,
    buyer_approved: 30,
    seller_approved: 30,
    both_approved: 60,
    pending_verification: 75,
    completed: 100,
    rejected: 0,
    cancelled: 0,
  };
  return statusProgress[deal.status] ?? 0;
}

function getPipelineColor(deal: Deal): string {
  if (deal.status === 'completed') return 'bg-success-500';
  if (deal.status === 'rejected' || deal.status === 'cancelled') return 'bg-danger-500';
  return 'bg-brand-500';
}

/* ─── Card Gradient by Status ─────────────────────────────────── */

function getHeaderGradient(status: DealStatus): string {
  switch (status) {
    case 'completed':
      return 'bg-gradient-to-r from-success-600 to-emerald-500';
    case 'rejected':
    case 'cancelled':
      return 'bg-gradient-to-r from-danger-600 to-rose-500';
    case 'both_approved':
    case 'pending_verification':
      return 'bg-gradient-to-r from-brand-600 to-indigo-500';
    default:
      return 'bg-gradient-to-r from-surface-700 to-surface-600';
  }
}

/* ─── PRD-compliant label ─────────────────────────────────────── */

function getPrdStatusLabel(status: DealStatus): string {
  switch (status) {
    case 'both_approved':
      return 'Approved \u2014 Pending Registration';
    case 'pending_verification':
      return 'Approved \u2014 Verifying Inventory';
    case 'completed':
      return 'Registered';
    default:
      return getDealStatusLabel(status);
  }
}

/* ─── Post-Deal Feedback Section ──────────────────────────────── */

function PostDealFeedback({ dealId: _dealId }: { dealId: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [error, setError] = useState('');

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 p-4 rounded-xl bg-success-50 border border-success-200"
      >
        <CheckCircle2 className="w-5 h-5 text-success-500" />
        <span className="text-sm font-medium text-success-700">Feedback submitted — thank you!</span>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3 p-4 rounded-xl bg-surface-50 border border-surface-200">
      <div className="flex items-center gap-2 mb-1">
        <MessageSquare className="w-4 h-4 text-surface-500" />
        <h4 className="text-xs font-semibold text-surface-500 uppercase tracking-wider">
          Post-Deal Feedback
        </h4>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-surface-700">
          Execution Rating <span className="text-danger-500">*</span>
        </label>
        <StarRating value={rating} onChange={(v) => { setRating(v); setError(''); }} />
        {error && <p className="text-xs text-danger-500">{error}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-surface-700">Comments (optional)</label>
        <textarea
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          rows={2}
          placeholder="How was the deal execution?"
          className="w-full rounded-lg border border-surface-200 bg-white px-3 py-2 text-sm text-surface-900 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all resize-none"
        />
      </div>

      <button
        onClick={() => {
          if (rating === 0) {
            setError('Execution rating is required');
            return;
          }
          // In production this would persist via store / API
          setSubmitted(true);
        }}
        className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 active:bg-brand-800 transition-colors"
      >
        <Send className="w-3.5 h-3.5" />
        Submit Feedback
      </button>
    </div>
  );
}

/* ─── Supervisor Rating Widget ────────────────────────────────── */

function SupervisorRating({ dealId: _dealId }: { dealId: string }) {
  const [rating, setRating] = useState(0);

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
      <div className="flex-1">
        <p className="text-sm font-medium text-amber-900">
          Supervisor Ranking <span className="text-danger-500">*</span>
        </p>
        <p className="text-xs text-amber-600 mt-0.5">Required before approval</p>
      </div>
      <StarRating value={rating} onChange={setRating} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
/* ─── Main Page ───────────────────────────────────────────────── */
/* ═══════════════════════════════════════════════════════════════ */

export function DealsPage() {
  const { deals } = useStore();

  const completed = deals.filter((d) => d.status === 'completed').length;
  const pending = deals.filter((d) =>
    ['pending_approval', 'buyer_approved', 'seller_approved', 'both_approved', 'pending_verification'].includes(d.status),
  ).length;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 tracking-tight">Deals</h1>
          <p className="text-sm text-surface-500 mt-1">Track and manage your negotiated deals</p>
        </div>
      </div>

      {/* Summary Cards */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-surface-200 p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-surface-50 flex items-center justify-center">
            <Handshake className="w-5 h-5 text-surface-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-surface-900">{deals.length}</p>
            <p className="text-xs text-surface-500">Total Deals</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-success-50 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-success-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-success-600">{completed}</p>
            <p className="text-xs text-surface-500">Registered</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-warning-50 flex items-center justify-center">
            <Clock className="w-5 h-5 text-warning-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-warning-600">{pending}</p>
            <p className="text-xs text-surface-500">In Progress</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-brand-600">
              {formatCurrency(deals.reduce((sum, d) => sum + d.finalOffer.price * d.finalOffer.quantity, 0))}
            </p>
            <p className="text-xs text-surface-500">Total Value</p>
          </div>
        </div>
      </motion.div>

      {/* Deal Cards */}
      <div className="space-y-5">
        <AnimatePresence>
          {deals.map((deal) => {
            const dealValue = deal.finalOffer.price * deal.finalOffer.quantity;
            const progress = getPipelineProgress(deal);
            const isApprovalPhase: boolean = ['pending_approval', 'buyer_approved', 'seller_approved'].includes(deal.status);
            const isCompleted = deal.status === 'completed';

            return (
              <motion.div
                key={deal.id}
                variants={item}
                layout
                className="bg-white rounded-2xl border border-surface-200 hover:shadow-card transition-all duration-200 overflow-hidden"
              >
                {/* Gradient Header */}
                <div className={cn('px-5 py-4 flex items-center justify-between', getHeaderGradient(deal.status))}>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl" role="img" aria-label={deal.product.category}>
                      {getCategoryIcon(deal.product.category)}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">{deal.product.name}</h3>
                      <p className="text-xs text-white/70">
                        Deal #{deal.id} · Created {formatDate(deal.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-white">{formatCurrency(dealValue)}</span>
                    <StatusBadge
                      label={getPrdStatusLabel(deal.status)}
                      colorClass={getDealStatusColor(deal.status)}
                      size="md"
                      pulse={isApprovalPhase}
                    />
                  </div>
                </div>

                {/* Animated pipeline progress bar */}
                <ProgressBar value={progress} size="sm" color={getPipelineColor(deal)} />

                <div className="p-5 space-y-4">
                  {/* Parties */}
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-brand-50 flex items-center justify-center">
                        <Building2 className="w-3.5 h-3.5 text-brand-600" />
                      </div>
                      <div>
                        <p className="font-medium text-surface-900">{deal.buyer.name}</p>
                        <p className="text-[11px] text-surface-400">Buyer</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-surface-300" />
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-success-50 flex items-center justify-center">
                        <Building2 className="w-3.5 h-3.5 text-success-600" />
                      </div>
                      <div>
                        <p className="font-medium text-surface-900">{deal.seller.name}</p>
                        <p className="text-[11px] text-surface-400">Seller</p>
                      </div>
                    </div>
                  </div>

                  {/* Deal Terms */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="bg-surface-50 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-xs text-surface-500 mb-1">
                        <DollarSign className="w-3 h-3" /> Unit Price
                      </div>
                      <p className="text-sm font-bold text-surface-900">{formatCurrency(deal.finalOffer.price)}/kg</p>
                    </div>
                    <div className="bg-surface-50 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-xs text-surface-500 mb-1">
                        <Package className="w-3 h-3" /> Quantity
                      </div>
                      <p className="text-sm font-bold text-surface-900">{deal.finalOffer.quantity.toLocaleString()} kg</p>
                    </div>
                    <div className="bg-surface-50 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-xs text-surface-500 mb-1">
                        <Truck className="w-3 h-3" /> Delivery
                      </div>
                      <p className="text-sm font-bold text-surface-900">{formatDate(deal.finalOffer.deliveryDate)}</p>
                    </div>
                    <div className="bg-surface-50 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-xs text-surface-500 mb-1">
                        <CreditCard className="w-3 h-3" /> Payment
                      </div>
                      <p className="text-sm font-bold text-surface-900">{deal.finalOffer.paymentTerms}</p>
                    </div>
                  </div>

                  {/* Total Value - prominent */}
                  <div className="bg-gradient-to-r from-brand-50 to-indigo-50 rounded-xl p-4 flex items-center justify-between border border-brand-100">
                    <span className="text-sm font-medium text-brand-700">Total Deal Value</span>
                    <span className="text-xl font-bold text-brand-700">{formatCurrency(dealValue)}</span>
                  </div>

                  {/* Supervisor Ranking — visible on approval-phase deals */}
                  {isApprovalPhase && <SupervisorRating dealId={deal.id} />}

                  {/* Approval Pipeline */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-surface-500 uppercase tracking-wider">
                      Approval Pipeline
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                      <ApprovalStep
                        label="Buyer Approval"
                        approved={deal.buyerApproval?.approved}
                        approvedBy={deal.buyerApproval?.approvedBy}
                        approvedAt={deal.buyerApproval?.approvedAt}
                        pending={!deal.buyerApproval?.approved && deal.status !== 'rejected' && deal.status !== 'cancelled'}
                        stepIndex={0}
                      />
                      <ApprovalStep
                        label="Seller Approval"
                        approved={deal.sellerApproval?.approved}
                        approvedBy={deal.sellerApproval?.approvedBy}
                        approvedAt={deal.sellerApproval?.approvedAt}
                        pending={!deal.sellerApproval?.approved && deal.buyerApproval?.approved && deal.status !== 'rejected'}
                        stepIndex={1}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.16, duration: 0.25 }}
                        className={cn(
                          'flex items-center gap-3 p-3 rounded-xl border transition-all duration-300',
                          deal.inventoryVerified
                            ? 'bg-success-50 border-success-200 shadow-sm'
                            : deal.status === 'pending_verification' || deal.status === 'both_approved'
                              ? 'bg-warning-50 border-warning-200 shadow-sm ring-1 ring-warning-200/50'
                              : 'bg-surface-50 border-surface-200',
                        )}
                      >
                        {deal.inventoryVerified ? (
                          <ShieldCheck className="w-5 h-5 text-success-500 flex-shrink-0" />
                        ) : deal.status === 'pending_verification' || deal.status === 'both_approved' ? (
                          <Loader2 className="w-5 h-5 text-warning-500 flex-shrink-0 animate-spin" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-surface-300 flex-shrink-0" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-surface-900">Inventory Check</p>
                          {deal.inventoryVerified && <p className="text-xs text-success-600">Verified</p>}
                          {(deal.status === 'pending_verification' || deal.status === 'both_approved') && !deal.inventoryVerified && (
                            <p className="text-xs text-warning-600">Checking...</p>
                          )}
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.24, duration: 0.25 }}
                        className={cn(
                          'flex items-center gap-3 p-3 rounded-xl border transition-all duration-300',
                          isCompleted ? 'bg-success-50 border-success-200 shadow-sm' : 'bg-surface-50 border-surface-200',
                        )}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-success-500 flex-shrink-0" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-surface-300 flex-shrink-0" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-surface-900">Registered</p>
                          {deal.completedAt && <p className="text-xs text-success-600">{formatDate(deal.completedAt)}</p>}
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Post-Deal Feedback — only on completed deals */}
                  {isCompleted && <PostDealFeedback dealId={deal.id} />}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
