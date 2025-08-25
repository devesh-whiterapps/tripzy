import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Search, MapPin, Calendar, Filter } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { SearchFilters } from '../../types';
import { format } from 'date-fns';

interface SearchFormProps {
  onSearch: (filters: SearchFilters) => void;
  loading?: boolean;
}

export function SearchForm({ onSearch, loading = false }: SearchFormProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<SearchFilters>({
    defaultValues: {
      travel_mode: 'all',
      date: format(new Date(), 'yyyy-MM-dd'),
    }
  });

  const travelMode = watch('travel_mode');

  const onSubmit = (data: SearchFilters) => {
    onSearch(data);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-9 h-5 w-5 text-gray-400" />
            <Input
              {...register('source', { required: 'Source is required' })}
              label="From"
              placeholder="Source city"
              className="pl-10"
              error={errors.source?.message}
            />
          </div>

          <div className="relative">
            <MapPin className="absolute left-3 top-9 h-5 w-5 text-gray-400" />
            <Input
              {...register('destination', { required: 'Destination is required' })}
              label="To"
              placeholder="Destination city"
              className="pl-10"
              error={errors.destination?.message}
            />
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-9 h-5 w-5 text-gray-400" />
            <Input
              {...register('date', { required: 'Date is required' })}
              label="Travel Date"
              type="date"
              min={format(new Date(), 'yyyy-MM-dd')}
              className="pl-10"
              error={errors.date?.message}
            />
          </div>

          <div className="flex items-end">
            <Button
              type="submit"
              loading={loading}
              className="w-full h-10"
              size="lg"
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-500 transition-colors"
          >
            <Filter className="w-4 h-4" />
            <span>Advanced Filters</span>
          </button>

          <div className="flex space-x-2">
            {(['all', 'bus', 'train', 'flight'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setValue('travel_mode', mode)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  travelMode === mode
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {mode === 'all' ? 'All' : mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {showAdvanced && (
          <div className="pt-4 border-t border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price Range
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Any Price</option>
                  <option value="0-500">₹0 - ₹500</option>
                  <option value="500-1000">₹500 - ₹1,000</option>
                  <option value="1000-2000">₹1,000 - ₹2,000</option>
                  <option value="2000+">₹2,000+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Departure Time
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Any Time</option>
                  <option value="morning">Morning (6AM - 12PM)</option>
                  <option value="afternoon">Afternoon (12PM - 6PM)</option>
                  <option value="evening">Evening (6PM - 12AM)</option>
                  <option value="night">Night (12AM - 6AM)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sort By
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="price">Price (Low to High)</option>
                  <option value="duration">Duration</option>
                  <option value="departure">Departure Time</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}