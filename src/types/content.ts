/**
 * TypeScript Interfaces for LAW TO TAX ASSOCIATES Content
 */

export interface ContactInfo {
  phone: string;
  whatsapp?: string;
  email: string;
  address: string;
  location: string;
  mapsUrl?: string;
}

export interface BusinessDetails {
  name: string;
  founder: string;
  designation: string;
  tagline: string;
  contact: ContactInfo;
  bio: string[];
  credentials: string[];
  memberships: string[];
  statistics: {
    label: string;
    value: string;
  }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon?: string;
  category: "Legal" | "Tax" | "Consultancy";
  features?: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
  date?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  videoUrl: string;
  thumbnailUrl?: string;
  description?: string;
}
