const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

class ApiService {
  constructor() {
    this.baseUrl = API_URL;
  }

  async request(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, config);
      
      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/';
        }
        const error = await response.json();
        throw new Error(error.detail || 'Error en la solicitud');
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth
  async login(email, password) {
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);

    return this.request('/api/auth/login', {
      method: 'POST',
      headers: {},
      body: formData,
    });
  }

  // Hospitales
  async getHospitales() {
    return this.request('/api/hospitales');
  }

  async createHospital(data) {
    return this.request('/api/hospitales', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateHospital(id, data) {
    return this.request(`/api/hospitales/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteHospital(id) {
    return this.request(`/api/hospitales/${id}`, {
      method: 'DELETE',
    });
  }

  // Gases
  async getGases() {
    return this.request('/api/gases');
  }

  // Consumos
  async getConsumos(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/api/consumos?${params}`);
  }

  async createConsumo(data) {
    return this.request('/api/consumos', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Usuarios
  async getUsuarios() {
    return this.request('/api/usuarios');
  }

  async createUsuario(data) {
    return this.request('/api/usuarios', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateUsuario(id, data) {
    return this.request(`/api/usuarios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteUsuario(id) {
    return this.request(`/api/usuarios/${id}`, {
      method: 'DELETE',
    });
  }

  // Reportes
  async getReporte(tipo, filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/api/reportes/${tipo}?${params}`);
  }

  // Auditoría
  async getAuditoria(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/api/auditoria?${params}`);
  }
}

export default new ApiService();
