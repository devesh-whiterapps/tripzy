/*
  # Create travel options table

  1. New Tables
    - `travel_options`
      - `id` (uuid, primary key)
      - `operator_name` (text, not null)
      - `route` (text, not null)
      - `source` (text, not null)
      - `destination` (text, not null)
      - `departure_time` (time, not null)
      - `arrival_time` (time, not null)
      - `price` (decimal, not null)
      - `available_seats` (integer, default 0)
      - `total_seats` (integer, not null)
      - `travel_mode` (text, check constraint for bus/train/flight)
      - `amenities` (text array)
      - `created_at` (timestamp with timezone, default now())

  2. Security
    - Enable RLS on `travel_options` table
    - Add policy for authenticated users to read all travel options
    - Add policy for admin users to manage travel options
*/

CREATE TABLE IF NOT EXISTS travel_options (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  operator_name text NOT NULL,
  route text NOT NULL,
  source text NOT NULL,
  destination text NOT NULL,
  departure_time time NOT NULL,
  arrival_time time NOT NULL,
  price decimal(10,2) NOT NULL CHECK (price > 0),
  available_seats integer DEFAULT 0 CHECK (available_seats >= 0),
  total_seats integer NOT NULL CHECK (total_seats > 0),
  travel_mode text NOT NULL CHECK (travel_mode IN ('bus', 'train', 'flight')),
  amenities text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE travel_options ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read travel options"
  ON travel_options
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Only admins can manage travel options"
  ON travel_options
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );