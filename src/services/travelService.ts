import { supabase } from '../lib/supabase';
import { TravelOption, SearchFilters, Booking } from '../types';

export const travelService = {
  async searchTravelOptions(filters: SearchFilters): Promise<TravelOption[]> {
    try {
      let query = supabase
        .from('travel_options')
        .select('*')
        .eq('source', filters.source)
        .eq('destination', filters.destination);

      if (filters.travel_mode && filters.travel_mode !== 'all') {
        query = query.eq('travel_mode', filters.travel_mode);
      }

      const { data, error } = await query;

      if (error) throw error;

      return data || [];
    } catch (error) {
      console.error('Error searching travel options:', error);
      throw error;
    }
  },

  async createBooking(booking: Omit<Booking, 'id' | 'created_at'>): Promise<Booking> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .insert(booking)
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  },

  async getUserBookings(userId: string): Promise<Booking[]> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          travel_option:travel_options(*)
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return data || [];
    } catch (error) {
      console.error('Error fetching user bookings:', error);
      throw error;
    }
  },

  async cancelBooking(bookingId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ booking_status: 'cancelled' })
        .eq('id', bookingId);

      if (error) throw error;
    } catch (error) {
      console.error('Error cancelling booking:', error);
      throw error;
    }
  },

  // Mock data for development
  getMockTravelOptions(): TravelOption[] {
    return [
      {
        id: '1',
        operator_name: 'Express Travels',
        route: 'Mumbai - Delhi',
        source: 'Mumbai',
        destination: 'Delhi',
        departure_time: '08:00',
        arrival_time: '20:00',
        price: 1200,
        available_seats: 15,
        total_seats: 40,
        travel_mode: 'bus',
        amenities: ['wifi', 'meals', 'entertainment'],
        created_at: new Date().toISOString(),
      },
      {
        id: '2',
        operator_name: 'Raj Express',
        route: 'Mumbai - Delhi',
        source: 'Mumbai',
        destination: 'Delhi',
        departure_time: '16:30',
        arrival_time: '10:30',
        price: 2500,
        available_seats: 120,
        total_seats: 300,
        travel_mode: 'train',
        amenities: ['wifi', 'meals'],
        created_at: new Date().toISOString(),
      },
      {
        id: '3',
        operator_name: 'SkyLine Airlines',
        route: 'Mumbai - Delhi',
        source: 'Mumbai',
        destination: 'Delhi',
        departure_time: '14:15',
        arrival_time: '16:30',
        price: 4500,
        available_seats: 50,
        total_seats: 180,
        travel_mode: 'flight',
        amenities: ['wifi', 'meals', 'entertainment'],
        created_at: new Date().toISOString(),
      },
    ];
  }
};