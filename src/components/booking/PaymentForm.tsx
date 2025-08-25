import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CreditCard, Lock } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface PaymentFormProps {
  amount: number;
  onPaymentComplete: () => void;
  onBack: () => void;
}

interface PaymentFormData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolder: string;
}

export function PaymentForm({ amount, onPaymentComplete, onBack }: PaymentFormProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'wallet'>('card');
  const [processing, setProcessing] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<PaymentFormData>();

  const onSubmit = async (data: PaymentFormData) => {
    setProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onPaymentComplete();
  };

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'upi', name: 'UPI Payment', icon: '📱' },
    { id: 'wallet', name: 'Digital Wallet', icon: '💳' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center bg-blue-50 rounded-lg p-4">
        <p className="text-lg font-semibold text-gray-900">
          Total Amount: ₹{amount.toLocaleString()}
        </p>
        <p className="text-sm text-gray-600">Secure payment powered by TravelBook</p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium text-gray-900">Select Payment Method</h4>
        {paymentMethods.map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => setPaymentMethod(method.id as any)}
            className={`w-full p-4 rounded-lg border-2 transition-colors ${
              paymentMethod === method.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-3">
              {typeof method.icon === 'string' ? (
                <span className="text-2xl">{method.icon}</span>
              ) : (
                <method.icon className="w-6 h-6" />
              )}
              <span className="font-medium">{method.name}</span>
            </div>
          </button>
        ))}
      </div>

      {paymentMethod === 'card' && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            {...register('cardHolder', { required: 'Cardholder name is required' })}
            label="Cardholder Name"
            placeholder="Enter cardholder name"
            error={errors.cardHolder?.message}
          />
          
          <Input
            {...register('cardNumber', {
              required: 'Card number is required',
              pattern: {
                value: /^\d{16}$/,
                message: 'Card number must be 16 digits'
              }
            })}
            label="Card Number"
            placeholder="1234 5678 9012 3456"
            maxLength={16}
            error={errors.cardNumber?.message}
          />
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              {...register('expiryDate', {
                required: 'Expiry date is required',
                pattern: {
                  value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                  message: 'Format: MM/YY'
                }
              })}
              label="Expiry Date"
              placeholder="MM/YY"
              maxLength={5}
              error={errors.expiryDate?.message}
            />
            
            <Input
              {...register('cvv', {
                required: 'CVV is required',
                pattern: {
                  value: /^\d{3,4}$/,
                  message: 'CVV must be 3 or 4 digits'
                }
              })}
              label="CVV"
              placeholder="123"
              maxLength={4}
              error={errors.cvv?.message}
            />
          </div>

          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
            <Lock className="w-4 h-4" />
            <span>Your payment information is secure and encrypted</span>
          </div>

          <div className="flex space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="flex-1"
              disabled={processing}
            >
              Back
            </Button>
            <Button
              type="submit"
              loading={processing}
              className="flex-1"
            >
              {processing ? 'Processing...' : `Pay ₹${amount.toLocaleString()}`}
            </Button>
          </div>
        </form>
      )}

      {paymentMethod === 'upi' && (
        <div className="space-y-4">
          <Input
            label="UPI ID"
            placeholder="yourname@upi"
            className="text-center"
          />
          <div className="text-center">
            <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-8">
              <div className="text-gray-400 text-lg mb-2">📱</div>
              <p className="text-gray-600">QR Code will appear here</p>
            </div>
          </div>
          <div className="flex space-x-4">
            <Button variant="outline" onClick={onBack} className="flex-1">
              Back
            </Button>
            <Button onClick={onPaymentComplete} className="flex-1">
              Complete Payment
            </Button>
          </div>
        </div>
      )}

      {paymentMethod === 'wallet' && (
        <div className="space-y-4">
          <div className="space-y-2">
            {['PayTM', 'PhonePe', 'Google Pay', 'Amazon Pay'].map(wallet => (
              <button
                key={wallet}
                className="w-full p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors text-left"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    💳
                  </div>
                  <span>{wallet}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="flex space-x-4">
            <Button variant="outline" onClick={onBack} className="flex-1">
              Back
            </Button>
            <Button onClick={onPaymentComplete} className="flex-1">
              Complete Payment
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}