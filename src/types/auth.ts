export interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
  company?: string;
  role: 'admin' | 'manager' | 'employee';
  createdAt: string;
  lastLogin?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
  name: string;
  company: string;
}

export interface GoogleAuthResponse {
  credential: string;
  select_by: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export interface AuthContextType {
  authState: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (credentials: SignupCredentials) => Promise<void>;
  loginWithGoogle: (response: GoogleAuthResponse) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}
