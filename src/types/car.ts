export type ConditionType = 'New' | 'Used';
export type BodyType = 'Sedan' | 'SUV' | 'Wagon' | 'Hatchback';
export type AvailabilityType = 'Buy & Rent' | 'Buy Only' | 'Rent Only';
export type DealMode = 'all' | 'buy' | 'rent';
export type ConditionFilter = 'All' | 'New' | 'Used';
export type YearRange = 'all' | '2024-2026' | '2020-2023' | '2015-2019';

export type NavId =
  | 'home'
  | 'buy-cars'
  | 'rent-cars'
  | 'used-cars'
  | 'offers'
  | 'finance'
  | 'services'
  | 'about'
  | 'blog'
  | 'contact';

export type BookingMode = 'buy' | 'rent' | 'service';
export type InfoModalType = 'offers' | 'about' | 'blog' | 'contact' | null;

export interface Car {
  id: string;
  brand: string;
  model: string;
  fullName: string;
  condition: ConditionType;
  availableFor: AvailabilityType;
  bodyType: BodyType;
  fuel: string;
  transmission: string;
  mileage: string;
  priceGhs: number;
  priceLabel: string;
  rentPerDayGhs: number;
  rentLabel: string;
  engine: string;
  power: string;
  seating: string;
  year: number;
  kmDriven?: string;
  bestSeller?: boolean;
  image: string;
  colorName: string;
  colorHex: string;
  swatchHex?: string;
  highlights: string[];
  servicePlan: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  includes: string[];
  category?: 'auto' | 'account';
}

export interface HeroSlide {
  headlineTop: string;
  headlineAccent: string;
  subtitle: string;
  primaryLabel: string;
  secondaryLabel: string;
  primaryAction: 'explore' | 'rent' | 'test-drive' | 'service';
  secondaryAction: 'explore' | 'rent' | 'test-drive' | 'service';
  image: string;
  imageAlt: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  content: string;
}
