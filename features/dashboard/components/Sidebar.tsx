import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/lib/hooks/useRedux';
import { logout } from '@/lib/redux/slices/authSlice';
import { authService } from '@/lib/services/authService';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: '📊' },
  { name: 'Patients', href: '/dashboard/patients', icon: '👥' },
  { name: 'Analytics', href: '/dashboard/analytics', icon: '📈' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { sidebarOpen } = useAppSelector((state) => state.ui);

  const handleLogout = async () => {
    try {
      await authService.logout();
      dispatch(logout());
      toast.success('Logged out successfully');
      navigate('/auth/login');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  return (
    <aside
      className={`bg-gradient-to-b from-blue-700 to-blue-900 text-white transition-all duration-300 ${
        sidebarOpen ? 'w-64' : 'w-0'
      } flex flex-col h-screen overflow-hidden`}
    >
      <div className="p-6 border-b border-blue-600">
        <h1 className="text-2xl font-bold">HealthCare Pro</h1>
        <p className="text-blue-200 text-sm mt-2">{user?.displayName}</p>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-blue-600'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-blue-600">
        <Button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 rounded-lg transition"
        >
          Logout
        </Button>
      </div>
    </aside>
  );
}
