import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api',
});

export const fetchProducts = async () => {
  try {
    const response = await apiClient.get('/products');
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product with id ${id}:`, error);
    return null;
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await apiClient.post('/users/register', userData);
    return response.data;
  } catch (error) {
    console.error("Error during registration:", error.response.data);
    throw error;
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await apiClient.post('/users/login', credentials);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error.response.data);
    throw error;
  }
};

export const addToCart = async (userId, cartItem) => {
  try {
    const response = await apiClient.post(`/cart/${userId}/items`, cartItem);
    return response.data;
  } catch (error) {
    console.error("Error adding to cart:", error.response.data);
    throw error;
  }
};

export const getCartByUserId = async (userId) => {
  try {
    const response = await apiClient.get(`/cart/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching cart:", error.response.data);
    throw error;
  }
};

export const placeOrder = async (orderData) => {
  try {
    const response = await apiClient.post('/orders', orderData);
    return response.data;
  } catch (error) {
    console.error("Error placing order:", error.response.data);
    throw error;
  }
};

export const createRazorpayOrder = async (paymentData) => {
  try {
    const response = await apiClient.post('/payment/create-order', paymentData);
    return response.data;
  } catch (error) {
    console.error("Error creating razorpay order:", error.response.data);
    throw error;
  }
};

export const updateCartItemQuantity = async (userId, productId, quantityUpdate) => {
  try {
    const response = await apiClient.put(`/cart/${userId}/items/${productId}`, null, { params: quantityUpdate });
    return response.data;
  } catch (error) {
    console.error("Error updating cart item quantity:", error.response.data);
    throw error;
  }
};

export const removeCartItem = async (userId, productId) => {
  try {
    const response = await apiClient.delete(`/cart/${userId}/items/${productId}`);
    return response.data;
  } catch (error)
  {
    console.error("Error removing cart item:", error.response.data);
    throw error;
  }
};