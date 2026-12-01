export interface ProductGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface WhiskyProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  primaryImage: string;
  primaryImageAlt: string;
  gallery: ProductGalleryImage[];
  heroImage: string;
  bottleImage: string;
  packagingImage?: string;
  alcoholPercentage?: string;
  volume?: string;
  availableSizes?: string[];
  origin?: string;
  ageStatement?: string;
  aroma: string;
  flavour: string;
  finish: string;
  tastingNotes: string[];
  ingredients?: string;
  productionProcess?: string;
  awards?: string[];
  featured: boolean;
  signature: boolean;
  displayOrder: number;
  availability: string;
  caskType?: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
}
