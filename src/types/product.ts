export type ProductCategory = 'Board Game' | 'Accessory' | 'Dice' | 'Card Sleeves' | 'Other';

export interface Product {
  id: string;
  name: string;
  imageUrl?: string;
  price: number;
  category: ProductCategory;
  description?: string;
  isInStock: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductFormData {
  name: string;
  imageUrl?: string;
  price: number;
  category: ProductCategory;
  description?: string;
  isInStock: boolean;
  featured: boolean;
}
