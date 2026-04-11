import { create } from 'zustand'
import API from '../api/axios'

const useProductStore = create((set) => ({
  products: [],
  product: null,
  isLoading: false,
  error: null,

  fetchProducts: async () => {
    const response = await API.get('/products');
    set({ products: response.data.product, isLoading: false });
  },

  fetchProductById: async (id) => {
    set({ isLoading: true, error: null });
  try {
    const response = await API.get(`/products/${id}`);
    set({ product: response.data, isLoading: false });
  } catch (err) {
    set({ error: err.message, isLoading: false });
  }
  }
}));

export default useProductStore;
