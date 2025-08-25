import React from 'react';
import { TravelOption, PassengerDetail } from '../../types';
import { format } from 'date-fns';

interface BookingSummaryProps {
  option: TravelOption;
  selectedSeats: string[];
  passengers: PassengerDetail[];
  totalAmount: number;
}

export function BookingSummary({ option, selectedSeats, passengers, totalAmount }: BookingSummaryProps) {
  const departureTime = new Date(`2000-01-01T${option.departure_time}`);
  const arrivalTime = new Date(`2000-01-01T${option.arrival_time}`);

  return (
    <div className="bg-gray-50 rounded-lg p-6 h-fit">
      <h4 className="font-semibold text-gray-900 mb-4">Booking Summary</h4>
      
      <div className="space-y-4">
        <div className="bg-white rounded-lg p-4">
          <h5 className="font-medium text-gray-900 mb-2">{option.operator_name}</h5>
          <div className="text-sm text-gray-600 space-y-1">
            <p>{option.source} → {option.destination}</p>
            <p>
              {format(departureTime, 'HH:mm')} - {format(arrivalTime, 'HH:mm')}
            </p>
            <p className="capitalize">{option.travel_mode}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4">
          <h5 className="font-medium text-gray-900 mb-2">Selected Seats</h5>
          <p className="text-sm text-gray-600">
            {selectedSeats.join(', ')} ({selectedSeats.length} seats)
          </p>
        </div>

        <div className="bg-white rounded-lg p-4">
          <h5 className="font-medium text-gray-900 mb-2">Passengers</h5>
          <div className="space-y-2">
            {passengers.map((passenger, index) => (
              <div key={index} className="text-sm text-gray-600">
                <p className="font-medium">{passenger.name}</p>
                <p>{passenger.age} years, {passenger.gender}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Base Fare</span>
            <span>₹{(selectedSeats.length * option.price).toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Taxes & Fees</span>
            <span>₹0</span>
          </div>
          <hr className="my-2" />
          <div className="flex justify-between items-center font-semibold text-lg">
            <span>Total Amount</span>
            <span className="text-blue-600">₹{totalAmount.toLocaleString()}</span>
          </div>
        </div>

        <div className="text-xs text-gray-500 space-y-1">
          <p>• Free cancellation up to 24 hours before departure</p>
          <p>• Refund will be processed within 5-7 business days</p>
          <p>• Please carry a valid ID proof during travel</p>
        </div>
      </div>
    </div>
  );
}