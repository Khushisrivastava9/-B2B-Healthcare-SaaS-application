import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '@/features/dashboard/components/DashboardLayout';
import DashboardHeader from '@/features/dashboard/components/DashboardHeader';
import PatientCard from '@/features/patients/components/PatientCard';
import PatientTable from '@/features/patients/components/PatientTable';
import PatientForm from '@/features/patients/components/PatientForm';
import { useAppDispatch, useAppSelector } from '@/lib/hooks/useRedux';
import {
  setPatients,
  addPatient,
  updatePatient,
  deletePatient,
  setSearchQuery,
} from '@/lib/redux/slices/patientsSlice';
import { setViewMode as setUIViewMode } from '@/lib/redux/slices/uiSlice';
import { patientsService } from '@/lib/services/patientsService';
import { Patient } from '@/lib/redux/slices/patientsSlice';
import { Input } from '@/components/ui/input';

export default function PatientsPage() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { patients, searchQuery } = useAppSelector((state) => state.patients);
  const { viewMode } = useAppSelector((state) => state.ui);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPatients = async () => {
      if (!user?.uid) return;
      setIsLoading(true);
      try {
        const data = await patientsService.getPatients(user.uid);
        dispatch(setPatients(data));
      } catch (error) {
        toast.error('Failed to load patients');
      } finally {
        setIsLoading(false);
      }
    };

    loadPatients();
  }, [user?.uid, dispatch]);

  const handleAddPatient = async (formData: Omit<Patient, 'id'>) => {
    if (!user?.uid) return;
    try {
      const newPatient = await patientsService.addPatient(user.uid, formData);
      dispatch(addPatient(newPatient));
    } catch (error) {
      throw error;
    }
  };

  const handleUpdatePatient = async (formData: Omit<Patient, 'id'>) => {
    if (!editingPatient?.id) return;
    try {
      await patientsService.updatePatient(editingPatient.id, formData);
      dispatch(updatePatient({ ...formData, id: editingPatient.id } as Patient));
      setEditingPatient(null);
    } catch (error) {
      throw error;
    }
  };

  const handleDeletePatient = async (patientId: string) => {
    if (confirm('Are you sure you want to delete this patient?')) {
      try {
        await patientsService.deletePatient(patientId);
        dispatch(deletePatient(patientId));
        toast.success('Patient deleted successfully');
      } catch (error) {
        toast.error('Failed to delete patient');
      }
    }
  };

  const handleEditPatient = (patient: Patient) => {
    setEditingPatient(patient);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingPatient(null);
  };

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <DashboardHeader
        title="Patients"
        action={{
          label: '+ Add Patient',
          onClick: () => setIsFormOpen(true),
        }}
      />

      <div className="flex-1 overflow-auto bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Search and View Toggle */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 w-full md:w-auto">
                <Input
                  type="text"
                  placeholder="Search patients..."
                  value={searchQuery}
                  onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => dispatch(setUIViewMode('grid'))}
                  className={`px-4 py-2 rounded-lg transition ${
                    viewMode === 'grid'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                  }`}
                >
                  Grid
                </button>
                <button
                  onClick={() => dispatch(setUIViewMode('list'))}
                  className={`px-4 py-2 rounded-lg transition ${
                    viewMode === 'list'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                  }`}
                >
                  List
                </button>
              </div>
            </div>
          </div>

          {/* Patients Display */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading patients...</p>
            </div>
          ) : filteredPatients.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <p className="text-gray-500 text-lg">No patients found. Add your first patient to get started!</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPatients.map((patient) => (
                <PatientCard
                  key={patient.id}
                  patient={patient}
                  onEdit={handleEditPatient}
                  onDelete={handleDeletePatient}
                />
              ))}
            </div>
          ) : (
            <PatientTable
              patients={filteredPatients}
              onEdit={handleEditPatient}
              onDelete={handleDeletePatient}
            />
          )}
        </div>
      </div>

      {isFormOpen && (
        <PatientForm
          patient={editingPatient}
          onSubmit={editingPatient ? handleUpdatePatient : handleAddPatient}
          onClose={handleCloseForm}
        />
      )}
    </DashboardLayout>
  );
}
