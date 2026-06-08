export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  min_quantity: number;
  created_at?: string;
}

export type ProductInput = Omit<Product, 'id' | 'created_at'>;
