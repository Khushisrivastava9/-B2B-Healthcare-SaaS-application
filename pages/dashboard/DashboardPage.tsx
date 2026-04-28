import DashboardLayout from '@/features/dashboard/components/DashboardLayout';
import DashboardHeader from '@/features/dashboard/components/DashboardHeader';
import MetricsCard from '@/features/dashboard/components/MetricsCard';
import { useAppSelector } from '@/lib/hooks/useRedux';

export default function DashboardPage() {
  const { metrics } = useAppSelector((state) => state.analytics);

  return (
    <DashboardLayout>
      <DashboardHeader title="Dashboard" />
      <div className="flex-1 overflow-auto bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricsCard
              icon="👥"
              label="Total Patients"
              value={metrics.totalPatients}
              color="bg-blue-500"
            />
            <MetricsCard
              icon="✅"
              label="Active Patients"
              value={metrics.activePatients}
              color="bg-green-500"
            />
            <MetricsCard
              icon="📅"
              label="Appointments Today"
              value={metrics.appointmentsToday}
              color="bg-purple-500"
            />
            <MetricsCard
              icon="💰"
              label="Total Revenue"
              value={`$${metrics.totalRevenue.toLocaleString()}`}
              color="bg-orange-500"
            />
          </div>

          {/* Welcome Section */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to HealthCare Pro</h2>
            <p className="text-gray-600 mb-4">
              Your comprehensive patient management system. Use the menu on the left to manage patients and view analytics.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-2">Manage Patients</h3>
                <p className="text-sm text-blue-700">Add, edit, and track patient information and medical history.</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h3 className="font-semibold text-green-900 mb-2">View Analytics</h3>
                <p className="text-sm text-green-700">Track appointments, revenue, and patient statistics.</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h3 className="font-semibold text-purple-900 mb-2">Get Insights</h3>
                <p className="text-sm text-purple-700">Make data-driven decisions with detailed reports.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
