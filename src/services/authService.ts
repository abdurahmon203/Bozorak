import { apiClient } from './api';
import { API_ENDPOINTS } from '@/lib/constants';

export interface RegisterOtpData {
  first_name: string;
  last_name: string;
  email: string;
  role: 'BUYER' | 'SELLER';
  age: number;
  password: string;
  confirm_password: string;
}

export interface RegisterVerifyData {
  email: string;
  otp_code: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ForgotPasswordRequestOtpData {
  email: string;
}

export interface ForgotPasswordVerifyData {
  email: string;
  otp_code: string;
  new_password: string;
}

export interface ChangePasswordData {
  current_password: string;
  new_password: string;
}

export interface LoginResponse {
  tokens: {
    access: string;
    refresh: string;
  };
}

export interface UserProfile {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  age: number | null;
  role: 'BUYER' | 'SELLER' | 'ADMIN';
  is_email_verified: boolean;
  created_at: string;
  updated_at: string;
  profile: Record<string, string | null> | null;
}

export const authService = {
  requestRegisterOtp: async (data: RegisterOtpData) => {
    return apiClient.post<{ message: string }>(
      API_ENDPOINTS.REGISTER_REQUEST_OTP,
      data
    );
  },

  verifyRegisterOtp: async (data: RegisterVerifyData) => {
    return apiClient.post<{ message: string }>(
      API_ENDPOINTS.REGISTER_VERIFY,
      data
    );
  },

  login: async (data: LoginData) => {
    return apiClient.post<LoginResponse>(API_ENDPOINTS.LOGIN, data);
  },

  logout: async (refreshToken: string) => {
    return apiClient.post(API_ENDPOINTS.LOGOUT, { refresh: refreshToken });
  },

  forgotPasswordRequestOtp: async (data: ForgotPasswordRequestOtpData) => {
    return apiClient.post<{ message: string }>(
      API_ENDPOINTS.FORGOT_PASSWORD_REQUEST_OTP,
      data
    );
  },

  forgotPasswordVerify: async (data: ForgotPasswordVerifyData) => {
    return apiClient.post<{ message: string }>(
      API_ENDPOINTS.FORGOT_PASSWORD_VERIFY,
      data
    );
  },

  changePassword: async (data: ChangePasswordData) => {
    return apiClient.post<{ message: string }>(
      API_ENDPOINTS.CHANGE_PASSWORD,
      data
    );
  },

  deleteAccount: async (password: string) => {
    return apiClient.post<{ message: string }>(
      API_ENDPOINTS.DELETE_ACCOUNT,
      { password }
    );
  },

  getProfile: async () => {
    return apiClient.get<UserProfile>(API_ENDPOINTS.PROFILE);
  },

  partialUpdateProfile: async (data: { profile?: { address?: string; bio?: string } }) => {
    return apiClient.patch<UserProfile>(API_ENDPOINTS.PROFILE, data);
  },
};
