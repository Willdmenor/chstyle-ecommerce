const API_BASE = '/api';

export const api = {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Erro na requisição');
    }
    return res.json();
  },

  // Auth
  login: (data) => api.request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  
  // Products
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.request(`/products?${query}`);
  },
  getProduct: (id) => api.request(`/products/${id}`),
  createProduct: (data) => {
    const formData = new FormData();
    for (let key in data) {
      formData.append(key, data[key]);
    }
    return fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      body: formData
    }).then(res => res.json());
  },
  updateProduct: (id, data) => {
    const formData = new FormData();
    for (let key in data) {
      formData.append(key, data[key]);
    }
    return fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      body: formData
    }).then(res => res.json());
  },
  deleteProduct: (id) => api.request(`/products/${id}`, { method: 'DELETE' }),

  // Orders
  createOrder: (data) => api.request('/orders', { method: 'POST', body: JSON.stringify(data) }),
  getOrders: () => api.request('/orders'),
  getOrder: (id) => api.request(`/orders/${id}`),

  // Upload
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return fetch(`${API_BASE}/upload`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      body: formData
    }).then(res => res.json());
  }
};