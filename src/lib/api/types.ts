export type UserType = 'candidate' | 'recruiter';

export type CandidateType = 'school_student' | 'college_student' | 'fresher' | 'professional';

export type AuthProvider = 'email' | 'google';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  userType: UserType;
  candidateType?: CandidateType | null;
  authProvider: AuthProvider;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    accessToken: string;
    refreshToken: string;
  };
}

export interface ErrorResponse {
  success: boolean;
  error: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

export interface SignUpRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  userType: UserType;
  candidateType?: CandidateType;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface GoogleAuthRequest {
  idToken: string;
  userType: UserType;
  candidateType?: CandidateType;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface ProfileResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
  };
}
