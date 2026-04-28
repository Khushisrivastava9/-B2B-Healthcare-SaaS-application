export interface User {
  uid: string;
  email: string;
  displayName: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  medicalHistory: string;
  status: 'active' | 'inactive';
  lastVisit?: string;
  nextAppointment?: string;
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Appointment {
  id: string;
  patientId: string;
  date: string;
  time: string;
  type: string;
  notes: string;
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface Analytics {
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

export type ViewMode = 'grid' | 'list';
export type NotificationType = 'success' | 'error' | 'info';
