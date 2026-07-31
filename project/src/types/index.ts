export type CareerStage = 'Student' | 'Fresh Graduate' | 'Working Professional' | 'Job Seeker';

export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
  career_stage: CareerStage | null;
  target_role: string | null;
  bio: string | null;
  location: string | null;
  phone: string | null;
  resume_score: number | null;
  interview_score: number | null;
  placement_readiness: number | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface Course {
  id: string;
  title: string;
  provider: string | null;
  category: string | null;
  difficulty: string | null;
  duration_hours: number | null;
  skills: string[];
  rating: number | null;
  thumbnail_url: string | null;
  url: string | null;
  description: string | null;
  created_at: string | null;
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string | null;
  progress: number;
  status: string;
  enrolled_at: string;
  completed_at: string | null;
  course?: Course;
}

export interface Payment {
  id: string;
  user_id: string;
  amount: number;
  currency: string;
  status: string;
  plan: string | null;
  provider: string;
  provider_payment_id: string | null;
  created_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  skills: string[];
  repo_url: string | null;
  demo_url: string | null;
  featured: boolean;
  created_at: string;
}

export interface AppNotification {
  id: string;
  user_id: string;
  type: string | null;
  title: string;
  message: string | null;
  link: string | null;
  is_read: boolean;
  created_at: string;
}
