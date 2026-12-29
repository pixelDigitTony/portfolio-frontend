export interface Project {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  role?: string;
  problem?: string;
  solution?: string;
  impact: string[];
  architecture: string[];
  confidentiality: 'public' | 'redacted' | 'private';
  status: 'draft' | 'published';
  category: 'work' | 'personal';
  featured: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export type ProjectPayload = Omit<Project, '_id' | 'createdAt' | 'updatedAt'>;

export interface ApiResponse<T> {
  data: T;
  error?: string;
}

export interface PriceOffer {
  id: string;
  name: string;
  scope: string;
  usdCents: number;
  basis: 'hourly' | 'fixed' | 'starting' | 'monthly';
  order: number;
}

export interface RateCard {
  currency: 'USD';
  exchange: { phpPerUsd: string; effectiveDate: string; source: string; sourceUrl: string };
  offers: PriceOffer[];
}
