export interface User {
  id: number;
  email: string;
  password?: string;
  created_at: Date;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  created_at: Date;
  updated_at: Date;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: Omit<User, 'password'>;
}

export interface ProductCreateRequest {
  name: string;
  description: string;
}

export interface ProductUpdateRequest {
  name: string;
  description: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
