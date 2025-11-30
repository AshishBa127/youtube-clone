import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import cartReducer from './cartSlice';

// Function to load the user state from localStorage
const loadUserFromStorage = () => {
  try {
    const serializedUser = localStorage.getItem('user');
    if (serializedUser === null) {
      return undefined; // No user found
    }
    const user = JSON.parse(serializedUser);
    // Return the preloaded state for the auth slice
    return { auth: { user, isAuthenticated: true } };
  } catch (e) {
    console.warn("Could not load user from storage", e);
    return undefined;
  }
};

const preloadedState = loadUserFromStorage();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
  },
  preloadedState,
});