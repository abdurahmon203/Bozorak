import { apiClient } from './api';
import { API_ENDPOINTS } from '@/lib/constants';

export interface Store {
  id: number;
  owner: string;
  owner_email: string;
  plan_name: string;
  name: string;
  slug: string;
  description: string;
  logo: string | null;
  banner: string | null;
  followers_count: number;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  is_following: boolean;
}

export interface StoreList {
  id: number;
  owner_email: string;
  plan_name: string;
  name: string;
  slug: string;
  logo: string | null;
  followers_count: number;
  is_featured: boolean;
  is_active: boolean;
  is_following: boolean;
}

export interface StoreReview {
  id: number;
  store: number;
  store_name: string;
  user: string;
  user_email: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface CreateStoreData {
  name: string;
  description?: string;
  logo?: string | null;
  banner?: string | null;
}

export interface UpdateStoreData {
  name?: string;
  description?: string;
  logo?: string | null;
  banner?: string | null;
  is_active?: boolean;
}

export interface CreateReviewData {
  store: number;
  rating: number;
  comment: string;
}

export interface StoreFollower {
  id: number;
  store: number;
  store_name: string;
  user: string;
  user_email: string;
  created_at: string;
}

export const storeService = {
  getAll: async (params?: string) => {
    const url = params ? `${API_ENDPOINTS.STORES}?${params}` : API_ENDPOINTS.STORES;
    return apiClient.get<StoreList[]>(url);
  },

  getBySlug: async (slug: string) => {
    return apiClient.get<Store>(`${API_ENDPOINTS.STORES}${slug}/`);
  },

  getFeatured: async () => {
    return apiClient.get<StoreList[]>(`${API_ENDPOINTS.STORES}?is_featured=true`);
  },

  getPopular: async () => {
    return apiClient.get<StoreList[]>(`${API_ENDPOINTS.STORES}?ordering=-followers_count`);
  },

  getMyStores: async () => {
    return apiClient.get<Store[]>(API_ENDPOINTS.MY_STORES);
  },

  create: async (data: CreateStoreData) => {
    const logoFile = data.logo as unknown;
    const bannerFile = data.banner as unknown;
    const hasFiles = logoFile instanceof File || bannerFile instanceof File;
    if (hasFiles) {
      const formData = new FormData();
      formData.append('name', data.name);
      if (data.description) formData.append('description', data.description);
      if (logoFile instanceof File) formData.append('logo', logoFile);
      if (bannerFile instanceof File) formData.append('banner', bannerFile);
      return apiClient.request<Store>(`${API_ENDPOINTS.MY_STORES}create/`, {
        method: 'POST',
        body: formData,
      });
    }
    return apiClient.post<Store>(`${API_ENDPOINTS.MY_STORES}create/`, data);
  },

  update: async (slug: string, data: UpdateStoreData) => {
    const logoFile = data.logo as unknown;
    const bannerFile = data.banner as unknown;
    const hasFiles = logoFile instanceof File || bannerFile instanceof File;
    if (hasFiles) {
      const formData = new FormData();
      if (data.name !== undefined) formData.append('name', data.name);
      if (data.description !== undefined) formData.append('description', data.description || '');
      if (data.is_active !== undefined) formData.append('is_active', String(data.is_active));
      if (logoFile instanceof File) formData.append('logo', logoFile);
      if (bannerFile instanceof File) formData.append('banner', bannerFile);
      return apiClient.request<Store>(`${API_ENDPOINTS.MY_STORES}${slug}/update/`, {
        method: 'PATCH',
        body: formData,
      });
    }
    return apiClient.patch<Store>(`${API_ENDPOINTS.MY_STORES}${slug}/update/`, data);
  },

  delete: async (slug: string) => {
    return apiClient.delete<void>(`${API_ENDPOINTS.MY_STORES}${slug}/delete/`);
  },

  getFollowers: async (slug: string) => {
    return apiClient.get<StoreFollower[]>(`${API_ENDPOINTS.STORES}${slug}/followers/`);
  },

  follow: async (slug: string) => {
    return apiClient.post<StoreFollower>(`${API_ENDPOINTS.STORES}${slug}/follow/`);
  },

  unfollow: async (slug: string) => {
    return apiClient.delete<void>(`${API_ENDPOINTS.STORES}${slug}/unfollow/`);
  },

  getReviews: async (slug: string) => {
    return apiClient.get<StoreReview[]>(`${API_ENDPOINTS.STORES}${slug}/reviews/`);
  },

  createReview: async (data: CreateReviewData) => {
    return apiClient.post<StoreReview>(`${API_ENDPOINTS.STORE_REVIEWS}create/`, data);
  },

  deleteReview: async (reviewId: number) => {
    return apiClient.delete<void>(`${API_ENDPOINTS.STORE_REVIEWS}${reviewId}/delete/`);
  },

  likeReview: async (reviewId: number) => {
    return apiClient.post<{ id: number }>(`${API_ENDPOINTS.STORE_REVIEWS}${reviewId}/like/`);
  },

  unlikeReview: async (reviewId: number) => {
    return apiClient.delete<void>(`${API_ENDPOINTS.STORE_REVIEWS}${reviewId}/unlike/`);
  },
};
