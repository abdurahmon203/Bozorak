import { apiClient } from './api';
import { API_ENDPOINTS } from '@/lib/constants';

export interface SubCategory {
  id: number;
  category: number;
  category_name: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  created_at: string;
}

export const categoryService = {
  getAll: async () => {
    return apiClient.get<Category[]>(API_ENDPOINTS.CATEGORIES);
  },

  getById: async (id: number) => {
    return apiClient.get<Category>(`${API_ENDPOINTS.CATEGORIES}${id}/`);
  },

  getSubcategories: async () => {
    return apiClient.get<SubCategory[]>(API_ENDPOINTS.SUBCATEGORIES);
  },

  getSubcategoriesByCategory: async (categoryId: number) => {
    return apiClient.get<SubCategory[]>(`${API_ENDPOINTS.SUBCATEGORIES}?category=${categoryId}`);
  },
};
