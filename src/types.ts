export interface Specs {
  [key: string]: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  salePrice: number | null;
  badge: 'New' | 'Hot' | 'Sale' | 'Popular' | string | null;
  description: string;
  specs: Specs;
  images: string[];
  featured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  isOnSale: boolean;
  delivery: string;
}

export interface Category {
  slug: string;
  label: string;
  image: string;
}

export interface CartItem extends Product {
  qty: number;
}
