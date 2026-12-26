export type ProgramCategory = 'All' | 'Strength' | 'Conditioning' | 'Mobility & Coaching';

export interface FitnessProgram {
  id: string;
  title: string;
  category: Exclude<ProgramCategory, 'All'>;
  duration: string;
  level: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imagePosition?: string;
  schedule: string;
  coachLead: string;
  outcomes: string[];
  equipment: string[];
}

export interface MembershipPlan {
  id: 'basic' | 'pro' | 'elite';
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experienceYears: number;
  bio: string;
  image?: string;
  imagePosition?: string;
  accentInitials: string;
  certifications: string;
  socials: {
    instagram: string;
    linkedin: string;
    twitter: string;
  };
}

export interface TransformationStory {
  id: string;
  memberName: string;
  program: string;
  timeframe: string;
  metricOutcome: string;
  beforeSummary: string;
  afterSummary: string;
  beforeStat: string;
  afterStat: string;
  quote: string;
  rating: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  plan: string;
  rating: number;
  outcomeMetric: string;
  quote: string;
}

export type GalleryCategory =
  | 'All'
  | 'Gym Interior'
  | 'Weight Area'
  | 'Cardio & Conditioning'
  | 'Group & Studio';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  imagePosition?: string;
  spanClass?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
