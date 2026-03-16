import { Bell, Search, ChevronDown } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { useState } from 'react';

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Command Center', subtitle: 'Real-time overview of your trading operations' },
  '/inventory': { title: 'Inventory', subtitle: 'Manage your product supply and availability' },
  '/agents': { title: 'Agent Setup', subtitle: 'Configure your negotiation AI agents' },
  '/matching': { title: 'Matching Engine', subtitle: 'AI-powered buyer-seller matching' },
  '/negotiations': { title: 'Negotiations', subtitle: 'Live agent-to-agent negotiation rooms' },
  '/deals': { title: 'Deals', subtitle: 'Track and manage your negotiated deals' },
  '/admin': { title: 'Admin Console', subtitle: 'System configuration, monitoring, and negotiation explorer' },
};

export function TopBar() {
  const { currentCompany, companies, setCurrentCompany, actions } = useStore();
  const [companyOpen, setCompanyOpen] = useState(false);
  const location = useLocation();
  const pendingCount = actions.filter((a) => a.status === 'pending').length;
  const page = pageTitles[location.pathname] || pageTitles['/'];

  return (
    <header className="h-[72px] bg-white/80 backdrop-blur-xl border-b border-surface-200/80 flex items-center justify-between px-8 sticky top-0 z-30">
      {/* Page Context */}
      <div>
        <h1 className="text-lg font-bold text-surface-900 tracking-tight">{page.title}</h1>
        <p className="text-[12px] text-surface-400">{page.subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-56 pl-10 pr-4 py-2 bg-surface-50 border border-surface-200 rounded-xl text-sm placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all focus:w-72"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl hover:bg-surface-50 transition-colors border border-transparent hover:border-surface-200">
          <Bell className="w-[18px] h-[18px] text-surface-500" />
          {pendingCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gradient-to-r from-danger-500 to-accent-rose text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg shadow-danger-500/20">
              {pendingCount}
            </span>
          )}
        </button>

        {/* Divider */}
        <div className="w-px h-8 bg-surface-200" />

        {/* Company Switcher */}
        <div className="relative">
          <button
            onClick={() => setCompanyOpen(!companyOpen)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-surface-50 transition-colors border border-transparent hover:border-surface-200"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-surface-800 to-surface-900 flex items-center justify-center text-[11px] font-bold text-white">
              {currentCompany?.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-surface-900 leading-tight">{currentCompany?.name}</p>
              <p className="text-[10px] text-surface-400 capitalize">{currentCompany?.role} · {currentCompany?.location}</p>
            </div>
            <ChevronDown className={`w-4 h-4 text-surface-400 transition-transform ${companyOpen ? 'rotate-180' : ''}`} />
          </button>

          {companyOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setCompanyOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-elevated border border-surface-200 py-2 z-50 animate-fade-in">
                <div className="px-4 py-2">
                  <p className="text-[10px] font-semibold text-surface-400 uppercase tracking-[0.15em]">Switch Company</p>
                </div>
                {companies.map((company) => (
                  <button
                    key={company.id}
                    onClick={() => { setCurrentCompany(company); setCompanyOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-surface-50 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-surface-700 to-surface-900 flex items-center justify-center text-[10px] font-bold text-white">
                      {company.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                    </div>
                    <div className="text-left flex-1">
                      <p className="text-sm font-medium text-surface-900">{company.name}</p>
                      <p className="text-[11px] text-surface-400 capitalize">{company.role} · {company.location}</p>
                    </div>
                    {company.id === currentCompany?.id && (
                      <div className="w-2 h-2 rounded-full bg-brand-500" />
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
