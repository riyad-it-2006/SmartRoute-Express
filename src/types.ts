export interface TrackingStep {
  status: string;
  location: string;
  time: string;
  completed: boolean;
  current: boolean;
  description: string;
}

export interface ParcelDetails {
  id: string;
  sender: string;
  recipient: string;
  origin: string;
  destination: string;
  weight: string;
  type: string;
  estimatedDelivery: string;
  currentStatus: string;
  steps: TrackingStep[];
}

export interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  features: string[];
  icon: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  limits: string[];
  features: string[];
  popular: boolean;
  ctaText: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  rating: number;
  review: string;
}

export interface FAQ {
  question: string;
  answer: string;
  category: string;
}
