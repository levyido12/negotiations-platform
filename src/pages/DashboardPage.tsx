import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  Clock, CheckCircle2, AlertTriangle,
  DollarSign, ArrowRight, ArrowUpRight,
  HelpCircle, ShieldAlert, Eye, Zap, Bot,
  TrendingUp, Activity, CircleDot, Sparkles,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  cn, formatCurrency, getRelativeTime,
  getDealStatusColor, getDealStatusLabel,
  getNegotiationStatusColor, getNegotiationStatusLabel,
  getCategoryIcon,
} from '../utils/helpers';

const revenueData = [
  { date: 'Mar 1', revenue: 8400 },
  { date: 'Mar 3', revenue: 12200 },
  { date: 'Mar 5', revenue: 9800 },
  { date: 'Mar 7', revenue: 18500 },
  { date: 'Mar 9', revenue: 15200 },
  { date: 'Mar 11', revenue: 22100 },
  { date: 'Mar 13', revenue: 19800 },
  { date: 'Mar 15', revenue: 24600 },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function getActionIcon(type: string) {
  switch (type) {
    case 'approval': return CheckCircle2;
    case 'question': return HelpCircle;
    case 'alert': return ShieldAlert;
    case 'review': return Eye;
    default: return AlertTriangle;
  }
}

function getActionGradient(type: string) {
  switch (type) {
    case 'approval': return 'from-brand-500 to-brand-600';
    case 'question': return 'from-accent-violet to-purple-600';
    case 'alert': return 'from-warning-500 to-orange-600';
    case 'review': return 'from-accent-cyan to-blue-600';
    default: return 'from-surface-500 to-surface-600';
  }
}

export function DashboardPage() {
  const { metrics, actions, negotiations, deals, dismissAction, inventory } = useStore();
  const pendingActions = actions.filter((a) => a.status === 'pending');
  const highPriority = pendingActions.filter((a) => a.priority === 'high');
  const liveNegotiations = negotiations.filter((n) => n.status === 'active');
  const totalInventoryValue = inventory.reduce((s, i) => s + i.availableQuantity * i.targetPrice, 0);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 -mt-2">

      {/* ─── GUIDED DEMO FLOW ────────────────────────────── */}
      <motion.div variants={item} className="bg-gradient-to-r from-brand-50 via-white to-accent-violet/5 border border-brand-200/50 rounded-2xl p-5 flex items-center gap-5">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-accent-violet flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-500/20">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-surface-900">Welcome to NegotiateAI</h3>
          <p className="text-xs text-surface-500 mt-0.5 leading-relaxed">
            <strong>Start here:</strong> Review action items below → Watch live negotiations → Check deal pipeline →
            <Link to="/agents" className="text-brand-600 hover:text-brand-700 font-semibold"> Configure your agents</Link> →
            <Link to="/matching" className="text-brand-600 hover:text-brand-700 font-semibold"> Run matching</Link> →
            <Link to="/admin" className="text-brand-600 hover:text-brand-700 font-semibold"> Admin settings</Link>
          </p>
        </div>
        <button className="text-xs text-surface-400 hover:text-surface-600 p-1.5 rounded-lg hover:bg-surface-100 flex-shrink-0">
          Dismiss
        </button>
      </motion.div>

      {/* ─── HERO: Live Status Bar ────────────────────────────── */}
      <motion.div variants={item} className="bg-gradient-to-r from-[#0a0e1a] via-[#111830] to-[#0a0e1a] rounded-2xl p-6 text-white overflow-hidden relative">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />

        <div className="relative">
          {/* Top: Greeting + Live indicator */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success-400" />
                </span>
                <span className="text-xs font-medium text-success-400 uppercase tracking-wider">System Active</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight">Your agents are negotiating</h2>
              <p className="text-sm text-white/40 mt-0.5">{liveNegotiations.length} live negotiation{liveNegotiations.length !== 1 ? 's' : ''} in progress · {pendingActions.length} items need your attention</p>
            </div>
            <Link
              to="/negotiations"
              className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/15 border border-white/10 text-white text-sm font-medium rounded-xl transition-all backdrop-blur-sm"
            >
              <Activity className="w-4 h-4" />
              Watch Live
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/[0.06] backdrop-blur-sm rounded-xl p-4 border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-success-400" />
                <span className="text-[10px] font-semibold text-white/40 uppercase tracking-wider">Revenue</span>
              </div>
              <p className="text-2xl font-bold">{formatCurrency(metrics.totalRevenue)}</p>
              <p className="text-[11px] text-success-400 mt-1 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> +8% vs last week
              </p>
            </div>
            <div className="bg-white/[0.06] backdrop-blur-sm rounded-xl p-4 border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-brand-400" />
                <span className="text-[10px] font-semibold text-white/40 uppercase tracking-wider">Success Rate</span>
              </div>
              <p className="text-2xl font-bold">{metrics.successRate}%</p>
              <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-success-400" style={{ width: `${metrics.successRate}%` }} />
              </div>
            </div>
            <div className="bg-white/[0.06] backdrop-blur-sm rounded-xl p-4 border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-2">
                <Bot className="w-4 h-4 text-accent-violet" />
                <span className="text-[10px] font-semibold text-white/40 uppercase tracking-wider">Deals Closed</span>
              </div>
              <p className="text-2xl font-bold">{metrics.totalDeals}</p>
              <p className="text-[11px] text-accent-violet mt-1">Avg {metrics.avgNegotiationTime} per deal</p>
            </div>
            <div className="bg-white/[0.06] backdrop-blur-sm rounded-xl p-4 border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-accent-cyan" />
                <span className="text-[10px] font-semibold text-white/40 uppercase tracking-wider">Inventory Value</span>
              </div>
              <p className="text-2xl font-bold">{formatCurrency(totalInventoryValue)}</p>
              <p className="text-[11px] text-white/40 mt-1">{metrics.inventoryUtilization}% utilized</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── SECTION 1: Needs Your Attention ─────────────────── */}
      {pendingActions.length > 0 && (
        <motion.div variants={item}>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2">
              {highPriority.length > 0 && (
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-danger-500" />
                </span>
              )}
              <h2 className="text-base font-bold text-surface-900">Needs Your Attention</h2>
            </div>
            <span className="text-[11px] font-semibold text-surface-400">{pendingActions.length} items</span>
            <div className="flex-1 h-px bg-surface-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {pendingActions.map((action, idx) => {
              const ActionIcon = getActionIcon(action.type);
              return (
                <motion.div
                  key={action.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={cn(
                    'group relative bg-white rounded-2xl border overflow-hidden transition-all duration-200 hover:shadow-card-hover cursor-pointer',
                    action.priority === 'high' ? 'border-danger-200 hover:border-danger-300' : 'border-surface-200 hover:border-surface-300'
                  )}
                >
                  {/* Priority accent */}
                  <div className={cn('h-1', action.priority === 'high' ? 'bg-gradient-to-r from-danger-500 to-accent-rose' : action.priority === 'medium' ? 'bg-gradient-to-r from-warning-400 to-warning-500' : 'bg-surface-200')} />

                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={cn('w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center flex-shrink-0 shadow-sm', getActionGradient(action.type))}>
                        <ActionIcon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[13px] font-semibold text-surface-900 leading-snug">{action.title}</p>
                        </div>
                        <p className="text-[11px] text-surface-500 mt-1 line-clamp-2 leading-relaxed">{action.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-surface-100">
                      <span className="text-[10px] text-surface-400">{getRelativeTime(action.createdAt)}</span>
                      <div className="flex items-center gap-2">
                        <button onClick={() => dismissAction(action.id)} className="text-[11px] font-medium text-surface-400 hover:text-surface-600 transition-colors">Dismiss</button>
                        <button className="text-[11px] font-semibold text-white bg-surface-900 hover:bg-surface-800 px-3 py-1 rounded-lg transition-colors">
                          Act Now
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* ─── SECTION 2: Live Negotiations ────────────────────── */}
      <motion.div variants={item}>
        <div className="flex items-center gap-3 mb-4">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success-400" />
          </span>
          <h2 className="text-base font-bold text-surface-900">Live Negotiations</h2>
          <span className="text-[11px] font-semibold text-success-600">{negotiations.length} rooms</span>
          <div className="flex-1 h-px bg-surface-200" />
          <Link to="/negotiations" className="text-[12px] font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
            Open All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {negotiations.map((room) => {
            const product = room.match.sellerInventory.product;
            const progress = (room.rounds / room.maxRounds) * 100;
            return (
              <Link
                key={room.id}
                to="/negotiations"
                className={cn(
                  'group bg-white rounded-2xl border overflow-hidden transition-all duration-200 hover:shadow-card-hover',
                  room.status === 'active' ? 'border-success-200 hover:border-success-300' : 'border-surface-200 hover:border-surface-300'
                )}
              >
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    {/* Product icon */}
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-surface-50 to-surface-100 border border-surface-200 flex items-center justify-center text-xl flex-shrink-0">
                      {getCategoryIcon(product.category)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-surface-900 group-hover:text-brand-700 transition-colors">{product.name}</p>
                          <p className="text-[11px] text-surface-400 mt-0.5">
                            <span className="inline-flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                              {room.buyerAgent.name}
                            </span>
                            <span className="text-surface-300 mx-1">vs</span>
                            <span className="inline-flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-success-500" />
                              {room.sellerAgent.name}
                            </span>
                          </p>
                        </div>
                        <StatusBadge
                          label={getNegotiationStatusLabel(room.status)}
                          colorClass={getNegotiationStatusColor(room.status)}
                          pulse={room.status === 'active'}
                        />
                      </div>

                      {/* Progress */}
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="text-surface-400">Round {room.rounds} of {room.maxRounds}</span>
                          {room.currentOffer && (
                            <span className="font-bold text-surface-900">{formatCurrency(room.currentOffer.price)}/kg · {formatCurrency(room.currentOffer.price * room.currentOffer.quantity)} total</span>
                          )}
                        </div>
                        <div className="h-1.5 bg-surface-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className={cn('h-full rounded-full', room.status === 'active' ? 'bg-gradient-to-r from-success-400 to-success-500' : 'bg-gradient-to-r from-warning-400 to-warning-500')}
                          />
                        </div>
                      </div>

                      {/* Last activity */}
                      <div className="flex items-center gap-2 mt-2">
                        <Clock className="w-3 h-3 text-surface-400" />
                        <span className="text-[11px] text-surface-400">Last update {getRelativeTime(room.updatedAt)}</span>
                        <span className="ml-auto text-[11px] font-medium text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                          Open Room <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </motion.div>

      {/* ─── SECTION 3: Performance + Deals ──────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Revenue Chart */}
        <motion.div variants={item} className="lg:col-span-3 bg-white rounded-2xl border border-surface-200 p-6">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h2 className="text-base font-bold text-surface-900">Revenue Performance</h2>
              <p className="text-[12px] text-surface-400">Deal value trend this month</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-surface-900">{formatCurrency(24600)}</p>
              <p className="text-[11px] text-success-600 flex items-center justify-end gap-1">
                <ArrowUpRight className="w-3 h-3" /> +18% today
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0e87e9" stopOpacity={0.12} />
                  <stop offset="100%" stopColor="#0e87e9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} width={45} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: '12px' }}
                formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#0e87e9" strokeWidth={2.5} fill="url(#revenueGrad)" dot={false} activeDot={{ r: 5, strokeWidth: 2, fill: '#fff', stroke: '#0e87e9' }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent Deals */}
        <motion.div variants={item} className="lg:col-span-2 bg-white rounded-2xl border border-surface-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-surface-900">Recent Deals</h2>
            <Link to="/deals" className="text-[12px] font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
              All Deals <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {deals.map((deal) => (
              <div key={deal.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-50 transition-colors group cursor-pointer">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-surface-50 to-surface-100 border border-surface-200 flex items-center justify-center text-base flex-shrink-0">
                  {getCategoryIcon(deal.product.category)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-surface-900 truncate">{deal.product.name}</p>
                  <p className="text-[11px] text-surface-400 truncate">{deal.buyer.name}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[13px] font-bold text-surface-900">{formatCurrency(deal.finalOffer.price * deal.finalOffer.quantity)}</p>
                  <StatusBadge label={getDealStatusLabel(deal.status)} colorClass={getDealStatusColor(deal.status)} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ─── Quick Actions Footer ────────────────────────────── */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Link to="/inventory" className="group flex items-center gap-4 p-4 bg-white rounded-2xl border border-surface-200 hover:border-brand-200 hover:shadow-card transition-all">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 border border-brand-200/50 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-surface-900">Add Inventory</p>
            <p className="text-[11px] text-surface-400">List new products for sale</p>
          </div>
          <ArrowRight className="w-4 h-4 text-surface-300 ml-auto group-hover:text-brand-500 group-hover:translate-x-1 transition-all" />
        </Link>
        <Link to="/agents" className="group flex items-center gap-4 p-4 bg-white rounded-2xl border border-surface-200 hover:border-accent-violet/30 hover:shadow-card transition-all">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-50 to-purple-100 border border-accent-violet/20 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Bot className="w-5 h-5 text-accent-violet" />
          </div>
          <div>
            <p className="text-sm font-semibold text-surface-900">Configure Agents</p>
            <p className="text-[11px] text-surface-400">Tune strategies and guardrails</p>
          </div>
          <ArrowRight className="w-4 h-4 text-surface-300 ml-auto group-hover:text-accent-violet group-hover:translate-x-1 transition-all" />
        </Link>
        <Link to="/matching" className="group flex items-center gap-4 p-4 bg-white rounded-2xl border border-surface-200 hover:border-success-200 hover:shadow-card transition-all">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-success-50 to-emerald-100 border border-success-200/50 flex items-center justify-center group-hover:scale-105 transition-transform">
            <CircleDot className="w-5 h-5 text-success-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-surface-900">Run Matching</p>
            <p className="text-[11px] text-surface-400">Find new buyer opportunities</p>
          </div>
          <ArrowRight className="w-4 h-4 text-surface-300 ml-auto group-hover:text-success-600 group-hover:translate-x-1 transition-all" />
        </Link>
      </motion.div>
    </motion.div>
  );
}
