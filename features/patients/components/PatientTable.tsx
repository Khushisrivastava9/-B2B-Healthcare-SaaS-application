import { Patient } from '@/lib/redux/slices/patientsSlice';
import { Button } from '@/components/ui/button';

interface PatientTableProps {
  patients: Patient[];
  onEdit: (patient: Patient) => void;
  onDelete: (patientId: string) => void;
}

export default function PatientTable({ patients, onEdit, onDelete }: PatientTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Name</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Email</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Phone</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">DOB</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Status</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {patients.map((patient) => (
            <tr key={patient.id} className="hover:bg-gray-50 transition">
              <td className="px-6 py-4 text-gray-900 font-medium">{patient.name}</td>
              <td className="px-6 py-4 text-gray-600">{patient.email}</td>
              <td className="px-6 py-4 text-gray-600">{patient.phone}</td>
              <td className="px-6 py-4 text-gray-600">{patient.dateOfBirth}</td>
              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    patient.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {patient.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex gap-2">
                  <Button
                    onClick={() => onEdit(patient)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium py-1 px-3 rounded transition"
                  >
                    Edit
                  </Button>
                  <Button
                    onClick={() => onDelete(patient.id)}
                    className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium py-1 px-3 rounded transition"
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
