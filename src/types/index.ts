export interface Product {
  id: string;
  name: string;
  category: 'fruits' | 'vegetables' | 'meat';
  price: number;
  unit: string;
  image: string;
  description: string;
  inStock: boolean;
  isNew?: boolean;
  discount?: number;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  slug: 'fruits' | 'vegetables' | 'meat';
  image: string;
  productCount: number;
  description: string;
}
