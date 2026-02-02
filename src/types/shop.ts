export interface OpeningHour {
  weekday: string;
  hours: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  description: string;
  primaryButtonText: string;
  secondaryButtonText: string;
}

export interface ShopInfo {
  id: 'shop-info';
  name: string;
  description: string;
  address: string;
  phone: string;
  email?: string;
  facebookUrl?: string;
  lineUrl?: string;
  googleMapsUrl?: string;
  openingHours: OpeningHour[];
  heroContent: HeroContent;
  createdAt: Date;
  updatedAt: Date;
}

export interface ShopInfoFormData {
  name: string;
  description: string;
  address: string;
  phone: string;
  email?: string;
  facebookUrl?: string;
  lineUrl?: string;
  googleMapsUrl?: string;
  openingHours: OpeningHour[];
  heroContent: HeroContent;
}
