/*
  # Clean City & Civic Sense Platform Database Schema

  This migration creates the complete database structure for the Clean City platform.

  ## New Tables

  ### 1. `profiles`
  - `id` (uuid, primary key) - Links to auth.users
  - `email` (text) - User email
  - `full_name` (text) - User's full name
  - `phone` (text) - Contact number
  - `contribution_points` (integer) - Points for reward system
  - `reward_level` (text) - Bronze/Silver/Gold
  - `created_at` (timestamptz) - Account creation timestamp

  ### 2. `problems`
  - `id` (uuid, primary key) - Unique problem identifier
  - `user_id` (uuid) - Reporter's user ID
  - `problem_type` (text) - Type: Garbage/Pothole/Street Light/Other
  - `location` (text) - Problem location
  - `description` (text) - Problem description
  - `photo_url` (text) - URL of uploaded photo
  - `status` (text) - Status: Pending/Approved/Resolved
  - `created_at` (timestamptz) - Report timestamp

  ### 3. `volunteers`
  - `id` (uuid, primary key) - Unique volunteer record
  - `user_id` (uuid) - Volunteer's user ID
  - `activities_participated` (integer) - Count of activities
  - `hours_contributed` (integer) - Total hours volunteered
  - `joined_at` (timestamptz) - Registration timestamp

  ### 4. `cleanliness_drives`
  - `id` (uuid, primary key) - Unique drive identifier
  - `title` (text) - Drive name
  - `location` (text) - Drive location
  - `date` (date) - Drive date
  - `time` (text) - Drive time
  - `description` (text) - Drive details
  - `participants` (integer) - Number of participants
  - `status` (text) - Upcoming/Completed
  - `created_at` (timestamptz) - Creation timestamp

  ### 5. `drive_participants`
  - `id` (uuid, primary key) - Unique participation record
  - `drive_id` (uuid) - Reference to cleanliness_drives
  - `user_id` (uuid) - Participant's user ID
  - `joined_at` (timestamptz) - Join timestamp

  ### 6. `donations`
  - `id` (uuid, primary key) - Unique donation identifier
  - `user_id` (uuid, nullable) - Donor's user ID (null for anonymous)
  - `amount` (numeric) - Donation amount
  - `donor_name` (text) - Donor name
  - `donor_email` (text) - Donor email
  - `message` (text) - Optional message
  - `created_at` (timestamptz) - Donation timestamp

  ### 7. `gallery_items`
  - `id` (uuid, primary key) - Unique gallery item
  - `title` (text) - Item title
  - `before_photo_url` (text) - Before cleaning photo
  - `after_photo_url` (text) - After cleaning photo
  - `location` (text) - Location of the cleanup
  - `drive_id` (uuid, nullable) - Associated drive
  - `created_at` (timestamptz) - Upload timestamp

  ### 8. `achievements`
  - `id` (uuid, primary key) - Unique achievement record
  - `total_areas_cleaned` (integer) - Count of cleaned areas
  - `total_volunteers` (integer) - Total volunteer count
  - `total_garbage_collected` (numeric) - Garbage in kg
  - `cities_reached` (integer) - Number of cities
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security

  1. Enable RLS on all tables
  2. Authenticated users can:
     - Read their own profile and all public data
     - Create problem reports, volunteer registrations, donations
     - Update their own profile
  3. Public read access for:
     - Cleanliness drives
     - Gallery items
     - Achievements (aggregate data)
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  phone text,
  contribution_points integer DEFAULT 0,
  reward_level text DEFAULT 'Bronze Cleaner',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create problems table
CREATE TABLE IF NOT EXISTS problems (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  problem_type text NOT NULL,
  location text NOT NULL,
  description text NOT NULL,
  photo_url text,
  status text DEFAULT 'Pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE problems ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view problems"
  ON problems FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create problems"
  ON problems FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own problems"
  ON problems FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create volunteers table
CREATE TABLE IF NOT EXISTS volunteers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  activities_participated integer DEFAULT 0,
  hours_contributed integer DEFAULT 0,
  joined_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE volunteers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view volunteers"
  ON volunteers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can register as volunteer"
  ON volunteers FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own volunteer record"
  ON volunteers FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create cleanliness_drives table
CREATE TABLE IF NOT EXISTS cleanliness_drives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  location text NOT NULL,
  date date NOT NULL,
  time text NOT NULL,
  description text,
  participants integer DEFAULT 0,
  status text DEFAULT 'Upcoming',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE cleanliness_drives ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view drives"
  ON cleanliness_drives FOR SELECT
  TO authenticated
  USING (true);

-- Create drive_participants table
CREATE TABLE IF NOT EXISTS drive_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  drive_id uuid REFERENCES cleanliness_drives(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  joined_at timestamptz DEFAULT now(),
  UNIQUE(drive_id, user_id)
);

ALTER TABLE drive_participants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view participants"
  ON drive_participants FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can join drives"
  ON drive_participants FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create donations table
CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  amount numeric NOT NULL CHECK (amount > 0),
  donor_name text NOT NULL,
  donor_email text NOT NULL,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view donations"
  ON donations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can create donation"
  ON donations FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create gallery_items table
CREATE TABLE IF NOT EXISTS gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  before_photo_url text NOT NULL,
  after_photo_url text NOT NULL,
  location text NOT NULL,
  drive_id uuid REFERENCES cleanliness_drives(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view gallery"
  ON gallery_items FOR SELECT
  TO authenticated
  USING (true);

-- Create achievements table (single row for global stats)
CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  total_areas_cleaned integer DEFAULT 0,
  total_volunteers integer DEFAULT 0,
  total_garbage_collected numeric DEFAULT 0,
  cities_reached integer DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view achievements"
  ON achievements FOR SELECT
  TO authenticated
  USING (true);

-- Insert initial achievements record
INSERT INTO achievements (total_areas_cleaned, total_volunteers, total_garbage_collected, cities_reached)
VALUES (0, 0, 0, 0);

-- Insert sample cleanliness drives
INSERT INTO cleanliness_drives (title, location, date, time, description, status)
VALUES 
  ('City Park Cleanup Drive', 'Central City Park, Main Street', '2024-02-15', '9:00 AM - 12:00 PM', 'Join us for a morning cleanup at our beautiful city park. We will provide all necessary equipment.', 'Upcoming'),
  ('Beach Cleaning Initiative', 'Sunset Beach, Coastal Road', '2024-02-22', '7:00 AM - 11:00 AM', 'Help us keep our beaches clean and protect marine life. Early morning session to beat the heat.', 'Upcoming'),
  ('Neighborhood Clean-Up', 'Green Valley Society, Block A', '2024-02-10', '4:00 PM - 6:00 PM', 'Community initiative to clean our neighborhood streets and gardens. All residents welcome!', 'Completed');

-- Insert sample gallery items with placeholder images
INSERT INTO gallery_items (title, before_photo_url, after_photo_url, location)
VALUES 
  ('Main Street Transformation', 'https://images.pexels.com/photos/2768961/pexels-photo-2768961.jpeg', 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg', 'Main Street, Downtown'),
  ('Park Cleanup Success', 'https://images.pexels.com/photos/3181031/pexels-photo-3181031.jpeg', 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg', 'Central Park'),
  ('Road Repair & Cleanup', 'https://images.pexels.com/photos/4587955/pexels-photo-4587955.jpeg', 'https://images.pexels.com/photos/1647962/pexels-photo-1647962.jpeg', 'Highway 101');
