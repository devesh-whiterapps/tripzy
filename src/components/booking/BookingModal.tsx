import React, { useState } from 'react';
import { TravelOption, PassengerDetail } from '../../types';
import { Modal } from '../ui/Modal';
import { SeatSelection } from './SeatSelection';
import { PassengerForm } from './PassengerForm';
import { PaymentForm } from './PaymentForm';
import { BookingSummary } from './BookingSummary';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  option: TravelOption | null;
  onBookingComplete: () => void;
}

type BookingStep = 'seats' | 'passengers' | 'payment' | 'confirmation';

export function BookingModal({ isOpen, onClose, option, onBookingComplete }: BookingModalProps) {
  const [currentStep, setCurrentStep] = useState<BookingStep>('seats');
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [passengers, setPassengers] = useState<PassengerDetail[]>([]);

  if (!option) return null;

  const handleSeatSelection = (seats: string[]) => {
    setSelectedSeats(seats);
    setCurrentStep('passengers');
  };

  const handlePassengerDetails = (passengerDetails: PassengerDetail[]) => {
    setPassengers(passengerDetails);
    setCurrentStep('payment');
  };

  const handlePaymentComplete = () => {
    setCurrentStep('confirmation');
    setTimeout(() => {
      onBookingComplete();
      onClose();
      // Reset state
      setCurrentStep('seats');
      setSelectedSeats([]);
      setPassengers([]);
    }, 3000);
  };

  const totalAmount = selectedSeats.length * option.price;

  const stepTitles = {
    seats: 'Select Seats',
    passengers: 'Passenger Details',
    payment: 'Payment',
    confirmation: 'Booking Confirmed',
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={stepTitles[currentStep]}
      size="xl"
    >
      <div className="space-y-6">
        {/* Progress indicator */}
        <div className="flex items-center justify-between">
          {Object.keys(stepTitles).map((step, index) => (
            <React.Fragment key={step}>
              <div className={`flex items-center space-x-2 ${
                currentStep === step ? 'text-blue-600' : 
                Object.keys(stepTitles).indexOf(currentStep) > index ? 'text-green-600' : 'text-gray-400'
              }`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === step ? 'bg-blue-100' : 
                  Object.keys(stepTitles).indexOf(currentStep) > index ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  {Object.keys(stepTitles).indexOf(currentStep) > index ? '✓' : index + 1}
                </div>
                <span className="text-sm font-medium">{stepTitles[step as BookingStep]}</span>
              </div>
              {index < Object.keys(stepTitles).length - 1 && (
                <div className={`flex-1 h-1 mx-4 rounded ${
                  Object.keys(stepTitles).indexOf(currentStep) > index ? 'bg-green-200' : 'bg-gray-200'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step content */}
        <div className="min-h-[400px]">
          {currentStep === 'seats' && (
            <SeatSelection
              option={option}
              onSeatSelection={handleSeatSelection}
            />
          )}
          
          {currentStep === 'passengers' && (
            <PassengerForm
              seatCount={selectedSeats.length}
              onSubmit={handlePassengerDetails}
              onBack={() => setCurrentStep('seats')}
            />
          )}
          
          {currentStep === 'payment' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <PaymentForm
                amount={totalAmount}
                onPaymentComplete={handlePaymentComplete}
                onBack={() => setCurrentStep('passengers')}
              />
              <BookingSummary
                option={option}
                selectedSeats={selectedSeats}
                passengers={passengers}
                totalAmount={totalAmount}
              />
            </div>
          )}
          
          {currentStep === 'confirmation' && (
            <div className="text-center py-8">
              <div className="text-green-600 text-6xl mb-4">✓</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Booking Confirmed!</h3>
              <p className="text-gray-600 mb-6">
                Your booking has been successfully confirmed. You will receive a confirmation email shortly.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 max-w-md mx-auto">
                <p className="text-sm text-gray-600 mb-2">Booking ID</p>
                <p className="font-mono text-lg font-semibold text-gray-900">
                  TB{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}