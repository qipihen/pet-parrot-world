
export type BirdSize = 'Large' | 'Medium' | 'Small';

export interface BirdSpecies {
  id: string;
  name: string;
  size: BirdSize;
  image: string;
  scientificName?: string;
  lifespan?: string;
  personality?: string;
  habits?: string;
  dietInfo?: string;
  noiseLevel?: 'Low' | 'Medium' | 'High' | 'Very High';
  trainability?: 'Easy' | 'Moderate' | 'Difficult' | 'Expert';
  gallery?: string[];
}

export interface CategoryL3 {
  id: string;
  name: string;
  slug: string;
}

export interface CategoryL2 {
  id: string;
  name: string;
  slug: string;
  seoTag?: string;
  subcategories: CategoryL3[];
}

export interface CategoryL1 {
  id: string;
  name: string;
  slug: string;
  image: string;
  subcategories: CategoryL2[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  categoryL1Id: string;
  categoryL2Id: string;
  categoryL3Id?: string;
  recommendedFor: string[]; // species IDs
  tags: string[];
  description?: string; // Short description
  details?: string; // Long HTML/Markdown content
  ingredients?: string;
  stock?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // HTML or Markdown
  image: string;
  date: string;
  author: string;
  category: string;
}
