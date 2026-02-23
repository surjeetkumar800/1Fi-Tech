import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
});

// Add token to requests if available
api.interceptors.request.use((config) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
        config.headers['x-auth-token'] = token;
    }
    return config;
});

export const getProduct = async (slug: string) => {
  try {
    const { data } = await api.get(`/products/${slug}`);
    return data;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
};

export const getProducts = async () => {
    try {
        const { data } = await api.get('/products');
        return data;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

// Auth
export const register = async (userData: any) => api.post('/auth/register', userData);
export const login = async (userData: any) => api.post('/auth/login', userData);
export const loadUser = async () => api.get('/auth/user');

// Cart
export const getCart = async () => api.get('/cart');
export const addToCart = async (item: any) => api.post('/cart/add', item);
export const removeFromCart = async (itemId: string) => api.delete(`/cart/${itemId}`);

export default api;
