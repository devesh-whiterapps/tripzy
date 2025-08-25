import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { PassengerDetail } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface PassengerFormProps {
  seatCount: number;
  onSubmit: (passengers: PassengerDetail[]) => void;
  onBack: () => void;
}

interface FormData {
  passengers: PassengerDetail[];
}

export function PassengerForm({ seatCount, onSubmit, onBack }: PassengerFormProps) {
  const { register, handleSubmit, control, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      passengers: Array.from({ length: seatCount }, () => ({
        name: '',
        age: 0,
        gender: 'male' as const,
        phone: '',
        email: '',
      }))
    }
  });

  const { fields } = useFieldArray({
    control,
    name: 'passengers'
  });

  const onFormSubmit = (data: FormData) => {
    onSubmit(data.passengers);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      <div className="grid gap-6">
        {fields.map((field, index) => (
          <div key={field.id} className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-medium text-gray-900 mb-4">
              Passenger {index + 1}
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                {...register(`passengers.${index}.name`, {
                  required: 'Name is required',
                  minLength: { value: 2, message: 'Name must be at least 2 characters' }
                })}
                label="Full Name"
                placeholder="Enter full name"
                error={errors.passengers?.[index]?.name?.message}
              />
              
              <Input
                {...register(`passengers.${index}.age`, {
                  required: 'Age is required',
                  min: { value: 1, message: 'Age must be at least 1' },
                  max: { value: 120, message: 'Age must be less than 120' }
                })}
                label="Age"
                type="number"
                placeholder="Enter age"
                error={errors.passengers?.[index]?.age?.message}
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender
                </label>
                <select
                  {...register(`passengers.${index}.gender`, {
                    required: 'Gender is required'
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.passengers?.[index]?.gender && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.passengers[index].gender?.message}
                  </p>
                )}
              </div>
              
              <Input
                {...register(`passengers.${index}.phone`)}
                label="Phone (Optional)"
                placeholder="Enter phone number"
                error={errors.passengers?.[index]?.phone?.message}
              />
              
              <Input
                {...register(`passengers.${index}.email`, {
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                label="Email (Optional)"
                type="email"
                placeholder="Enter email address"
                error={errors.passengers?.[index]?.email?.message}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex space-x-4">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="flex-1"
        >
          Back to Seat Selection
        </Button>
        <Button
          type="submit"
          className="flex-1"
        >
          Continue to Payment
        </Button>
      </div>
    </form>
  );
}