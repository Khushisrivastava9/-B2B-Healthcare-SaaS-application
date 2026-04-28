import { Patient } from '@/lib/redux/slices/patientsSlice';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface PatientCardProps {
  patient: Patient;
  onEdit: (patient: Patient) => void;
  onDelete: (patientId: string) => void;
}

export default function PatientCard({ patient, onEdit, onDelete }: PatientCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition">
      <div className="mb-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{patient.name}</h3>
            <p className="text-sm text-gray-500">{patient.email}</p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              patient.status === 'active'
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            {patient.status === 'active' ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>

      <div className="space-y-2 mb-4 text-sm text-gray-600">
        <p>
          <span className="font-medium">Phone:</span> {patient.phone}
        </p>
        <p>
          <span className="font-medium">DOB:</span> {patient.dateOfBirth}
        </p>
        {patient.lastVisit && (
          <p>
            <span className="font-medium">Last Visit:</span> {patient.lastVisit}
          </p>
        )}
      </div>

      <div className="flex gap-2">
        <Button
          onClick={() => onEdit(patient)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
        >
          Edit
        </Button>
        <Button
          onClick={() => onDelete(patient.id)}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 rounded-lg transition"
        >
          Delete
        </Button>
      </div>
    </Card>
  );
}
