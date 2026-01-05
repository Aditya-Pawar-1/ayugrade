import { axiosInstance, apiClient } from './client';
import type {
  SignUpRequest,
  SignInRequest,
  GoogleAuthRequest,
  RefreshTokenRequest,
  AuthResponse,
  ProfileResponse,
} from './types';

export class AuthService {
  /**
   * Register a new user (candidate or recruiter)
   */
  async signUp(data: SignUpRequest): Promise<AuthResponse> {
    const response = await axiosInstance.post<AuthResponse>('/api/auth/signup', data);

    // Store tokens after successful signup
    if (response.data.success) {
      apiClient.setAccessToken(response.data.data.accessToken);
      apiClient.setRefreshToken(response.data.data.refreshToken);
    }

    return response.data;
  }

  /**
   * Sign in an existing user
   */
  async signIn(data: SignInRequest): Promise<AuthResponse> {
    const response = await axiosInstance.post<AuthResponse>('/api/auth/signin', data);

    // Store tokens after successful signin
    if (response.data.success) {
      apiClient.setAccessToken(response.data.data.accessToken);
      apiClient.setRefreshToken(response.data.data.refreshToken);
    }

    return response.data;
  }

  /**
   * Authenticate with Google OAuth
   */
  async googleAuth(data: GoogleAuthRequest): Promise<AuthResponse> {
    const response = await axiosInstance.post<AuthResponse>('/api/auth/google', data);

    // Store tokens after successful Google auth
    if (response.data.success) {
      apiClient.setAccessToken(response.data.data.accessToken);
      apiClient.setRefreshToken(response.data.data.refreshToken);
    }

    return response.data;
  }

  /**
   * Sign out the current user
   */
  async signOut(): Promise<void> {
    try {
      await axiosInstance.post('/api/auth/signout');
    } catch (error) {
      // Ignore errors during sign out, we'll clear tokens anyway
      console.log('Sign out API call failed, clearing tokens locally');
    } finally {
      // Clear tokens regardless of API response
      apiClient.clearTokens();
    }
  }

  /**
   * Refresh access token
   */
  async refreshToken(data: RefreshTokenRequest): Promise<AuthResponse> {
    const response = await axiosInstance.post<AuthResponse>('/api/auth/refresh', data);

    // Update tokens after successful refresh
    if (response.data.success) {
      apiClient.setAccessToken(response.data.data.accessToken);
      apiClient.setRefreshToken(response.data.data.refreshToken);
    }

    return response.data;
  }

  /**
   * Get current user profile
   */
  async getProfile(): Promise<ProfileResponse> {
    const response = await axiosInstance.get<ProfileResponse>('/api/auth/profile');
    return response.data;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    if (typeof window !== 'undefined') {
      return !!localStorage.getItem('accessToken');
    }
    return false;
  }
}

// Export singleton instance
export const authService = new AuthService();
