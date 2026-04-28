import { useEffect } from 'react';
import DashboardLayout from '@/features/dashboard/components/DashboardLayout';
import DashboardHeader from '@/features/dashboard/components/DashboardHeader';
import AnalyticsCharts from '@/features/analytics/components/AnalyticsCharts';
import { useAppDispatch, useAppSelector } from '@/lib/hooks/useRedux';
import { setAnalyticsData, setMetrics } from '@/lib/redux/slices/analyticsSlice';
import { AnalyticsData, DashboardMetrics } from '@/lib/redux/slices/analyticsSlice';

// Mock data generator for demo purposes
const generateMockAnalyticsData = (): AnalyticsData[] => {
  const data: AnalyticsData[] = [];
  for (let i = 30; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      appointments: Math.floor(Math.random() * 20) + 5,
      newPatients: Math.floor(Math.random() * 10) + 2,
      revenue: Math.floor(Math.random() * 2000) + 500,
    });
  }
  return data;
};

export default function AnalyticsPage() {
  const dispatch = useAppDispatch();
  const { data, metrics } = useAppSelector((state) => state.analytics);

  useEffect(() => {
    // Load mock analytics data
    const analyticsData = generateMockAnalyticsData();
    dispatch(setAnalyticsData(analyticsData));

    // Calculate metrics from data
    const totalAppointments = analyticsData.reduce((sum, d) => sum + d.appointments, 0);
    const totalNewPatients = analyticsData.reduce((sum, d) => sum + d.newPatients, 0);
    const totalRevenue = analyticsData.reduce((sum, d) => sum + d.revenue, 0);

    const mockMetrics: DashboardMetrics = {
      totalPatients: 150,
      activePatients: 120,
      appointmentsToday: analyticsData[analyticsData.length - 1]?.appointments || 0,
      totalRevenue,
    };

    dispatch(setMetrics(mockMetrics));
  }, [dispatch]);

  return (
    <DashboardLayout>
      <DashboardHeader title="Analytics" />
      <div className="flex-1 overflow-auto bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600 text-sm font-medium mb-2">Total Appointments</p>
              <p className="text-3xl font-bold text-blue-600">
                {data.reduce((sum, d) => sum + d.appointments, 0)}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600 text-sm font-medium mb-2">New Patients (30 days)</p>
              <p className="text-3xl font-bold text-green-600">
                {data.reduce((sum, d) => sum + d.newPatients, 0)}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600 text-sm font-medium mb-2">Total Revenue (30 days)</p>
              <p className="text-3xl font-bold text-orange-600">
                ${data.reduce((sum, d) => sum + d.revenue, 0).toLocaleString()}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600 text-sm font-medium mb-2">Average Daily Patients</p>
              <p className="text-3xl font-bold text-purple-600">
                {Math.round(data.reduce((sum, d) => sum + d.newPatients, 0) / data.length)}
              </p>
            </div>
          </div>

          {/* Charts */}
          {data.length > 0 && <AnalyticsCharts data={data} />}
        </div>
      </div>
    </DashboardLayout>
  );
}
