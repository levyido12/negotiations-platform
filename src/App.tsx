import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { InventoryPage } from './pages/InventoryPage';
import { AgentsPage } from './pages/AgentsPage';
import { MatchingPage } from './pages/MatchingPage';
import { NegotiationsPage } from './pages/NegotiationsPage';
import { DealsPage } from './pages/DealsPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/matching" element={<MatchingPage />} />
          <Route path="/negotiations" element={<NegotiationsPage />} />
          <Route path="/deals" element={<DealsPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
