import Sidebar from './Sidebar';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAppSelector } from '@/lib/hooks/useRedux';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { sidebarOpen } = useAppSelector((state) => state.ui);

  return (
    <ProtectedRoute>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <main className={`flex-1 flex flex-col overflow-hidden transition-all duration-300`}>
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}
