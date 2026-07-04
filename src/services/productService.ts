import { apiClient } from './api';
import { API_ENDPOINTS } from '@/lib/constants';

export interface ProductList {
  id: number;
  store_name: string;
  category_name: string;
  brand_name: string;
  name: string;
  slug: string;
  price: string;
  stock: number;
  views: number;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: number;
  store: number;
  store_name: string;
  category: number;
  category_name: string;
  subcategory: number | null;
  subcategory_name: string;
  brand: number | null;
  brand_name: string;
  name: string;
  slug: string;
  description: string;
  price: string;
  stock: number;
  views: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  images: ProductImage[];
  attributes: ProductAttribute[];
}

export interface ProductImage {
  id: number;
  product: number;
  image: string;
  created_at: string;
}

export interface ProductAttribute {
  id: number;
  product: number;
  name: string;
  value: string;
}

export const productService = {
  getAll: async (params?: string) => {
    const url = params ? `${API_ENDPOINTS.PRODUCTS}?${params}` : API_ENDPOINTS.PRODUCTS;
    return apiClient.get<ProductList[]>(url);
  },

  getBySlug: async (slug: string) => {
    return apiClient.get<Product>(`${API_ENDPOINTS.PRODUCTS}${slug}/`);
  },

  getByStore: async (storeSlug: string) => {
    return apiClient.get<ProductList[]>(`${API_ENDPOINTS.PRODUCTS}?store__slug=${storeSlug}`);
  },

  getImages: async (slug: string) => {
    return apiClient.get<ProductImage[]>(`${API_ENDPOINTS.PRODUCTS}${slug}/images/`);
  },
};
