import { motion } from 'framer-motion';
import {
  GitCompare, ArrowRight, MapPin, Calendar,
  Zap, Package, Clock,
  TrendingUp, BarChart3,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/common/StatusBadge';
import { ProgressBar } from '../components/common/ProgressBar';
import {
  cn, formatCurrency, formatDate, getRelativeTime,
  getMatchScoreColor, getMatchScoreBg, getCategoryIcon,
} from '../utils/helpers';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function MatchingPage() {
  const { matches } = useStore();

  const activeMatches = matches.filter((m) => m.status === 'negotiating').length;
  const pendingMatches = matches.filter((m) => m.status === 'pending').length;
  const avgScore = Math.round(matches.reduce((s, m) => s + m.matchScore, 0) / matches.length);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 tracking-tight">Matching Engine</h1>
          <p className="text-sm text-surface-500 mt-1">AI-powered buyer-seller matching based on constraints and compatibility</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 text-white text-sm font-medium rounded-xl hover:bg-brand-700 transition-colors shadow-sm">
          <Zap className="w-4 h-4" />
          Run Matching
        </button>
      </div>

      {/* Summary */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-surface-200 p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center">
            <GitCompare className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-surface-900">{matches.length}</p>
            <p className="text-xs text-surface-500">Total Matches</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-success-50 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-success-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-success-600">{activeMatches}</p>
            <p className="text-xs text-surface-500">Negotiating</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-warning-50 flex items-center justify-center">
            <Clock className="w-5 h-5 text-warning-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-warning-600">{pendingMatches}</p>
            <p className="text-xs text-surface-500">Pending Review</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent-violet/10 flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-accent-violet" />
          </div>
          <div>
            <p className="text-2xl font-bold text-accent-violet">{avgScore}%</p>
            <p className="text-xs text-surface-500">Avg Match Score</p>
          </div>
        </div>
      </motion.div>

      {/* Match Cards */}
      <div className="space-y-4">
        {matches.map((match) => (
          <motion.div
            key={match.id}
            variants={item}
            className="bg-white rounded-2xl border border-surface-200 hover:shadow-card transition-all duration-200 overflow-hidden"
          >
            <div className="p-5">
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{getCategoryIcon(match.sellerInventory.product.category)}</span>
                  <div>
                    <h3 className="text-base font-semibold text-surface-900">{match.sellerInventory.product.name}</h3>
                    <p className="text-xs text-surface-400">Match #{match.id} · Found {getRelativeTime(match.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className={cn('px-4 py-2 rounded-xl border text-center', getMatchScoreBg(match.matchScore))}>
                    <p className={cn('text-2xl font-bold', getMatchScoreColor(match.matchScore))}>{match.matchScore}%</p>
                    <p className="text-[10px] uppercase tracking-wider font-medium text-surface-500">Match Score</p>
                  </div>
                  <StatusBadge
                    label={match.status === 'negotiating' ? 'Negotiating' : match.status === 'pending' ? 'Pending' : match.status}
                    colorClass={match.status === 'negotiating' ? 'bg-success-50 text-success-700 border-success-200' : 'bg-warning-50 text-warning-700 border-warning-200'}
                    pulse={match.status === 'negotiating'}
                    size="md"
                  />
                </div>
              </div>

              {/* Buyer ↔ Seller */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-4 mb-5">
                {/* Buyer Side */}
                <div className="bg-brand-50/50 rounded-xl p-4 border border-brand-100">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 rounded-lg bg-brand-100 flex items-center justify-center">
                      <Package className="w-3.5 h-3.5 text-brand-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-brand-700 uppercase tracking-wider">Buyer (Demand)</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-surface-500">Quantity</span>
                      <span className="font-medium text-surface-900">{match.buyerInventory.quantity.toLocaleString()} {match.buyerInventory.product.unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-surface-500">Price Range</span>
                      <span className="font-medium text-surface-900">{formatCurrency(match.buyerInventory.priceRange.min)} – {formatCurrency(match.buyerInventory.priceRange.max)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-surface-500">Target Price</span>
                      <span className="font-semibold text-brand-700">{formatCurrency(match.buyerInventory.targetPrice)}/kg</span>
                    </div>
                    <div className="flex items-center gap-1 text-surface-500">
                      <MapPin className="w-3 h-3" /> {match.buyerInventory.location}
                    </div>
                    <div className="flex items-center gap-1 text-surface-500">
                      <Calendar className="w-3 h-3" /> {formatDate(match.buyerInventory.availableFrom)} – {formatDate(match.buyerInventory.availableTo)}
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-surface-100 flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-surface-400" />
                  </div>
                </div>

                {/* Seller Side */}
                <div className="bg-success-50/50 rounded-xl p-4 border border-success-100">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 rounded-lg bg-success-100 flex items-center justify-center">
                      <Package className="w-3.5 h-3.5 text-success-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-success-700 uppercase tracking-wider">Seller (Supply)</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-surface-500">Available Qty</span>
                      <span className="font-medium text-surface-900">{match.sellerInventory.availableQuantity.toLocaleString()} {match.sellerInventory.product.unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-surface-500">Price Range</span>
                      <span className="font-medium text-surface-900">{formatCurrency(match.sellerInventory.priceRange.min)} – {formatCurrency(match.sellerInventory.priceRange.max)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-surface-500">Target Price</span>
                      <span className="font-semibold text-success-700">{formatCurrency(match.sellerInventory.targetPrice)}/kg</span>
                    </div>
                    <div className="flex items-center gap-1 text-surface-500">
                      <MapPin className="w-3 h-3" /> {match.sellerInventory.location}
                    </div>
                    <div className="flex items-center gap-1 text-surface-500">
                      <Calendar className="w-3 h-3" /> {formatDate(match.sellerInventory.availableFrom)} – {formatDate(match.sellerInventory.availableTo)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Match Factors */}
              <div>
                <h4 className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-3">Match Factors</h4>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {match.matchFactors.map((factor) => (
                    <div key={factor.factor} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-surface-600">{factor.factor}</span>
                        <span className={cn('text-xs font-bold', getMatchScoreColor(factor.score))}>{factor.score}%</span>
                      </div>
                      <ProgressBar
                        value={factor.score}
                        size="sm"
                        color={factor.score >= 85 ? 'bg-success-400' : factor.score >= 70 ? 'bg-warning-400' : 'bg-danger-400'}
                      />
                      <p className="text-[10px] text-surface-400 leading-tight">{factor.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Match Explainability */}
              <div className="mt-4 p-3.5 bg-gradient-to-r from-brand-50 to-surface-50 rounded-xl border border-brand-100">
                <p className="text-[11px] font-semibold text-brand-700 uppercase tracking-wider mb-1.5">Why This Match</p>
                <p className="text-xs text-surface-700 leading-relaxed">
                  Matched because price ranges overlap by <strong>{formatCurrency(Math.min(match.buyerInventory.priceRange.max, match.sellerInventory.priceRange.max) - Math.max(match.buyerInventory.priceRange.min, match.sellerInventory.priceRange.min))}/kg</strong>,
                  buyer demand ({match.buyerInventory.quantity.toLocaleString()}kg) fits within seller capacity ({match.sellerInventory.availableQuantity.toLocaleString()}kg),
                  and delivery windows align with <strong>{match.matchFactors.find(f => f.factor === 'Timing')?.score || 0}%</strong> overlap.
                  {match.sellerInventory.product.specifications.organic && ' Seller meets organic certification requirements.'}
                  {match.matchScore >= 85 && ' High confidence — recommend fast-tracking to negotiation.'}
                </p>
              </div>

              {/* Actions */}
              {match.status === 'pending' && (
                <div className="mt-4 pt-4 border-t border-surface-100 flex items-center justify-end gap-3">
                  <button className="px-4 py-2 text-sm font-medium text-surface-600 bg-surface-50 border border-surface-200 rounded-xl hover:bg-surface-100 transition-colors">
                    Dismiss
                  </button>
                  <button className="px-4 py-2 text-sm font-medium text-white bg-brand-600 rounded-xl hover:bg-brand-700 transition-colors shadow-sm">
                    Start Negotiation
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
        {matches.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-surface-50 flex items-center justify-center mb-4">
              <GitCompare className="w-8 h-8 text-surface-400" />
            </div>
            <h3 className="text-lg font-semibold text-surface-900 mb-1">No matches found</h3>
            <p className="text-sm text-surface-500 max-w-sm mb-6">The matching engine hasn't found any compatible buyer-seller pairs yet. Add more inventory or adjust your constraints.</p>
            <button className="px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 transition-colors">
              Run Matching
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
