import api from './axios';

export const inventoryApi = {
  getItems: async (params = {}) => {
    const response = await api.get('/items/', { params });
    return response.data;
  },

  getItem: async (id) => {
    const response = await api.get(`/items/${id}/`);
    return response.data;
  },

  createItem: async (itemData) => {
    const response = await api.post('/items/', itemData);
    return response.data;
  },

  updateItem: async (id, itemData) => {
    const response = await api.patch(`/items/${id}/`, itemData);
    return response.data;
  },

  deleteItem: async (id) => {
    const response = await api.delete(`/items/${id}/`);
    return response.data;
  },

  increaseQuantity: async (id, amount = 1) => {
    const response = await api.post(`/items/${id}/increase/`, { amount });
    return response.data;
  },

  decreaseQuantity: async (id, amount = 1) => {
    const response = await api.post(`/items/${id}/decrease/`, { amount });
    return response.data;
  },

  getLowStock: async () => {
    const response = await api.get('/items/low-stock/');
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/items/stats/');
    return response.data;
  },

  getActivity: async (params = {}) => {
    const response = await api.get('/activity/', { params });
    return response.data;
  },

  seedPantry: async () => {
    const response = await api.post('/seed/');
    return response.data;
  },
};
