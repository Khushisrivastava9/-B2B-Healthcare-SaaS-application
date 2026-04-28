import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AnalyticsData {
  date: string;
  appointments: number;
  newPatients: number;
  revenue: number;
}

export interface DashboardMetrics {
  totalPatients: number;
  activePatients: number;
  appointmentsToday: number;
  totalRevenue: number;
}

interface AnalyticsState {
  data: AnalyticsData[];
  metrics: DashboardMetrics;
  isLoading: boolean;
  error: string | null;
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

const initialState: AnalyticsState = {
  data: [],
  metrics: {
    totalPatients: 0,
    activePatients: 0,
    appointmentsToday: 0,
    totalRevenue: 0,
  },
  isLoading: false,
  error: null,
  dateRange: {
    startDate: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  },
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setAnalyticsData: (state, action: PayloadAction<AnalyticsData[]>) => {
      state.data = action.payload;
      state.error = null;
    },
    setMetrics: (state, action: PayloadAction<DashboardMetrics>) => {
      state.metrics = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    setDateRange: (
      state,
      action: PayloadAction<{ startDate: string; endDate: string }>
    ) => {
      state.dateRange = action.payload;
    },
  },
});

export const { setLoading, setAnalyticsData, setMetrics, setError, setDateRange } =
  analyticsSlice.actions;
export default analyticsSlice.reducer;
