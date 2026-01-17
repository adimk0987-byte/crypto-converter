import axios from 'axios';

// Create an axios instance with base configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token if available
api.interceptors.request.use(
  (config) => {
    // Add any authentication headers here if needed
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response || error.message);
    return Promise.reject(error);
  }
);

// Crypto conversion functions
const apiService = {
  // Get cryptocurrency price
  async getPrice(symbol) {
    try {
      const response = await api.get(`/price/${symbol}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching price:', error);
      throw error.response?.data || error.message;
    }
  },

  // Get wallet balance from backend
  async getWalletBalance(address) {
    try {
      const response = await api.get(`/balance/${address}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching wallet balance:', error);
      throw error.response?.data || error.message;
    }
  },

  // Convert cryptocurrency
  async convertCrypto(from, to, amount) {
    try {
      const response = await api.get(`/convert?from=${from}&to=${to}&amount=${amount}`);
      return response.data;
    } catch (error) {
      console.error('Error converting crypto:', error);
      throw error.response?.data || error.message;
    }
  },

  // Create payment
  async createPayment(paymentData) {
    try {
      const response = await api.post('/payment/create', paymentData);
      return response.data;
    } catch (error) {
      console.error('Error creating payment:', error);
      throw error.response?.data || error.message;
    }
  },

  // Get all prices for multiple cryptocurrencies
  async getMultiplePrices(ids) {
    try {
      const response = await api.get(`/price/multiple?ids=${ids}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching multiple prices:', error);
      throw error.response?.data || error.message;
    }
  }
};

export default apiService;