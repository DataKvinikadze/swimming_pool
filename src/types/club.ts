export type Language = 'en' | 'ka';

export interface LocalizedText {
  en: string;
  ka: string;
}

export type ServiceSlug = 'swimming' | 'fitness' | 'wellness' | 'massage';

export type MembershipCategory =
  | 'all'
  | 'full-club'
  | 'aquatics'
  | 'fitness'
  | 'wellness';

export type DurationKey = '1m' | '3m' | '6m' | '1y';

export interface MembershipVariant {
  duration: DurationKey;
  label: LocalizedText;
  months: number;
  priceGel: number;
  savingsPercent: number;
  visitsLabel: LocalizedText;
  accessHours: LocalizedText;
  maxVisitDuration: LocalizedText;
}

export interface MembershipPackage {
  id: string;
  slug: string;
  category: Exclude<MembershipCategory, 'all'>;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  image: string;
  featured: boolean;
  includesPool: boolean;
  includesGym: boolean;
  includesSauna: boolean;
  includesGroupClasses: boolean;
  towelsIncluded: number;
  medicalCheckIncluded: boolean;
  freezeDays: number;
  terms: LocalizedText[];
  variants: MembershipVariant[];
}

export interface ServiceScheduleItem {
  id: string;
  day: LocalizedText;
  time: string;
  activity: LocalizedText;
  zone: LocalizedText;
  instructor: string;
  level: LocalizedText;
}

export interface ServiceActivity {
  title: LocalizedText;
  description: LocalizedText;
  duration: string;
  ageOrLevel: LocalizedText;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  title: LocalizedText;
  subtitle: LocalizedText;
  shortDescription: LocalizedText;
  heroImage: string;
  introHeading: LocalizedText;
  introBody: LocalizedText;
  highlights: string[];
  benefits: {
    title: LocalizedText;
    description: LocalizedText;
  }[];
  activities: ServiceActivity[];
  schedule: ServiceScheduleItem[];
  leadInstructorId: string;
  relatedMembershipIds: string[];
}

export type InstructorSpecialtyCategory =
  | 'all'
  | 'swimming'
  | 'fitness'
  | 'wellness'
  | 'massage';

export interface Instructor {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  specialtyCategory: Exclude<InstructorSpecialtyCategory, 'all'>;
  specialties: LocalizedText[];
  experienceYears: number;
  languages: string[];
  certifications: string[];
  bio: LocalizedText;
  image?: string;
  initials: string;
  accentTone: 'navy' | 'turquoise' | 'slate';
  availability: LocalizedText;
}

export type NewsCategory = 'all' | 'updates' | 'training' | 'wellness' | 'events';

export interface NewsArticle {
  slug: string;
  category: Exclude<NewsCategory, 'all'>;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  date: string;
  readTimeMinutes: number;
  author: string;
  image?: string;
  featured?: boolean;
  paragraphs: LocalizedText[];
}

export interface FacilityItem {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  specs: LocalizedText;
  description: LocalizedText;
  image: string;
}

export type PaymentMethod = 'card' | 'digital-wallet' | 'club-desk';

export interface CheckoutFormInput {
  fullName: string;
  phone: string;
  email: string;
  startDate: string;
  paymentMethod: PaymentMethod;
  acceptedTerms: boolean;
}

export interface OrderConfirmation {
  orderNumber: string;
  membershipId: string;
  membershipName: LocalizedText;
  durationLabel: LocalizedText;
  startDate: string;
  totalGel: number;
  discountGel: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  paymentMethod: PaymentMethod;
  createdAt: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}
