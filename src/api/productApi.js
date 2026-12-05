import axiosClient from './axiosClient';

/**
 * API LAYER — productApi
 * All calls related to browsing the public catalogue.
 */
export const productApi = {
  getCatalogue: (params) => axiosClient.get('/api/products', { params }),
  getFeatured: () => axiosClient.get('/api/products/featured'),
  getBySlug: (slug) => axiosClient.get(`/api/products/${slug}`),
  getCategories: () => axiosClient.get('/api/categories'),
};

export const metalRateApi = {
  getTodayRates: () => axiosClient.get('/api/metal-rates'),
  updateRate: (metalType, payload) => axiosClient.put(`/api/admin/metal-rates/${metalType}`, payload),
};

export const contactApi = {
  submit: (payload) => axiosClient.post('/api/contact', payload),
};
