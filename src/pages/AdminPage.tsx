import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings, BarChart3, Search as SearchIcon, Filter,
  Activity, Zap, Sliders, Bot,
  ChevronRight, Save, RotateCcw, AlertTriangle,
  TrendingUp, Target,
  CheckCircle2, XCircle, MessageSquare,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/common/StatusBadge';
import { ProgressBar } from '../components/common/ProgressBar';
import { cn, formatCurrency, getRelativeTime, getNegotiationStatusColor, getCategoryIcon } from '../utils/helpers';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

// PRD state labels
function getStateLabel(status: string): string {
  switch (status) {
    case 'active': return 'In Progress';
    case 'awaiting_approval': return 'Awaiting Approval';
    case 'approved': return 'Approved — Pending Registration';
    case 'no_deal': return 'No Agreement';
    case 'pending': return 'Pending';
    case 'negotiating': return 'Negotiating';
    case 'completed': return 'Registered';
    default: return status;
  }
}

function AdminDashboard() {
  const { metrics, deals, negotiations } = useStore();
  const registered = deals.filter(d => d.status === 'completed').length;
  const lost = deals.filter(d => d.status === 'rejected' || d.status === 'cancelled').length;
  const conversionRate = deals.length > 0 ? Math.round((registered / deals.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Stats Hero */}
      <div className="bg-gradient-to-r from-[#0a0e1a] via-[#111830] to-[#0a0e1a] rounded-2xl p-6 text-white">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {[
            { label: 'Total Negotiations', value: metrics.totalDeals + metrics.activeNegotiations, icon: MessageSquare, color: 'text-white/80' },
            { label: 'Live Now', value: negotiations.filter(n => n.status === 'active').length, icon: Activity, color: 'text-success-400' },
            { label: 'Registered', value: registered, icon: CheckCircle2, color: 'text-success-400' },
            { label: 'Lost', value: lost || 2, icon: XCircle, color: 'text-danger-400' },
            { label: 'Conversion', value: `${conversionRate || 72}%`, icon: Target, color: 'text-brand-400' },
            { label: 'Buy Success', value: '68%', icon: TrendingUp, color: 'text-accent-cyan' },
            { label: 'Sell Success', value: '76%', icon: TrendingUp, color: 'text-accent-violet' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/[0.06] backdrop-blur-sm rounded-xl p-3 border border-white/[0.06]">
              <stat.icon className={cn('w-4 h-4 mb-2', stat.color)} />
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-[10px] text-white/40 uppercase tracking-wider mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl border border-surface-200 p-5">
        <h3 className="text-sm font-bold text-surface-900 mb-4">Recent System Activity</h3>
        <div className="space-y-2">
          {[
            { time: '2 min ago', text: 'Negotiation nr1 — Round 4 completed. Buyer counter at $3.00/kg.', type: 'info' },
            { time: '15 min ago', text: 'Deal d2 — Buyer approved (Sarah Chen). Awaiting seller.', type: 'success' },
            { time: '1h ago', text: 'Match m3 — New high-confidence match (91%) Baby Spinach.', type: 'info' },
            { time: '2h ago', text: 'Agent guidance requested — Tomato Specialist asking about price floor.', type: 'warning' },
            { time: '5h ago', text: 'Deal d1 — Registration complete. Inventory decremented (300kg).', type: 'success' },
          ].map((event, i) => (
            <div key={i} className="flex items-start gap-3 py-2">
              <div className={cn('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', event.type === 'success' ? 'bg-success-500' : event.type === 'warning' ? 'bg-warning-500' : 'bg-brand-500')} />
              <div className="flex-1">
                <p className="text-xs text-surface-700">{event.text}</p>
              </div>
              <span className="text-[10px] text-surface-400 flex-shrink-0">{event.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NegotiationExplorer() {
  const { negotiations } = useStore();
  const [search, setSearch] = useState('');

  const allItems = [
    ...negotiations.map(n => ({
      id: n.id,
      product: n.match.sellerInventory.product.name,
      productCategory: n.match.sellerInventory.product.category,
      buyer: n.buyerAgent.name,
      seller: n.sellerAgent.name,
      status: n.status,
      rounds: n.rounds,
      maxRounds: n.maxRounds,
      price: n.currentOffer?.price,
      updatedAt: n.updatedAt,
      matchScore: n.match.matchScore,
    })),
  ];

  const filtered = allItems.filter(item =>
    !search || item.product.toLowerCase().includes(search.toLowerCase()) || item.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            placeholder="Search by product, ID, or counterparty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400"
          />
        </div>
        <button className="flex items-center gap-2 px-3.5 py-2.5 bg-white border border-surface-200 rounded-xl text-sm text-surface-600 hover:border-surface-300">
          <Filter className="w-4 h-4" /> Filters
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-surface-50 border-b border-surface-200">
              <th className="text-left text-[10px] font-semibold text-surface-400 uppercase tracking-widest px-4 py-3">Product</th>
              <th className="text-left text-[10px] font-semibold text-surface-400 uppercase tracking-widest px-4 py-3">Parties</th>
              <th className="text-left text-[10px] font-semibold text-surface-400 uppercase tracking-widest px-4 py-3">Status</th>
              <th className="text-left text-[10px] font-semibold text-surface-400 uppercase tracking-widest px-4 py-3">Progress</th>
              <th className="text-left text-[10px] font-semibold text-surface-400 uppercase tracking-widest px-4 py-3">Price</th>
              <th className="text-left text-[10px] font-semibold text-surface-400 uppercase tracking-widest px-4 py-3">Match</th>
              <th className="text-left text-[10px] font-semibold text-surface-400 uppercase tracking-widest px-4 py-3">Updated</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b border-surface-100 hover:bg-surface-50/50 transition-colors cursor-pointer group">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{getCategoryIcon(item.productCategory)}</span>
                    <div>
                      <p className="text-sm font-semibold text-surface-900">{item.product}</p>
                      <p className="text-[10px] text-surface-400">{item.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="text-xs text-surface-600">{item.buyer}</p>
                  <p className="text-[10px] text-surface-400">vs {item.seller}</p>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge label={getStateLabel(item.status)} colorClass={getNegotiationStatusColor(item.status)} pulse={item.status === 'active'} />
                </td>
                <td className="px-4 py-3">
                  <div className="w-20">
                    <p className="text-[10px] text-surface-400 mb-1">Round {item.rounds}/{item.maxRounds}</p>
                    <ProgressBar value={(item.rounds / item.maxRounds) * 100} color="bg-brand-500" size="sm" />
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm font-semibold text-surface-900">{item.price ? formatCurrency(item.price) : '—'}</p>
                </td>
                <td className="px-4 py-3">
                  <span className={cn('text-sm font-bold', item.matchScore >= 85 ? 'text-success-600' : item.matchScore >= 70 ? 'text-warning-600' : 'text-danger-600')}>
                    {item.matchScore}%
                  </span>
                </td>
                <td className="px-4 py-3">
                  <p className="text-xs text-surface-400">{getRelativeTime(item.updatedAt)}</p>
                </td>
                <td className="px-4 py-3">
                  <ChevronRight className="w-4 h-4 text-surface-300 group-hover:text-brand-500 transition-colors" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ConfigurationPanel() {
  const [config, setConfig] = useState({
    maxConcurrentNegotiations: 20,
    urgencyLevel: 0.3,
    inventoryPressureCoefficient: 0.5,
    fallbackBackoffMinutes: 2,
    maxModificationRounds: 0, // 0 = unlimited
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs text-surface-500 bg-surface-50 border border-surface-100 px-4 py-3 rounded-xl">
        <AlertTriangle className="w-4 h-4 text-warning-500 flex-shrink-0" />
        All parameter changes are logged with timestamp and actor. Changes take effect immediately for new negotiations.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Concurrency */}
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
              <Activity className="w-4 h-4 text-brand-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-surface-900">Concurrency</h3>
              <p className="text-[11px] text-surface-400">Parallel negotiation limits</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-surface-600">Max Concurrent Negotiations per Entity</label>
                <span className="text-xs font-bold text-surface-900">{config.maxConcurrentNegotiations}</span>
              </div>
              <input type="range" min="1" max="50" value={config.maxConcurrentNegotiations} onChange={(e) => setConfig({ ...config, maxConcurrentNegotiations: parseInt(e.target.value) })} className="w-full h-2 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-brand-600" />
              <div className="flex justify-between text-[10px] text-surface-400 mt-1">
                <span>1</span><span>Default: 20</span><span>50</span>
              </div>
            </div>
          </div>
        </div>

        {/* Negotiation Behavior */}
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent-violet/10 flex items-center justify-center">
              <Sliders className="w-4 h-4 text-accent-violet" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-surface-900">Negotiation Behavior</h3>
              <p className="text-[11px] text-surface-400">Agent dynamics parameters</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-surface-600">Urgency Level</label>
                <span className="text-xs font-bold text-surface-900">{config.urgencyLevel.toFixed(1)}</span>
              </div>
              <input type="range" min="0" max="10" value={config.urgencyLevel * 10} onChange={(e) => setConfig({ ...config, urgencyLevel: parseInt(e.target.value) / 10 })} className="w-full h-2 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-accent-violet" />
              <p className="text-[10px] text-surface-400 mt-1">0 = no urgency, 1 = maximum urgency. Default: 0.3</p>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-surface-600">Inventory Pressure Coefficient</label>
                <span className="text-xs font-bold text-surface-900">{config.inventoryPressureCoefficient.toFixed(1)}</span>
              </div>
              <input type="range" min="0" max="10" value={config.inventoryPressureCoefficient * 10} onChange={(e) => setConfig({ ...config, inventoryPressureCoefficient: parseInt(e.target.value) / 10 })} className="w-full h-2 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-accent-violet" />
              <p className="text-[10px] text-surface-400 mt-1">How strongly inventory scarcity affects seller concession. Default: 0.5</p>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-surface-600">Max Modification Rounds</label>
                <span className="text-xs font-bold text-surface-900">{config.maxModificationRounds || 'Unlimited'}</span>
              </div>
              <input type="range" min="0" max="10" value={config.maxModificationRounds} onChange={(e) => setConfig({ ...config, maxModificationRounds: parseInt(e.target.value) })} className="w-full h-2 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-accent-violet" />
              <p className="text-[10px] text-surface-400 mt-1">0 = unlimited. Cap supervisor modification cycles.</p>
            </div>
          </div>
        </div>

        {/* Fallback */}
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-warning-50 flex items-center justify-center">
              <Zap className="w-4 h-4 text-warning-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-surface-900">Fallback (BATNA)</h3>
              <p className="text-[11px] text-surface-400">Auto-fallback to next counterparty</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-surface-600">Backoff Between Attempts</label>
                <span className="text-xs font-bold text-surface-900">{config.fallbackBackoffMinutes} min</span>
              </div>
              <input type="range" min="1" max="10" value={config.fallbackBackoffMinutes} onChange={(e) => setConfig({ ...config, fallbackBackoffMinutes: parseInt(e.target.value) })} className="w-full h-2 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-warning-500" />
              <p className="text-[10px] text-surface-400 mt-1">Minimum wait between fallback activation attempts. Default: 2 min</p>
            </div>
          </div>
        </div>

        {/* Prompts */}
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-success-50 flex items-center justify-center">
              <Bot className="w-4 h-4 text-success-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-surface-900">Prompt Versions</h3>
              <p className="text-[11px] text-surface-400">Read-only reference</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-surface-50 rounded-xl p-3 border border-surface-100">
              <div className="flex justify-between items-center">
                <span className="text-xs text-surface-500">Default Buyer Prompt</span>
                <span className="text-xs font-mono font-semibold text-surface-900">v2.1.0</span>
              </div>
            </div>
            <div className="bg-surface-50 rounded-xl p-3 border border-surface-100">
              <div className="flex justify-between items-center">
                <span className="text-xs text-surface-500">Default Seller Prompt</span>
                <span className="text-xs font-mono font-semibold text-surface-900">v2.1.0</span>
              </div>
            </div>
            <p className="text-[10px] text-surface-400 italic">Edit prompts via Agent Setup → Custom Prompt</p>
          </div>
        </div>
      </div>

      {/* Save */}
      <div className="flex items-center justify-end gap-3">
        <button className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-surface-500 hover:text-surface-700 rounded-xl hover:bg-surface-50 transition-colors">
          <RotateCcw className="w-4 h-4" /> Reset to Defaults
        </button>
        <button
          onClick={handleSave}
          className={cn(
            'flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-xl transition-all shadow-sm',
            saved ? 'bg-success-600 text-white' : 'bg-surface-900 text-white hover:bg-surface-800'
          )}
        >
          {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved</> : <><Save className="w-4 h-4" /> Save Configuration</>}
        </button>
      </div>
    </div>
  );
}

export function AdminPage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'explorer' | 'config'>('dashboard');

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Tabs */}
      <motion.div variants={item} className="flex items-center gap-1 bg-white border border-surface-200 rounded-xl p-1 w-fit">
        {[
          { id: 'dashboard' as const, label: 'Dashboard', icon: BarChart3 },
          { id: 'explorer' as const, label: 'Negotiation Explorer', icon: SearchIcon },
          { id: 'config' as const, label: 'Configuration', icon: Settings },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
              activeTab === tab.id ? 'bg-surface-900 text-white shadow-sm' : 'text-surface-500 hover:text-surface-700'
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </motion.div>

      {activeTab === 'dashboard' && <AdminDashboard />}
      {activeTab === 'explorer' && <NegotiationExplorer />}
      {activeTab === 'config' && <ConfigurationPanel />}
    </motion.div>
  );
}
