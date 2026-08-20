export type PageRoute = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

export interface ServiceItem {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  category: 'core' | 'architectural' | 'finishing' | 'protection';
  image: string;
  galleryImages: string[];
  keyFeatures: string[];
  materialsUsed: string[];
  executionTime: string;
  idealFor: string[];
  islamabadAvailability: string;
  pricingGuide?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Full Fit-Out';
  location: string;
  areaSqFt: string;
  year: string;
  servicesUsed: string[];
  heroImage: string;
  gallery: string[];
  beforeImage?: string;
  afterImage?: string;
  description: string;
  clientType: string;
  highlights: string[];
  scope: string[];
}

export interface IslamabadBranch {
  id: string;
  name: string;
  address: string;
  landmark: string;
  phone: string;
  email: string;
  hours: string;
  image: string;
  isFlagship?: boolean;
  mapCoords: {
    lat: number;
    lng: number;
  };
}

export interface ConsultationRequest {
  fullName: string;
  phone: string;
  email: string;
  preferredBranch: string;
  projectType: string;
  selectedServices: string[];
  projectNotes: string;
}
