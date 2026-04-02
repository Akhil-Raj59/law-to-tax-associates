// Global Types for LAW TO TAX ASSOCIATES

export interface Professional {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  bio: string;
  imageUrl: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export * from "./content";
