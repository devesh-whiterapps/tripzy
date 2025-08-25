export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'user';
  created_at: string;
}

export interface TravelOption {
  id: string;
  operator_name: string;
  route: string;
  source: string;
  destination: string;
  departure_time: string;
  arrival_time: string;
  price: number;
  available_seats: number;
  total_seats: number;
  travel_mode: 'bus' | 'train' | 'flight';
  amenities: string[];
  created_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  travel_option_id: string;
  passenger_details: PassengerDetail[];
  selected_seats: string[];
  total_amount: number;
  booking_status: 'confirmed' | 'cancelled' | 'pending';
  payment_status: 'completed' | 'pending' | 'failed';
  booking_date: string;
  travel_date: string;
  created_at: string;
}

export interface PassengerDetail {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  phone?: string;
  email?: string;
}

export interface SearchFilters {
  source: string;
  destination: string;
  date: string;
  travel_mode?: 'bus' | 'train' | 'flight' | 'all';
}