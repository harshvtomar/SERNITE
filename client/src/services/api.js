const API_BASE = (import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

export function getToken(type = 'user') {
  return localStorage.getItem(type === 'admin' ? 'sernite_admin_token' : 'sernite_user_token');
}

export async function apiRequest(endpoint, options = {}) {
  const { method = 'GET', body, tokenType, isFormData = false } = options;
  const headers = {};

  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  const activeTokenType = tokenType || (endpoint.startsWith('/admin') ? 'admin' : 'user');
  const token = getToken(activeTokenType);
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const config = { method, headers };
  if (body !== undefined) {
    config.body = isFormData ? body : JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${endpoint}`, config);
  } catch (_networkErr) {
    const err = new Error('Unable to reach the server. Please check your connection or try again in a few seconds.');
    err.status = 0;
    throw err;
  }

  const data = await response.json().catch(() => ({
    success: false,
    message: 'Unable to parse server response.',
  }));

  if (response.status === 401 && !endpoint.endsWith('/login')) {
    localStorage.removeItem(activeTokenType === 'admin' ? 'sernite_admin_token' : 'sernite_user_token');
  }

  if (!response.ok) {
    const err = new Error(data.message || `Request failed with status ${response.status}`);
    err.status = response.status;
    err.errors = data.errors || [];
    throw err;
  }

  return data;
}

export const api = {
  // Health
  health: () => apiRequest('/health'),

  // User Auth
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload }),
  googleLogin: (credential) => apiRequest('/auth/google', { method: 'POST', body: { credential } }),
  getProfile: () => apiRequest('/auth/me', { tokenType: 'user' }),
  updateProfile: (payload) => apiRequest('/auth/profile', { method: 'PUT', body: payload, tokenType: 'user' }),
  getUserDashboard: () => apiRequest('/auth/dashboard', { tokenType: 'user' }),

  // Admin Auth & Overview
  adminLogin: (payload) => apiRequest('/admin/login', { method: 'POST', body: payload, tokenType: 'admin' }),
  getAdminMe: () => apiRequest('/admin/me', { tokenType: 'admin' }),
  getAdminStats: () => apiRequest('/admin/stats', { tokenType: 'admin' }),
  getAdminUsers: () => apiRequest('/admin/users', { tokenType: 'admin' }),

  // Contacts
  submitContact: (payload) => apiRequest('/contacts', { method: 'POST', body: payload, tokenType: 'user' }),
  getContacts: (params = '') => apiRequest(`/contacts${params}`, { tokenType: 'admin' }),
  updateContact: (id, payload) =>
    apiRequest(`/contacts/${id}`, { method: 'PATCH', body: payload, tokenType: 'admin' }),
  deleteContact: (id) => apiRequest(`/contacts/${id}`, { method: 'DELETE', tokenType: 'admin' }),

  // Quote Inquiries
  submitInquiry: (payload) => apiRequest('/inquiries', { method: 'POST', body: payload, tokenType: 'user' }),
  getInquiries: (params = '') => apiRequest(`/inquiries${params}`, { tokenType: 'admin' }),
  updateInquiry: (id, payload) =>
    apiRequest(`/inquiries/${id}`, { method: 'PATCH', body: payload, tokenType: 'admin' }),
  deleteInquiry: (id) => apiRequest(`/inquiries/${id}`, { method: 'DELETE', tokenType: 'admin' }),

  // Blogs
  getBlogs: (params = '') => apiRequest(`/blogs${params}`),
  getAdminBlogs: () => apiRequest('/blogs/admin/all', { tokenType: 'admin' }),
  getBlogBySlug: (slug) => apiRequest(`/blogs/${slug}`),
  createBlog: (payload) => apiRequest('/blogs', { method: 'POST', body: payload, tokenType: 'admin' }),
  updateBlog: (id, payload) => apiRequest(`/blogs/${id}`, { method: 'PUT', body: payload, tokenType: 'admin' }),
  deleteBlog: (id) => apiRequest(`/blogs/${id}`, { method: 'DELETE', tokenType: 'admin' }),

  // Projects & Case Studies
  getProjects: (params = '') => apiRequest(`/projects${params}`),
  getAdminProjects: () => apiRequest('/projects/admin/all', { tokenType: 'admin' }),
  getProjectBySlug: (slug) => apiRequest(`/projects/${slug}`),
  createProject: (payload) => apiRequest('/projects', { method: 'POST', body: payload, tokenType: 'admin' }),
  updateProject: (id, payload) => apiRequest(`/projects/${id}`, { method: 'PUT', body: payload, tokenType: 'admin' }),
  deleteProject: (id) => apiRequest(`/projects/${id}`, { method: 'DELETE', tokenType: 'admin' }),

  // Testimonials
  getTestimonials: (params = '') => apiRequest(`/testimonials${params}`),
  getAdminTestimonials: () => apiRequest('/testimonials/admin/all', { tokenType: 'admin' }),
  createTestimonial: (payload) => apiRequest('/testimonials', { method: 'POST', body: payload, tokenType: 'admin' }),
  updateTestimonial: (id, payload) =>
    apiRequest(`/testimonials/${id}`, { method: 'PUT', body: payload, tokenType: 'admin' }),
  deleteTestimonial: (id) => apiRequest(`/testimonials/${id}`, { method: 'DELETE', tokenType: 'admin' }),

  // Careers
  getJobs: (params = '') => apiRequest(`/careers${params}`),
  getAdminJobs: () => apiRequest('/careers/admin/all', { tokenType: 'admin' }),
  applyForJob: (jobId, formData) =>
    apiRequest(`/careers/${jobId}/apply`, { method: 'POST', body: formData, isFormData: true, tokenType: 'user' }),
  createJob: (payload) => apiRequest('/careers', { method: 'POST', body: payload, tokenType: 'admin' }),
  updateJob: (id, payload) => apiRequest(`/careers/${id}`, { method: 'PUT', body: payload, tokenType: 'admin' }),
  deleteJob: (id) => apiRequest(`/careers/${id}`, { method: 'DELETE', tokenType: 'admin' }),
  updateApplicationStatus: (jobId, appId, status) =>
    apiRequest(`/careers/${jobId}/applications/${appId}`, {
      method: 'PATCH',
      body: { status },
      tokenType: 'admin',
    }),
};
