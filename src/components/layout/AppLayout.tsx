import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { ToastContainer } from '../common/Toast';
import { useStore } from '../../store/useStore';
import { cn } from '../../utils/helpers';

export function AppLayout() {
  const { sidebarCollapsed } = useStore();

  return (
    <div className="min-h-screen bg-[#f6f7f9]">
      <Sidebar />
      <ToastContainer />
      <div className={cn('transition-all duration-300', sidebarCollapsed ? 'ml-[72px]' : 'ml-[260px]')}>
        <TopBar />
        <main className="px-8 py-6 max-w-[1600px]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
