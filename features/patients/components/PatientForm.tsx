import { useForm } from 'react-hook-form';
import { Patient } from '@/lib/redux/slices/patientsSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import toast from 'react-hot-toast';

interface PatientFormProps {
  patient?: Patient | null;
  onSubmit: (data: Omit<Patient, 'id'>) => Promise<void>;
  onClose: () => void;
}

export default function PatientForm({ patient, onSubmit, onClose }: PatientFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Omit<Patient, 'id'>>({
    defaultValues: patient || {
      name: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      medicalHistory: '',
      status: 'active',
    },
  });

  const onFormSubmit = async (data: Omit<Patient, 'id'>) => {
    try {
      await onSubmit(data);
      toast.success(patient ? 'Patient updated successfully' : 'Patient added successfully');
      onClose();
    } catch (error) {
      toast.error('Failed to save patient');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {patient ? 'Edit Patient' : 'Add New Patient'}
          </h2>
        </div>

        <form onSubmit={handleSubmit(onFormSubmit)} className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Full Name
            </label>
            <Input
              {...register('name', { required: 'Name is required' })}
              placeholder="John Doe"
              className="w-full"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Email
            </label>
            <Input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email',
                },
              })}
              type="email"
              placeholder="john@example.com"
              className="w-full"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Phone
            </label>
            <Input
              {...register('phone', { required: 'Phone is required' })}
              placeholder="+1 (555) 123-4567"
              className="w-full"
            />
            {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Date of Birth
            </label>
            <Input
              {...register('dateOfBirth', { required: 'DOB is required' })}
              type="date"
              className="w-full"
            />
            {errors.dateOfBirth && (
              <p className="text-red-500 text-sm">{errors.dateOfBirth.message}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Medical History
            </label>
            <textarea
              {...register('medicalHistory')}
              placeholder="Enter medical history..."
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Status
            </label>
            <select
              {...register('status')}
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium py-2 rounded-lg transition"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition disabled:opacity-50"
            >
              {isSubmitting ? 'Saving...' : 'Save Patient'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
