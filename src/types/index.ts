export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  featured?: boolean;
  priceLabel?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  slug: string;
  products: Product[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface ElectionKit {
  id: string;
  name: string;
  description: string;
  items: string[];
  image: string;
}

export interface Benefit {
  icon: string;
  title: string;
  description: string;
}
