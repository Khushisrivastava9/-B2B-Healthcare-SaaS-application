import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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
}

interface PatientsState {
  patients: Patient[];
  isLoading: boolean;
  error: string | null;
  selectedPatient: Patient | null;
  filterStatus: 'all' | 'active' | 'inactive';
  searchQuery: string;
}

const initialState: PatientsState = {
  patients: [],
  isLoading: false,
  error: null,
  selectedPatient: null,
  filterStatus: 'all',
  searchQuery: '',
};

const patientsSlice = createSlice({
  name: 'patients',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setPatients: (state, action: PayloadAction<Patient[]>) => {
      state.patients = action.payload;
      state.error = null;
    },
    addPatient: (state, action: PayloadAction<Patient>) => {
      state.patients.push(action.payload);
    },
    updatePatient: (state, action: PayloadAction<Patient>) => {
      const index = state.patients.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.patients[index] = action.payload;
      }
    },
    deletePatient: (state, action: PayloadAction<string>) => {
      state.patients = state.patients.filter((p) => p.id !== action.payload);
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    setSelectedPatient: (state, action: PayloadAction<Patient | null>) => {
      state.selectedPatient = action.payload;
    },
    setFilterStatus: (state, action: PayloadAction<'all' | 'active' | 'inactive'>) => {
      state.filterStatus = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const {
  setLoading,
  setPatients,
  addPatient,
  updatePatient,
  deletePatient,
  setError,
  setSelectedPatient,
  setFilterStatus,
  setSearchQuery,
} = patientsSlice.actions;
export default patientsSlice.reducer;
