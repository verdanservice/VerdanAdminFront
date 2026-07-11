import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: localStorage.getItem('admin_auth') === 'true' ? (JSON.parse(localStorage.getItem('admin_user')) || {
    name: 'Super Admin',
    email: 'verdan@admin.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
  }) : null,
  role: localStorage.getItem('admin_auth') === 'true' ? (localStorage.getItem('admin_role') || 'Super Admin') : null,
  isAuthenticated: localStorage.getItem('admin_auth') === 'true',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload.user;
      state.role = action.payload.role;
      state.isAuthenticated = true;
      localStorage.setItem('admin_user', JSON.stringify(action.payload.user));
      localStorage.setItem('admin_role', action.payload.role);
      localStorage.setItem('admin_auth', 'true');
    },
    logout: (state) => {
      state.user = null;
      state.role = null;
      state.isAuthenticated = false;
      localStorage.setItem('admin_auth', 'false');
      localStorage.removeItem('admin_user');
      localStorage.removeItem('admin_role');
    },
    setRole: (state, action) => {
      state.role = action.payload;
      localStorage.setItem('admin_role', action.payload);
    }
  }
});

export const { login, logout, setRole } = authSlice.actions;
export default authSlice.reducer;
