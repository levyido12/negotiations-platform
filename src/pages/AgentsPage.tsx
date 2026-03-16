import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  Plus, Zap, Shield, Brain, Sliders, ChevronDown,
  ChevronUp, Play, Pause, Sparkles, Target, Clock,
  Heart, Gauge, Edit3, Save, RotateCcw, Crown,
  GitBranch, Package, AlertTriangle, Layers,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/common/StatusBadge';
import { ProgressBar } from '../components/common/ProgressBar';
import { cn, formatCurrency, getPersonalityColor, getCategoryIcon } from '../utils/helpers';
import type { MasterAgentConfig, ProductAgentConfig, AgentPersonalityType } from '../types';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const personalityPresets: { type: AgentPersonalityType; label: string; desc: string; icon: typeof Zap }[] = [
  { type: 'aggressive', label: 'Aggressive', desc: 'Opens high, minimal concessions, fast pace', icon: Zap },
  { type: 'balanced', label: 'Balanced', desc: 'Fair opening, moderate concessions, market-rate focus', icon: Target },
  { type: 'conservative', label: 'Conservative', desc: 'Cautious, slow concessions, premium positioning', icon: Shield },
  { type: 'collaborative', label: 'Collaborative', desc: 'Win-win, generous concessions, relationship-first', icon: Heart },
  { type: 'custom', label: 'Custom', desc: 'Fully customized from your prompt', icon: Sparkles },
];

function TraitBar({ label, value, icon: Icon, color }: { label: string; value: number; icon: typeof Gauge; color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-surface-500 flex items-center gap-1">
          <Icon className="w-3 h-3" /> {label}
        </span>
        <span className="text-[11px] font-bold text-surface-800">{Math.round(value * 100)}%</span>
      </div>
      <ProgressBar value={value * 100} color={color} size="sm" />
    </div>
  );
}

function MasterAgentCard({ agent }: { agent: MasterAgentConfig }) {
  const { updateMasterAgent, productAgents } = useStore();
  const [showPrompt, setShowPrompt] = useState(false);
  const [customPrompt, setCustomPrompt] = useState(agent.customPrompt || '');

  const linkedProducts = productAgents.filter((pa) => pa.masterAgentId === agent.id);
  const preset = personalityPresets.find((p) => p.type === agent.personality.type);

  return (
    <motion.div variants={item} className="bg-white rounded-2xl border-2 border-surface-900 overflow-hidden shadow-card">
      {/* Master Header */}
      <div className="bg-gradient-to-r from-surface-900 to-surface-800 px-6 py-5 text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-400 to-accent-violet flex items-center justify-center shadow-lg">
              <Crown className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold">{agent.name}</h2>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/15 text-white/80 uppercase tracking-wider">Master Agent</span>
              </div>
              <p className="text-sm text-white/60 mt-0.5">Company-wide negotiation defaults · {linkedProducts.length} product agent{linkedProducts.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge
              label={agent.status}
              colorClass={agent.status === 'active' ? 'bg-success-500/20 text-success-300 border-success-500/30' : 'bg-white/10 text-white/50 border-white/20'}
              pulse={agent.status === 'active'}
            />
            <button
              onClick={() => updateMasterAgent(agent.id, { status: agent.status === 'active' ? 'paused' : 'active' })}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {agent.status === 'active' ? <Pause className="w-4 h-4 text-white/60" /> : <Play className="w-4 h-4 text-success-400" />}
            </button>
          </div>
        </div>
      </div>

      {/* Master Body */}
      <div className="p-6">
        {/* Personality Selector */}
        <div className="mb-5">
          <p className="text-[11px] text-surface-400 uppercase tracking-widest font-semibold mb-2.5">Personality Profile</p>
          <div className="flex items-center gap-2 flex-wrap">
            {personalityPresets.map((p) => (
              <button
                key={p.type}
                onClick={() => updateMasterAgent(agent.id, { personality: { ...agent.personality, type: p.type } })}
                className={cn(
                  'flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-all',
                  agent.personality.type === p.type
                    ? getPersonalityColor(p.type) + ' shadow-sm'
                    : 'border-surface-200 text-surface-500 hover:border-surface-300 hover:bg-surface-50'
                )}
              >
                <p.icon className="w-3.5 h-3.5" />
                {p.label}
              </button>
            ))}
          </div>
          {preset && <p className="text-xs text-surface-400 mt-2 italic">{preset.desc}</p>}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personality Traits */}
          <div>
            <p className="text-[11px] text-surface-400 uppercase tracking-widest font-semibold mb-3">Behavior Parameters</p>
            <div className="space-y-3">
              <TraitBar label="Concession Rate" value={agent.personality.concessionRate} icon={Sliders} color="bg-brand-500" />
              <TraitBar label="Patience" value={agent.personality.patience} icon={Clock} color="bg-accent-violet" />
              <TraitBar label="Trust Factor" value={agent.personality.trustFactor} icon={Heart} color="bg-success-500" />
              <TraitBar label="Risk Tolerance" value={agent.personality.riskTolerance} icon={Gauge} color="bg-warning-500" />
            </div>
          </div>

          {/* Guardrails */}
          <div>
            <p className="text-[11px] text-surface-400 uppercase tracking-widest font-semibold mb-3">Global Guardrails</p>
            <div className="bg-surface-50 rounded-xl p-4 border border-surface-100 space-y-3">
              <div className="flex items-center gap-2 text-xs">
                <Shield className="w-4 h-4 text-surface-400" />
                <span className="font-semibold text-surface-700">Hard Limits</span>
              </div>
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
                <div className="flex justify-between"><span className="text-surface-500">Max Concessions</span><span className="font-semibold text-surface-900">{agent.guardrails.maxConcessions}</span></div>
                <div className="flex justify-between"><span className="text-surface-500">Max Rounds</span><span className="font-semibold text-surface-900">{agent.guardrails.maxNegotiationRounds}</span></div>
                {agent.guardrails.absoluteMinPrice != null && <div className="flex justify-between"><span className="text-surface-500">Floor Price</span><span className="font-semibold text-surface-900">{formatCurrency(agent.guardrails.absoluteMinPrice)}</span></div>}
                {agent.guardrails.absoluteMaxPrice != null && <div className="flex justify-between"><span className="text-surface-500">Ceiling Price</span><span className="font-semibold text-surface-900">{formatCurrency(agent.guardrails.absoluteMaxPrice)}</span></div>}
                {agent.guardrails.requireApprovalAbove != null && <div className="flex justify-between"><span className="text-surface-500">Approval Above</span><span className="font-semibold text-surface-900">{formatCurrency(agent.guardrails.requireApprovalAbove)}</span></div>}
                <div className="flex justify-between"><span className="text-surface-500">Daily Limit</span><span className="font-semibold text-surface-900">{agent.guardrails.maxDailyDeals ?? '∞'}</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Guidelines */}
        <div className="mt-5">
          <p className="text-[11px] text-surface-400 uppercase tracking-widest font-semibold mb-2">Default Guidelines</p>
          <div className="bg-surface-50 rounded-xl p-4 border border-surface-100">
            <ul className="space-y-1.5">
              {agent.guidelines.map((g, i) => (
                <li key={i} className="text-xs text-surface-600 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-surface-900 mt-1.5 flex-shrink-0" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Custom Prompt */}
        <div className="mt-5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] text-surface-400 uppercase tracking-widest font-semibold flex items-center gap-1.5">
              <Edit3 className="w-3.5 h-3.5" /> Custom Prompt
            </p>
            <button onClick={() => setShowPrompt(!showPrompt)} className="text-xs font-medium text-brand-600 hover:text-brand-700">
              {showPrompt ? 'Hide' : 'Edit Prompt'}
            </button>
          </div>
          {showPrompt && (
            <div className="space-y-2 animate-fade-in">
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Enter a custom prompt to define this agent's negotiation style. Product agents will inherit this unless they override it..."
                className="w-full h-28 p-3 text-sm border border-surface-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400"
              />
              <div className="flex items-center gap-2 justify-end">
                <button onClick={() => setCustomPrompt('')} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-surface-500 hover:text-surface-700 rounded-lg hover:bg-surface-50">
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
                <button onClick={() => updateMasterAgent(agent.id, { customPrompt })} className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-white bg-surface-900 rounded-lg hover:bg-surface-800">
                  <Save className="w-3 h-3" /> Save
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ProductAgentCard({ agent, master }: { agent: ProductAgentConfig; master: MasterAgentConfig }) {
  const [expanded, setExpanded] = useState(false);

  const effectivePersonality = { ...master.personality, ...agent.personalityOverrides };
  const hasOverrides = agent.personalityOverrides && Object.keys(agent.personalityOverrides).length > 0;

  const priorityColor = agent.priority === 'high' ? 'bg-danger-50 text-danger-700 border-danger-200' : agent.priority === 'medium' ? 'bg-warning-50 text-warning-700 border-warning-200' : 'bg-surface-100 text-surface-600 border-surface-200';

  // Map productId to category for icon
  const categoryMap: Record<string, string> = { p1: 'vegetables', p2: 'fruits', p3: 'vegetables', p4: 'fruits', p5: 'herbs' };

  return (
    <motion.div variants={item} className="bg-white rounded-2xl border border-surface-200 hover:shadow-card transition-all duration-200 overflow-hidden">
      <div className="h-1 bg-gradient-to-r from-brand-400 to-accent-violet" />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-surface-50 to-surface-100 border border-surface-200 flex items-center justify-center text-lg">
              {getCategoryIcon(categoryMap[agent.productId] || 'vegetables')}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-surface-900">{agent.name}</h3>
              <p className="text-[11px] text-surface-400">{agent.productName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge label={agent.priority} colorClass={priorityColor} />
            <StatusBadge
              label={agent.status === 'inherited' ? 'Inherited' : agent.status}
              colorClass={agent.status === 'active' ? 'bg-success-50 text-success-700 border-success-200' : agent.status === 'inherited' ? 'bg-brand-50 text-brand-700 border-brand-200' : 'bg-surface-100 text-surface-500 border-surface-200'}
            />
          </div>
        </div>

        {/* Inheritance indicator */}
        <div className="flex items-center gap-2 mb-3 text-xs">
          <GitBranch className="w-3.5 h-3.5 text-surface-400" />
          <span className="text-surface-500">Inherits from <span className="font-semibold text-surface-700">{master.name}</span></span>
          {hasOverrides && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-accent-violet/10 text-accent-violet border border-accent-violet/20">
              {Object.keys(agent.personalityOverrides || {}).length + Object.keys(agent.guardrailOverrides || {}).length} overrides
            </span>
          )}
        </div>

        {/* Effective Traits */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          {(['concessionRate', 'patience', 'trustFactor', 'riskTolerance'] as const).map((trait) => {
            const isOverridden = agent.personalityOverrides?.[trait] !== undefined;
            const value = effectivePersonality[trait];
            const labels: Record<string, string> = { concessionRate: 'Concession', patience: 'Patience', trustFactor: 'Trust', riskTolerance: 'Risk' };
            const colors: Record<string, string> = { concessionRate: 'bg-brand-500', patience: 'bg-accent-violet', trustFactor: 'bg-success-500', riskTolerance: 'bg-warning-500' };
            return (
              <div key={trait} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className={cn('text-[11px] font-medium', isOverridden ? 'text-accent-violet' : 'text-surface-500')}>
                    {labels[trait]} {isOverridden && '●'}
                  </span>
                  <span className="text-[11px] font-bold text-surface-800">{Math.round(value * 100)}%</span>
                </div>
                <ProgressBar value={value * 100} color={colors[trait]} size="sm" />
              </div>
            );
          })}
        </div>

        {/* Guardrail Overrides */}
        {agent.guardrailOverrides && Object.keys(agent.guardrailOverrides).length > 0 && (
          <div className="bg-accent-violet/5 rounded-lg p-3 border border-accent-violet/10 mb-4">
            <p className="text-[10px] font-semibold text-accent-violet uppercase tracking-wider mb-1.5">Guardrail Overrides</p>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {agent.guardrailOverrides.absoluteMinPrice != null && (
                <div className="flex justify-between"><span className="text-surface-500">Floor Price</span><span className="font-semibold text-surface-900">{formatCurrency(agent.guardrailOverrides.absoluteMinPrice)}</span></div>
              )}
              {agent.guardrailOverrides.maxConcessions != null && (
                <div className="flex justify-between"><span className="text-surface-500">Max Concessions</span><span className="font-semibold text-surface-900">{agent.guardrailOverrides.maxConcessions}</span></div>
              )}
              {agent.guardrailOverrides.requireApprovalAbove != null && (
                <div className="flex justify-between"><span className="text-surface-500">Approval Above</span><span className="font-semibold text-surface-900">{formatCurrency(agent.guardrailOverrides.requireApprovalAbove)}</span></div>
              )}
              {agent.guardrailOverrides.maxNegotiationRounds != null && (
                <div className="flex justify-between"><span className="text-surface-500">Max Rounds</span><span className="font-semibold text-surface-900">{agent.guardrailOverrides.maxNegotiationRounds}</span></div>
              )}
            </div>
          </div>
        )}

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 py-1"
        >
          {expanded ? <><ChevronUp className="w-3.5 h-3.5" /> Less</> : <><ChevronDown className="w-3.5 h-3.5" /> Utility Curve & Guidelines</>}
        </button>
      </div>

      {/* Expanded */}
      {expanded && (
        <div className="border-t border-surface-100 p-5 space-y-4 animate-fade-in">
          {/* Utility Curve */}
          <div>
            <p className="text-[11px] text-surface-400 uppercase tracking-widest font-semibold mb-2 flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5 text-accent-violet" /> Price-Utility Curve
            </p>
            <div className="bg-surface-50 rounded-xl p-3 border border-surface-100">
              <ResponsiveContainer width="100%" height={140}>
                <LineChart data={agent.utilityCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="price" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                  <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 1]} />
                  <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '11px' }} formatter={(value) => [`${(Number(value) * 100).toFixed(0)}%`, 'Utility']} labelFormatter={(label) => `$${label}/kg`} />
                  <Line type="monotone" dataKey="utility" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Product-specific guidelines */}
          <div>
            <p className="text-[11px] text-surface-400 uppercase tracking-widest font-semibold mb-2">Product Guidelines</p>
            <ul className="space-y-1.5">
              {agent.guidelines.map((g, i) => (
                <li key={i} className="text-xs text-surface-600 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-violet mt-1.5 flex-shrink-0" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function AgentsPage() {
  const { masterAgents, productAgents, currentCompany } = useStore();
  const [activeTab, setActiveTab] = useState<'master' | 'products'>('master');

  const companyMasters = masterAgents.filter((ma) =>
    currentCompany ? ma.companyId === currentCompany.id : true
  );
  const displayMasters = companyMasters.length > 0 ? companyMasters : masterAgents;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 tracking-tight">Agent Setup</h1>
          <p className="text-sm text-surface-500 mt-1">Configure your negotiation AI — master defaults and per-product strategies</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-surface-900 to-surface-800 text-white text-sm font-medium rounded-xl hover:from-surface-800 hover:to-surface-700 transition-all shadow-sm">
          <Plus className="w-4 h-4" />
          New Agent
        </button>
      </div>

      {/* Architecture Explainer */}
      <motion.div variants={item} className="bg-gradient-to-r from-brand-50 to-accent-violet/5 border border-brand-200/50 rounded-2xl p-5 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-white border border-brand-200 flex items-center justify-center flex-shrink-0">
          <Layers className="w-5 h-5 text-brand-600" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-surface-900 mb-1">Two-Level Agent Architecture</h3>
          <p className="text-xs text-surface-600 leading-relaxed">
            The <strong>Master Agent</strong> defines your company's negotiation DNA — personality, guardrails, and default behavior.
            <strong> Product Agents</strong> inherit everything from the master but can override specific settings per product — different utility curves, price floors, and tactics based on the product's market dynamics.
          </p>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <motion.div variants={item} className="flex items-center gap-1 bg-white border border-surface-200 rounded-xl p-1 w-fit">
        <button
          onClick={() => setActiveTab('master')}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
            activeTab === 'master' ? 'bg-surface-900 text-white shadow-sm' : 'text-surface-500 hover:text-surface-700'
          )}
        >
          <Crown className="w-4 h-4" /> Master Agent
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
            activeTab === 'products' ? 'bg-surface-900 text-white shadow-sm' : 'text-surface-500 hover:text-surface-700'
          )}
        >
          <Package className="w-4 h-4" /> Product Agents
          <span className="text-[10px] font-bold bg-accent-violet/10 text-accent-violet px-1.5 py-0.5 rounded-full">{productAgents.length}</span>
        </button>
      </motion.div>

      {activeTab === 'master' && (
        <div className="space-y-6">
          {displayMasters.map((master) => (
            <MasterAgentCard key={master.id} agent={master} />
          ))}
        </div>
      )}

      {activeTab === 'products' && (
        <div className="space-y-6">
          {displayMasters.map((master) => {
            const linked = productAgents.filter((pa) => pa.masterAgentId === master.id);
            if (linked.length === 0) return null;
            return (
              <div key={master.id}>
                {/* Master reference header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-surface-900 flex items-center justify-center">
                    <Crown className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-surface-900">{master.name}</p>
                    <p className="text-[11px] text-surface-400">{linked.length} product agent{linked.length !== 1 ? 's' : ''}</p>
                  </div>
                  <div className="flex-1 h-px bg-surface-200 ml-2" />
                </div>

                {/* Connection line + cards */}
                <div className="ml-4 pl-6 border-l-2 border-dashed border-surface-200 space-y-4">
                  {linked.map((pa) => (
                    <div key={pa.id} className="relative">
                      <div className="absolute -left-6 top-5 w-6 h-px border-t-2 border-dashed border-surface-200" />
                      <div className="absolute -left-[25px] top-[17px] w-2 h-2 rounded-full bg-accent-violet border-2 border-white shadow-sm" />
                      <ProductAgentCard agent={pa} master={master} />
                    </div>
                  ))}
                </div>

                {/* Add product agent button */}
                <div className="ml-4 pl-6 border-l-2 border-dashed border-surface-200 pt-3 pb-1">
                  <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-surface-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors border border-dashed border-surface-200 hover:border-brand-300">
                    <Plus className="w-3.5 h-3.5" /> Add Product Agent
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Warning footer */}
      <motion.div variants={item} className="flex items-center gap-2 text-xs text-surface-500 bg-surface-50 border border-surface-100 px-4 py-3 rounded-xl">
        <AlertTriangle className="w-4 h-4 text-warning-500 flex-shrink-0" />
        Agents negotiate autonomously within their guardrails. Product agents override master settings only where explicitly configured — all other behavior is inherited.
      </motion.div>
    </motion.div>
  );
}
