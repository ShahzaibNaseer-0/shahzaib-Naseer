export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'youtube' | 'cinematic' | 'reels' | 'ads' | 'motion-graphics';
  videoUrl: string; // Embeddable URL or fallback
  videoProvider: 'youtube' | 'vimeo' | 'direct';
  imagePlaceholderString: string; // Prompt used to find matching image or style
  thumbnailUrl: string; // Visual thumbnail
  length: string; // e.g. "02:45"
  tags: string[];
  client: string;
  year: string;
  stats?: { label: string; value: string }; // e.g. "Views: 2.5M" or "CTR: 9.8%"
  beforeImage?: string; // For the color grading slider if we demonstrate colorist work
  afterImage?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  deliverables: string[];
  badge?: string;
  iconName: string; // Lucide icon name mapping
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string; // "per project" or "monthly retainer"
  description: string;
  features: string[];
  popular: boolean;
  isCustomInquiry?: boolean;
}
