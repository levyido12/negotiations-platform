import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Bot,
  MessageSquare,
  Handshake,
  GitCompare,
  ChevronLeft,
  ChevronRight,
  Leaf,
  Activity,
  Settings,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../utils/helpers';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Command Center' },
  { to: '/inventory', icon: Package, label: 'Inventory' },
  { to: '/agents', icon: Bot, label: 'Agent Setup' },
  { to: '/matching', icon: GitCompare, label: 'Matching' },
  { to: '/negotiations', icon: MessageSquare, label: 'Negotiations' },
  { to: '/deals', icon: Handshake, label: 'Deals' },
  { to: '/admin', icon: Settings, label: 'Admin' },
];

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, actions, negotiations } = useStore();
  const pendingActions = actions.filter((a) => a.status === 'pending').length;
  const liveNegotiations = negotiations.filter((n) => n.status === 'active').length;

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen flex flex-col z-40 transition-all duration-300',
        'bg-gradient-to-b from-[#0a0e1a] via-[#0d1224] to-[#080c16]',
        sidebarCollapsed ? 'w-[72px]' : 'w-[260px]'
      )}
    >
      {/* Logo */}
      <div className={cn('flex items-center gap-3 h-[72px] border-b border-white/[0.06]', sidebarCollapsed ? 'justify-center px-0' : 'px-5')}>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 via-brand-500 to-accent-violet flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-500/20">
          <Leaf className="w-5 h-5 text-white" />
        </div>
        {!sidebarCollapsed && (
          <div className="overflow-hidden">
            <h1 className="text-[15px] font-bold tracking-tight text-white">NegotiateAI</h1>
            <p className="text-[10px] text-white/30 uppercase tracking-[0.15em]">Trading Platform</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-5 px-3 space-y-0.5 overflow-y-auto">
        {!sidebarCollapsed && (
          <p className="text-[10px] font-semibold text-white/20 uppercase tracking-[0.2em] px-3 mb-3">Navigation</p>
        )}
        {navItems.map(({ to, icon: Icon, label }) => {
          const isNegotiations = label === 'Negotiations';
          return (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 relative',
                  sidebarCollapsed && 'justify-center px-0',
                  isActive
                    ? 'bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                    : 'text-white/40 hover:text-white/80 hover:bg-white/[0.04]'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-gradient-to-b from-brand-400 to-accent-violet rounded-r-full" />
                  )}
                  <Icon className="w-[18px] h-[18px] flex-shrink-0" />
                  {!sidebarCollapsed && <span>{label}</span>}
                  {!sidebarCollapsed && isNegotiations && liveNegotiations > 0 && (
                    <span className="ml-auto flex items-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-success-400" />
                      </span>
                      <span className="text-[10px] font-bold text-success-400">{liveNegotiations}</span>
                    </span>
                  )}
                  {!sidebarCollapsed && label === 'Command Center' && pendingActions > 0 && (
                    <span className="ml-auto bg-gradient-to-r from-danger-500 to-accent-rose text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-danger-500/30">
                      {pendingActions}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Live Status */}
      {!sidebarCollapsed && (
        <div className="mx-3 mb-3 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-3.5 h-3.5 text-brand-400" />
            <span className="text-[10px] font-semibold text-white/40 uppercase tracking-wider">Live Status</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="text-center">
              <p className="text-lg font-bold text-white">{liveNegotiations}</p>
              <p className="text-[10px] text-white/30">Active</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-warning-400">{pendingActions}</p>
              <p className="text-[10px] text-white/30">Pending</p>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <div className="p-3 border-t border-white/[0.06]">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition-colors text-xs"
        >
          {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
