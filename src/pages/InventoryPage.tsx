import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Package, Plus, Filter, ArrowUpDown, MapPin, Calendar,
  Pause, Play, Search, BarChart3, Boxes, AlertTriangle,
  TrendingUp, Clock,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/common/StatusBadge';
import { ProgressBar } from '../components/common/ProgressBar';
import {
  cn, formatCurrency, formatDate, getCategoryIcon,
} from '../utils/helpers';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function InventoryPage() {
  const { inventory, updateInventoryItem, productAgents } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'paused'>('all');

  const filtered = inventory.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (searchQuery && !item.product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const totalQuantity = inventory.reduce((s, i) => s + i.quantity, 0);
  const totalAvailable = inventory.reduce((s, i) => s + i.availableQuantity, 0);
  const activeCount = inventory.filter((i) => i.status === 'active').length;
  const lowStockCount = inventory.filter((i) => (i.availableQuantity / i.quantity) < 0.2).length;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 tracking-tight">Inventory</h1>
          <p className="text-sm text-surface-500 mt-1">Manage your product supply and availability</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-brand-600 to-brand-700 text-white text-sm font-medium rounded-xl hover:from-brand-700 hover:to-brand-800 transition-all shadow-sm hover:shadow-md">
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Summary Strip */}
      <motion.div variants={item} className="bg-gradient-to-r from-surface-900 to-surface-800 rounded-2xl p-6 text-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center backdrop-blur-sm">
                <Boxes className="w-4 h-4 text-white/80" />
              </div>
              <span className="text-xs font-medium text-white/60 uppercase tracking-wider">Total Stock</span>
            </div>
            <p className="text-2xl font-bold">{totalQuantity.toLocaleString()} <span className="text-sm font-normal text-white/50">kg</span></p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center backdrop-blur-sm">
                <Package className="w-4 h-4 text-white/80" />
              </div>
              <span className="text-xs font-medium text-white/60 uppercase tracking-wider">Available</span>
            </div>
            <p className="text-2xl font-bold">{totalAvailable.toLocaleString()} <span className="text-sm font-normal text-white/50">kg</span></p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-success-500/20 flex items-center justify-center backdrop-blur-sm">
                <TrendingUp className="w-4 h-4 text-success-400" />
              </div>
              <span className="text-xs font-medium text-white/60 uppercase tracking-wider">Active Listings</span>
            </div>
            <p className="text-2xl font-bold">{activeCount} <span className="text-sm font-normal text-white/50">of {inventory.length}</span></p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-warning-500/20 flex items-center justify-center backdrop-blur-sm">
                <AlertTriangle className="w-4 h-4 text-warning-400" />
              </div>
              <span className="text-xs font-medium text-white/60 uppercase tracking-wider">Low Stock</span>
            </div>
            <p className="text-2xl font-bold">{lowStockCount} <span className="text-sm font-normal text-white/50">items</span></p>
          </div>
        </div>
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs text-white/50 mb-1.5">
            <span>Overall Allocation</span>
            <span>{Math.round(((totalQuantity - totalAvailable) / totalQuantity) * 100)}% committed</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-400 to-accent-cyan transition-all duration-700"
              style={{ width: `${((totalQuantity - totalAvailable) / totalQuantity) * 100}%` }}
            />
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div variants={item} className="flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
          />
        </div>
        <div className="flex items-center gap-1 bg-white border border-surface-200 rounded-xl p-1">
          {(['all', 'active', 'paused'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                'px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all',
                statusFilter === s
                  ? 'bg-surface-900 text-white shadow-sm'
                  : 'text-surface-500 hover:text-surface-700'
              )}
            >
              {s === 'all' ? 'All' : s === 'active' ? 'Active' : 'Paused'}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 px-3.5 py-2.5 bg-white border border-surface-200 rounded-xl text-sm text-surface-600 hover:border-surface-300 transition-colors">
          <Filter className="w-4 h-4" /> Filters
        </button>
        <button className="flex items-center gap-2 px-3.5 py-2.5 bg-white border border-surface-200 rounded-xl text-sm text-surface-600 hover:border-surface-300 transition-colors">
          <ArrowUpDown className="w-4 h-4" /> Sort
        </button>
      </motion.div>

      {/* Inventory Grid */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((inv) => {
          const utilization = ((inv.quantity - inv.availableQuantity) / inv.quantity) * 100;
          const linkedAgent = productAgents.find((pa) => pa.id === inv.productAgentId);
          const isLowStock = inv.availableQuantity / inv.quantity < 0.2;

          return (
            <motion.div
              key={inv.id}
              variants={item}
              className={cn(
                'bg-white rounded-2xl border hover:shadow-card-hover transition-all duration-300 overflow-hidden group cursor-pointer',
                inv.status === 'paused' ? 'border-surface-200 opacity-75' : 'border-surface-200 hover:border-brand-300',
                isLowStock && inv.status === 'active' && 'ring-1 ring-warning-300'
              )}
            >
              {/* Product Header */}
              <div className="p-5 pb-0">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-surface-50 to-surface-100 border border-surface-200 flex items-center justify-center text-xl">
                      {getCategoryIcon(inv.product.category)}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-surface-900 group-hover:text-brand-700 transition-colors">{inv.product.name}</h3>
                      <p className="text-xs text-surface-400 capitalize">{inv.product.category} · {inv.product.specifications.grade}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {inv.status === 'paused' && (
                      <StatusBadge label="Paused" colorClass="bg-surface-100 text-surface-500 border-surface-200" />
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); updateInventoryItem(inv.id, { status: inv.status === 'active' ? 'paused' : 'active' }); }}
                      className="p-1.5 rounded-lg hover:bg-surface-50 transition-colors"
                      title={inv.status === 'active' ? 'Pause listing' : 'Activate listing'}
                    >
                      {inv.status === 'active' ? <Pause className="w-3.5 h-3.5 text-surface-400" /> : <Play className="w-3.5 h-3.5 text-success-500" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Price Section */}
              <div className="px-5">
                <div className="bg-gradient-to-r from-surface-50 to-surface-50/50 rounded-xl p-3.5 border border-surface-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-medium text-surface-500 uppercase tracking-wider">Price Range</span>
                    <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md">Target: {formatCurrency(inv.targetPrice)}/{inv.product.unit}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-semibold text-surface-700">{formatCurrency(inv.priceRange.min)}</span>
                    <div className="flex-1 h-2 bg-surface-200 rounded-full overflow-hidden relative">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-500"
                        style={{ width: `${((inv.targetPrice - inv.priceRange.min) / (inv.priceRange.max - inv.priceRange.min)) * 100}%` }}
                      />
                      <div
                        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-brand-500 rounded-full shadow-sm"
                        style={{ left: `calc(${((inv.targetPrice - inv.priceRange.min) / (inv.priceRange.max - inv.priceRange.min)) * 100}% - 6px)` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-surface-700">{formatCurrency(inv.priceRange.max)}</span>
                  </div>
                </div>
              </div>

              {/* Quantity & Allocation */}
              <div className="px-5 py-4">
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-[10px] text-surface-400 uppercase tracking-widest mb-0.5">Total Stock</p>
                    <p className="text-base font-bold text-surface-900">{inv.quantity.toLocaleString()} <span className="text-xs font-normal text-surface-400">{inv.product.unit}</span></p>
                  </div>
                  <div>
                    <p className="text-[10px] text-surface-400 uppercase tracking-widest mb-0.5">Available</p>
                    <p className={cn('text-base font-bold', isLowStock ? 'text-warning-600' : 'text-success-600')}>
                      {inv.availableQuantity.toLocaleString()} <span className="text-xs font-normal text-surface-400">{inv.product.unit}</span>
                    </p>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="text-surface-500">Committed</span>
                    <span className={cn('font-semibold', utilization > 80 ? 'text-danger-600' : utilization > 50 ? 'text-warning-600' : 'text-surface-600')}>{Math.round(utilization)}%</span>
                  </div>
                  <ProgressBar
                    value={utilization}
                    color={utilization > 80 ? 'bg-gradient-to-r from-danger-400 to-danger-500' : utilization > 50 ? 'bg-gradient-to-r from-warning-400 to-warning-500' : 'bg-gradient-to-r from-success-400 to-success-500'}
                    size="sm"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="px-5 pb-4 space-y-3">
                <div className="flex items-center gap-4 text-xs text-surface-400">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{inv.location}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(inv.availableFrom)} – {formatDate(inv.availableTo)}</span>
                </div>

                {/* Freshness / Shelf Life */}
                {inv.product.specifications.shelfLife && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-[10px] mb-0.5">
                        <span className="text-surface-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Freshness Window
                        </span>
                        <span className="font-semibold text-surface-600">{inv.product.specifications.shelfLife}</span>
                      </div>
                      <div className="h-1.5 bg-surface-100 rounded-full overflow-hidden">
                        <div className={cn(
                          'h-full rounded-full transition-all',
                          inv.product.specifications.shelfLife?.includes('3') ? 'w-[30%] bg-gradient-to-r from-danger-400 to-danger-500' :
                          inv.product.specifications.shelfLife?.includes('5') ? 'w-[55%] bg-gradient-to-r from-warning-400 to-warning-500' :
                          'w-[80%] bg-gradient-to-r from-success-400 to-success-500'
                        )} />
                      </div>
                    </div>
                  </div>
                )}

                {/* Badges */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {inv.product.specifications.organic && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-success-50 text-success-700 border border-success-200">Organic</span>
                  )}
                  {inv.product.specifications.certifications?.slice(0, 2).map((cert) => (
                    <span key={cert} className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-surface-50 text-surface-600 border border-surface-200">{cert}</span>
                  ))}
                  {linkedAgent && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-accent-violet/10 text-accent-violet border border-accent-violet/20 flex items-center gap-1">
                      <BarChart3 className="w-2.5 h-2.5" /> {linkedAgent.name}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-surface-50 flex items-center justify-center mb-4">
              <Package className="w-8 h-8 text-surface-400" />
            </div>
            <h3 className="text-lg font-semibold text-surface-900 mb-1">
              {searchQuery ? 'No products match your search' : 'No inventory listed yet'}
            </h3>
            <p className="text-sm text-surface-500 max-w-sm mb-6">
              {searchQuery ? 'Try a different search term or clear filters.' : 'Add your first product to start matching with buyers and negotiating deals.'}
            </p>
            {!searchQuery && (
              <button className="px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 transition-colors">
                Add Product
              </button>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
