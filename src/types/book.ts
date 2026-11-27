export type BookCategory =
  | 'Fiction'
  | 'Non-Fiction'
  | 'Business & Management'
  | 'History'
  | 'Politics'
  | 'Self-Help'
  | "Children's Books"
  | 'Biography & Memoir'
  | 'Literature'
  | 'Education';

export type BookFormat = 'Hardcover' | 'Paperback' | 'Collector Edition';

export type SortOption =
  | 'newest'
  | 'oldest'
  | 'title-asc'
  | 'title-desc'
  | 'author-asc';

export interface CoverStyle {
  background: string;
  bandColor: string;
  textColor: string;
  accentColor: string;
  pattern: 'triband' | 'arch' | 'grid' | 'monolith' | 'botanical';
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  author: string;
  authorSlug: string;
  authorImage?: string;
  authorBiography: string;
  category: BookCategory;
  description: string;
  excerpt?: string;
  praiseQuote?: {
    quote: string;
    source: string;
  };
  coverImage?: string;
  coverStyle: CoverStyle;
  publisher: string;
  imprint: string;
  publicationDate: string; // YYYY-MM-DD
  isbn?: string;
  language: string;
  format: BookFormat;
  edition?: string;
  pages?: number;
  featured: boolean;
  bestseller: boolean;
  newRelease: boolean;
  collectorSeries?: boolean;
  tags: string[];
  verifiedLinks?: {
    label: string;
    url: string;
  }[];
}

export interface Author {
  slug: string;
  name: string;
  city: string;
  portrait?: string;
  shortBio: string;
  fullBiography: string;
  awards: string[];
  primaryGenres: BookCategory[];
  featured: boolean;
}

export interface CategoryInfo {
  name: BookCategory;
  slug: string;
  tagline: string;
  accentHex: string;
}
