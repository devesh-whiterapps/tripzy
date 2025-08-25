import React from 'react';
import { Clock, Users, Star, Wifi, Coffee, Tv } from 'lucide-react';
import { TravelOption } from '../../types';
import { Button } from '../ui/Button';
import { format } from 'date-fns';

interface TravelOptionCardProps {
  option: TravelOption;
  onSelect: (option: TravelOption) => void;
}

const modeIcons = {
  bus: '🚌',
  train: '🚆',
  flight: '✈️',
};

const amenityIcons = {
  wifi: Wifi,
  meals: Coffee,
  entertainment: Tv,
};

export function TravelOptionCard({ option, onSelect }: TravelOptionCardProps) {
  const departureTime = new Date(`2000-01-01T${option.departure_time}`);
  const arrivalTime = new Date(`2000-01-01T${option.arrival_time}`);
  
  const duration = Math.abs(arrivalTime.getTime() - departureTime.getTime());
  const hours = Math.floor(duration / (1000 * 60 * 60));
  const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));

  const seatsLeft = option.total_seats - (option.total_seats - option.available_seats);
  const fillPercentage = ((option.total_seats - option.available_seats) / option.total_seats) * 100;

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 hover:border-blue-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{modeIcons[option.travel_mode]}</div>
          <div>
            <h3 className="font-semibold text-gray-900">{option.operator_name}</h3>
            <p className="text-sm text-gray-500 capitalize">{option.travel_mode}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-600">₹{option.price.toLocaleString()}</div>
          <div className="text-xs text-gray-500">per person</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-900">
            {format(departureTime, 'HH:mm')}
          </div>
          <div className="text-sm text-gray-500">{option.source}</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>{hours}h {minutes}m</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1 mt-2">
            <div className="bg-blue-600 h-1 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-900">
            {format(arrivalTime, 'HH:mm')}
          </div>
          <div className="text-sm text-gray-500">{option.destination}</div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <Users className="w-4 h-4" />
            <span>{option.available_seats} seats left</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-600">4.5</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {option.amenities.slice(0, 3).map((amenity) => {
            const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons];
            return IconComponent ? (
              <IconComponent key={amenity} className="w-4 h-4 text-gray-400" />
            ) : null;
          })}
          {option.amenities.length > 3 && (
            <span className="text-xs text-gray-500">+{option.amenities.length - 3}</span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${
            fillPercentage > 80 ? 'bg-red-500' : 
            fillPercentage > 50 ? 'bg-yellow-500' : 'bg-green-500'
          }`}></div>
          <span className="text-sm text-gray-600">
            {fillPercentage > 80 ? 'Filling Fast' : 
             fillPercentage > 50 ? 'Available' : 'Good Availability'}
          </span>
        </div>

        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {/* TODO: Show details */}}
          >
            View Details
          </Button>
          <Button
            size="sm"
            onClick={() => onSelect(option)}
            disabled={option.available_seats === 0}
          >
            {option.available_seats === 0 ? 'Sold Out' : 'Book Now'}
          </Button>
        </div>
      </div>
    </div>
  );
}