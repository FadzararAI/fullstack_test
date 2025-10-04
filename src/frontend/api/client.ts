import {
  RegisterRequest,
  LoginRequest,
  AuthResponse,
  Product,
  ProductCreateRequest,
  ProductUpdateRequest,
  PaginatedResponse
} from '../../shared/models';

const API_BASE = '/api';

async function fetchJSON<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers
    }
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

export const authAPI = {
  register: (data: RegisterRequest) =>
    fetchJSON<AuthResponse>(`${API_BASE}/auth/register`, {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  login: (data: LoginRequest) =>
    fetchJSON<AuthResponse>(`${API_BASE}/auth/login`, {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  logout: () =>
    fetchJSON(`${API_BASE}/auth/logout`, {
      method: 'POST'
    })
};

export const productAPI = {
  getAll: (page: number = 1, limit: number = 10) =>
    fetchJSON<PaginatedResponse<Product>>(`${API_BASE}/products?page=${page}&limit=${limit}`),

  getById: (id: number) =>
    fetchJSON<Product>(`${API_BASE}/products/${id}`),

  create: (data: ProductCreateRequest) =>
    fetchJSON<Product>(`${API_BASE}/products`, {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  update: (id: number, data: ProductUpdateRequest) =>
    fetchJSON<Product>(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),

  delete: (id: number) =>
    fetchJSON(`${API_BASE}/products/${id}`, {
      method: 'DELETE'
    })
};
