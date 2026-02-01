export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  contribution_points: number;
  reward_level: string;
  created_at: string;
}

export interface Problem {
  id: string;
  user_id: string;
  problem_type: string;
  location: string;
  description: string;
  photo_url: string | null;
  status: string;
  created_at: string;
}

export interface Volunteer {
  id: string;
  user_id: string;
  activities_participated: number;
  hours_contributed: number;
  joined_at: string;
}

export interface CleanlinessDrive {
  id: string;
  title: string;
  location: string;
  date: string;
  time: string;
  description: string | null;
  participants: number;
  status: string;
  created_at: string;
}

export interface DriveParticipant {
  id: string;
  drive_id: string;
  user_id: string;
  joined_at: string;
}

export interface Donation {
  id: string;
  user_id: string | null;
  amount: number;
  donor_name: string;
  donor_email: string;
  message: string | null;
  created_at: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  before_photo_url: string;
  after_photo_url: string;
  location: string;
  drive_id: string | null;
  created_at: string;
}

export interface Achievement {
  id: string;
  total_areas_cleaned: number;
  total_volunteers: number;
  total_garbage_collected: number;
  cities_reached: number;
  updated_at: string;
}
