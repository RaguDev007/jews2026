import axiosClient from './axiosClient';

/**
 * API LAYER — adminApi
 * Everything the Admin Panel needs: auth + product/category CRUD
 * with multipart image upload support.
 */
export const adminApi = {
  login: (payload) => axiosClient.post('/api/admin/login', payload),

  createProduct: (productDto, imageFiles) => {
    // Multipart form: one JSON part ("product") + N file parts ("images")
    const formData = new FormData();
    formData.append('product', JSON.stringify(productDto));
    (imageFiles || []).forEach((file) => formData.append('images', file));
    return axiosClient.post('/api/admin/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  updateProduct: (id, productDto) => axiosClient.put(`/api/admin/products/${id}`, productDto),
  deleteProduct: (id) => axiosClient.delete(`/api/admin/products/${id}`),
  deleteImage: (imageId) => axiosClient.delete(`/api/admin/products/images/${imageId}`),

  createCategory: (dto) => axiosClient.post('/api/admin/categories', dto),
  updateCategory: (id, dto) => axiosClient.put(`/api/admin/categories/${id}`, dto),
  deleteCategory: (id) => axiosClient.delete(`/api/admin/categories/${id}`),
};
