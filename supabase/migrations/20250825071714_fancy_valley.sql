/*
  # Insert sample travel data for development

  1. Sample Data
    - Insert sample travel options for buses, trains, and flights
    - Cover popular routes in India
    - Include various operators and price points

  2. Notes
    - This data is for development and demonstration purposes
    - Real production data would be managed through admin interface
*/

INSERT INTO travel_options (operator_name, route, source, destination, departure_time, arrival_time, price, available_seats, total_seats, travel_mode, amenities) VALUES
-- Bus Options
('Express Travels', 'Mumbai - Delhi', 'Mumbai', 'Delhi', '08:00', '20:00', 1200.00, 15, 40, 'bus', '{"wifi", "meals", "entertainment"}'),
('Royal Express', 'Mumbai - Delhi', 'Mumbai', 'Delhi', '22:00', '12:00', 1500.00, 8, 35, 'bus', '{"wifi", "meals"}'),
('Highway King', 'Mumbai - Delhi', 'Mumbai', 'Delhi', '14:30', '04:30', 1000.00, 20, 45, 'bus', '{"wifi"}'),

('Shatabdi Travels', 'Delhi - Mumbai', 'Delhi', 'Mumbai', '09:00', '21:00', 1300.00, 12, 40, 'bus', '{"wifi", "meals", "entertainment"}'),
('Metro Express', 'Delhi - Mumbai', 'Delhi', 'Mumbai', '21:30', '11:30', 1100.00, 18, 42, 'bus', '{"wifi", "meals"}'),

('South Travels', 'Bangalore - Chennai', 'Bangalore', 'Chennai', '06:00', '12:00', 800.00, 25, 50, 'bus', '{"wifi", "meals"}'),
('City Express', 'Bangalore - Chennai', 'Bangalore', 'Chennai', '15:00', '21:00', 750.00, 30, 48, 'bus', '{"wifi"}'),

-- Train Options
('Rajdhani Express', 'Mumbai - Delhi', 'Mumbai', 'Delhi', '16:30', '10:30', 2500.00, 120, 300, 'train', '{"wifi", "meals", "entertainment"}'),
('Shatabdi Express', 'Mumbai - Delhi', 'Mumbai', 'Delhi', '06:00', '14:00', 1800.00, 85, 200, 'train', '{"wifi", "meals"}'),
('Duronto Express', 'Mumbai - Delhi', 'Mumbai', 'Delhi', '22:15', '14:45', 2200.00, 95, 250, 'train', '{"wifi", "meals", "entertainment"}'),

('Gujarat Mail', 'Delhi - Mumbai', 'Delhi', 'Mumbai', '19:45', '13:20', 2400.00, 110, 280, 'train', '{"wifi", "meals"}'),
('August Kranti Rajdhani', 'Delhi - Mumbai', 'Delhi', 'Mumbai', '17:20', '10:05', 2600.00, 75, 220, 'train', '{"wifi", "meals", "entertainment"}'),

('Shatabdi Express', 'Bangalore - Chennai', 'Bangalore', 'Chennai', '06:00', '10:45', 1200.00, 160, 400, 'train', '{"wifi", "meals"}'),
('Brindavan Express', 'Bangalore - Chennai', 'Bangalore', 'Chennai', '07:00', '12:30', 900.00, 200, 500, 'train', '{"meals"}'),

-- Flight Options
('SkyLine Airlines', 'Mumbai - Delhi', 'Mumbai', 'Delhi', '06:15', '08:30', 4500.00, 50, 180, 'flight', '{"wifi", "meals", "entertainment"}'),
('AirIndia Express', 'Mumbai - Delhi', 'Mumbai', 'Delhi', '12:45', '15:00', 3800.00, 35, 160, 'flight', '{"wifi", "meals"}'),
('JetSpice Airways', 'Mumbai - Delhi', 'Mumbai', 'Delhi', '18:30', '20:45', 5200.00, 20, 150, 'flight', '{"wifi", "meals", "entertainment"}'),
('IndiGo Airlines', 'Mumbai - Delhi', 'Mumbai', 'Delhi', '09:15', '11:30', 4200.00, 45, 180, 'flight', '{"wifi", "meals"}'),

('Air India', 'Delhi - Mumbai', 'Delhi', 'Mumbai', '07:00', '09:15', 4300.00, 40, 170, 'flight', '{"wifi", "meals", "entertainment"}'),
('SpiceJet', 'Delhi - Mumbai', 'Delhi', 'Mumbai', '13:30', '15:45', 3900.00, 55, 180, 'flight', '{"wifi", "meals"}'),
('Vistara', 'Delhi - Mumbai', 'Delhi', 'Mumbai', '20:00', '22:15', 5500.00, 25, 140, 'flight', '{"wifi", "meals", "entertainment"}'),

('IndiGo', 'Bangalore - Chennai', 'Bangalore', 'Chennai', '08:30', '09:45', 3200.00, 80, 180, 'flight', '{"wifi", "meals"}'),
('Air Asia', 'Bangalore - Chennai', 'Bangalore', 'Chennai', '14:15', '15:30', 2800.00, 90, 180, 'flight', '{"wifi"}'),
('SpiceJet', 'Bangalore - Chennai', 'Bangalore', 'Chennai', '19:45', '21:00', 3100.00, 70, 180, 'flight', '{"wifi", "meals"}'),

-- Additional routes
('Volvo Express', 'Mumbai - Pune', 'Mumbai', 'Pune', '08:00', '11:30', 450.00, 35, 45, 'bus', '{"wifi"}'),
('Neeta Travels', 'Mumbai - Pune', 'Mumbai', 'Pune', '15:00', '18:30', 500.00, 28, 40, 'bus', '{"wifi", "meals"}'),

('Deccan Express', 'Mumbai - Pune', 'Mumbai', 'Pune', '07:10', '10:25', 800.00, 150, 400, 'train', '{"meals"}'),
('Pragati Express', 'Mumbai - Pune', 'Mumbai', 'Pune', '17:35', '20:50', 750.00, 180, 450, 'train', '{"meals"}'),

('Air India Express', 'Mumbai - Pune', 'Mumbai', 'Pune', '10:30', '11:15', 2500.00, 60, 150, 'flight', '{"meals"}'),
('SpiceJet', 'Mumbai - Pune', 'Mumbai', 'Pune', '16:45', '17:30', 2200.00, 75, 180, 'flight', '{"wifi"}');