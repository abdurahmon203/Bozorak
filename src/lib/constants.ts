export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export const API_ENDPOINTS = {
  REGISTER_REQUEST_OTP: '/api/auth/register/request-otp/',
  REGISTER_VERIFY: '/api/auth/register/verify/',
  LOGIN: '/api/auth/login/',
  LOGOUT: '/api/auth/logout/',
  FORGOT_PASSWORD_REQUEST_OTP: '/api/auth/forgot-password/request-otp/',
  FORGOT_PASSWORD_VERIFY: '/api/auth/forgot-password/verify/',
  CHANGE_PASSWORD: '/api/auth/change-password/',
  DELETE_ACCOUNT: '/api/auth/delete-account/',
  PROFILE: '/api/profile/',
  CATEGORIES: '/api/categories/',
  SUBCATEGORIES: '/api/subcategories/',
  BRANDS: '/api/brands/',
  STORES: '/api/stores/',
  MY_STORES: '/api/my-stores/',
  MY_FOLLOWED_STORES: '/api/my-followed-stores/',
  MY_PLAN: '/api/my-plan/',
  MY_STORE_REVIEWS: '/api/my-store-reviews/',
  PRODUCTS: '/api/products/',
  CART: '/api/cart/',
  WISHLIST: '/api/wishlist/',
  PLANS: '/api/plans/',
  STORE_REVIEWS: '/api/store-reviews/',
  PRODUCT_REVIEWS: '/api/product-reviews/',
  PRODUCT_ATTRIBUTES: '/api/product-attributes/',
  PRODUCT_IMAGES: '/api/product-images/',
} as const;

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  THEME: 'theme',
  LANGUAGE: 'language',
} as const;

export const LANGUAGES = {
  en: 'English',
  ru: 'Русский',
  tj: 'Тоҷикӣ',
} as const;

export const ROLES = {
  BUYER: 'BUYER',
  SELLER: 'SELLER',
} as const;

export type Language = keyof typeof LANGUAGES;
export type Role = keyof typeof ROLES;
