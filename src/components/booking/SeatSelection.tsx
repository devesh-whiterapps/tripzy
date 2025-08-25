import React, { useState, useEffect } from 'react';
import { TravelOption } from '../../types';
import { Button } from '../ui/Button';

interface SeatSelectionProps {
  option: TravelOption;
  onSeatSelection: (seats: string[]) => void;
}

export function SeatSelection({ option, onSeatSelection }: SeatSelectionProps) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [occupiedSeats, setOccupiedSeats] = useState<string[]>([]);

  useEffect(() => {
    // Simulate occupied seats
    const occupied = [];
    const occupiedCount = option.total_seats - option.available_seats;
    for (let i = 0; i < occupiedCount; i++) {
      occupied.push(`${Math.floor(Math.random() * 10) + 1}${String.fromCharCode(65 + Math.floor(Math.random() * 4))}`);
    }
    setOccupiedSeats(occupied);
  }, [option]);

  const generateSeats = () => {
    const seats = [];
    const rows = Math.ceil(option.total_seats / 4);
    
    for (let row = 1; row <= rows; row++) {
      const rowSeats = [];
      for (let seatLetter of ['A', 'B', 'C', 'D']) {
        const seatId = `${row}${seatLetter}`;
        if (seats.length < option.total_seats) {
          rowSeats.push(seatId);
        }
      }
      seats.push(rowSeats);
    }
    
    return seats;
  };

  const seatLayout = generateSeats();

  const toggleSeat = (seatId: string) => {
    if (occupiedSeats.includes(seatId)) return;
    
    setSelectedSeats(prev => 
      prev.includes(seatId) 
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    );
  };

  const getSeatClass = (seatId: string) => {
    if (occupiedSeats.includes(seatId)) {
      return 'bg-red-500 text-white cursor-not-allowed';
    }
    if (selectedSeats.includes(seatId)) {
      return 'bg-blue-600 text-white';
    }
    return 'bg-gray-200 hover:bg-gray-300 text-gray-700';
  };

  const handleContinue = () => {
    if (selectedSeats.length > 0) {
      onSeatSelection(selectedSeats);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="bg-gray-800 text-white py-2 px-6 rounded-t-2xl inline-block">
          Driver
        </div>
      </div>

      <div className="max-w-md mx-auto space-y-2">
        {seatLayout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center space-x-2">
            <div className="flex space-x-2">
              {row.slice(0, 2).map(seatId => (
                <button
                  key={seatId}
                  onClick={() => toggleSeat(seatId)}
                  className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${getSeatClass(seatId)}`}
                  disabled={occupiedSeats.includes(seatId)}
                >
                  {seatId}
                </button>
              ))}
            </div>
            <div className="w-8"></div>
            <div className="flex space-x-2">
              {row.slice(2).map(seatId => (
                <button
                  key={seatId}
                  onClick={() => toggleSeat(seatId)}
                  className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${getSeatClass(seatId)}`}
                  disabled={occupiedSeats.includes(seatId)}
                >
                  {seatId}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gray-200 rounded"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-600 rounded"></div>
          <span>Selected</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span>Occupied</span>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="font-medium text-gray-900">Selected Seats: {selectedSeats.join(', ')}</p>
            <p className="text-sm text-gray-600">
              Total: ₹{(selectedSeats.length * option.price).toLocaleString()}
            </p>
          </div>
          <Button
            onClick={handleContinue}
            disabled={selectedSeats.length === 0}
          >
            Continue ({selectedSeats.length} seats)
          </Button>
        </div>
      </div>
    </div>
  );
}