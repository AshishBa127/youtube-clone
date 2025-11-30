import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getCartByUserId, addToCart, updateCartItemQuantity, removeCartItem } from '../services/api';
import { setLogout } from './authSlice';

// --- Fully implemented Async Thunks ---

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (userId, { rejectWithValue }) => {
    try {
      const cartData = await getCartByUserId(userId);
      return cartData;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const addItemToCart = createAsyncThunk(
  'cart/addItemToCart',
  async ({ userId, cartItem }, { rejectWithValue }) => {
    try {
      const updatedCart = await addToCart(userId, cartItem);
      return updatedCart;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateItemQuantity = createAsyncThunk(
  'cart/updateItemQuantity',
  async ({ userId, productId, newQuantity }, { rejectWithValue }) => {
    try {
      const updatedCart = await updateCartItemQuantity(userId, productId, { newQuantity });
      return updatedCart;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const removeItem = createAsyncThunk(
  'cart/removeItem',
  async ({ userId, productId }, { rejectWithValue }) => {
    try {
      const updatedCart = await removeCartItem(userId, productId);
      return updatedCart;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// --- The Slice Definition ---

const initialState = {
  items: [],
  totalPrice: 0,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.cartItems;
        state.totalPrice = action.payload.totalCartPrice;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
        state.items = [];
        state.totalPrice = 0;
      })
      .addCase(addItemToCart.fulfilled, (state, action) => {
        state.items = action.payload.cartItems;
        state.totalPrice = action.payload.totalCartPrice;
      })
      .addCase(updateItemQuantity.fulfilled, (state, action) => {
        state.items = action.payload.cartItems;
        state.totalPrice = action.payload.totalCartPrice;
      })
      .addCase(removeItem.fulfilled, (state, action) => {
        state.items = action.payload.cartItems;
        state.totalPrice = action.payload.totalCartPrice;
      })
      .addCase(setLogout, (state) => {
        state.items = initialState.items;
        state.totalPrice = initialState.totalPrice;
        state.status = initialState.status;
        state.error = initialState.error;
      });
  },
});

export default cartSlice.reducer;