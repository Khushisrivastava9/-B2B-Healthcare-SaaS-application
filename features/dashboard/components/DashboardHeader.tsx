import { useAppDispatch, useAppSelector } from '@/lib/hooks/useRedux';
import { toggleSidebar } from '@/lib/redux/slices/uiSlice';
import { Button } from '@/components/ui/button';

interface DashboardHeaderProps {
  title: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export default function DashboardHeader({ title, action }: DashboardHeaderProps) {
  const dispatch = useAppDispatch();
  const { sidebarOpen } = useAppSelector((state) => state.ui);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        </div>

        {action && (
          <Button
            onClick={action.onClick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            {action.label}
          </Button>
        )}
      </div>
    </header>
  );
}
