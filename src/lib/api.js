const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

class ApiService {
  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  getAuthToken() {
    return localStorage.getItem('token');
  }

  async request(endpoint, options = {}) {
    const token = this.getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      ...options,
      headers,
    };

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'An error occurred');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // Auth endpoints
  async register(email, password, fullName) {
    return this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password,
        full_name: fullName,
      }),
    });
  }

  async login(email, password) {
    return this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password,
      }),
    });
  }

  // Sweet endpoints
  async getSweets() {
    return this.request('/api/sweets');
  }

  async searchSweets(params) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/api/sweets/search?${queryString}`);
  }

  async getSweet(id) {
    return this.request(`/api/sweets/${id}`);
  }

  async createSweet(sweetData) {
    return this.request('/api/sweets', {
      method: 'POST',
      body: JSON.stringify(sweetData),
    });
  }

  async updateSweet(id, sweetData) {
    return this.request(`/api/sweets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(sweetData),
    });
  }

  async deleteSweet(id) {
    return this.request(`/api/sweets/${id}`, {
      method: 'DELETE',
    });
  }

  async purchaseSweet(id, quantity) {
    return this.request(`/api/sweets/${id}/purchase`, {
      method: 'POST',
      body: JSON.stringify({ quantity }),
    });
  }

  async restockSweet(id, quantity) {
    return this.request(`/api/sweets/${id}/restock`, {
      method: 'POST',
      body: JSON.stringify({ quantity }),
    });
  }
}

export const api = new ApiService();
