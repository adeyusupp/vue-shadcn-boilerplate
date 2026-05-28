export type UserRole = 'admin' | 'manager' | 'staff';

export type CollectibilityStatus = 'lancar' | 'kurang-lancar' | 'macet';

export interface User {
  id: string;
  creditNumber: string;
  partnerName: string;
  guarantorName: string;
  businessName: string;
  loanDate: string;
  tenor: number;
  status: CollectibilityStatus;
  unit: string;
  role?: UserRole;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
}

export interface SignInPayload {
  email: string;
  password: string;
}

export interface SignUpPayload extends SignInPayload {
  name: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}
