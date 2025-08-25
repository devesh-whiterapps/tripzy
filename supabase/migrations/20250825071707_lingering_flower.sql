/*
  # Create bookings table

  1. New Tables
    - `bookings`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to users)
      - `travel_option_id` (uuid, foreign key to travel_options)
      - `passenger_details` (jsonb, array of passenger info)
      - `selected_seats` (text array)
      - `total_amount` (decimal, not null)
      - `booking_status` (text, check constraint)
      - `payment_status` (text, check constraint)
      - `booking_date` (date, not null)
      - `travel_date` (date, not null)
      - `created_at` (timestamp with timezone, default now())

  2. Security
    - Enable RLS on `bookings` table
    - Add policy for users to read their own bookings
    - Add policy for users to create their own bookings
    - Add policy for users to update their own bookings
    - Add policy for admins to read all bookings
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  travel_option_id uuid NOT NULL REFERENCES travel_options(id) ON DELETE CASCADE,
  passenger_details jsonb NOT NULL DEFAULT '[]',
  selected_seats text[] NOT NULL DEFAULT '{}',
  total_amount decimal(10,2) NOT NULL CHECK (total_amount > 0),
  booking_status text NOT NULL DEFAULT 'pending' CHECK (booking_status IN ('confirmed', 'cancelled', 'pending')),
  payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('completed', 'pending', 'failed')),
  booking_date date NOT NULL DEFAULT CURRENT_DATE,
  travel_date date NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own bookings"
  ON bookings
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookings"
  ON bookings
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings"
  ON bookings
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can read all bookings"
  ON bookings
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );