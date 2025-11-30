import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLogin: (state, action) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      // Save user data to localStorage
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },
    setLogout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      // Remove user data from localStorage
      localStorage.removeItem('user');
    },
  },
});

export const { setLogin, setLogout } = authSlice.actions;
export default authSlice.reducer;