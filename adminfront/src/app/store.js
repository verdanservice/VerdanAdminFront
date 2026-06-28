import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../store/slices/authSlice';
import themeReducer from '../store/slices/themeSlice';
import sidebarReducer from '../store/slices/sidebarSlice';
import roleReducer from '../store/slices/roleSlice';
import permissionReducer from '../store/slices/permissionSlice';
import userReducer from '../store/slices/userSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    sidebar: sidebarReducer,
    roles: roleReducer,
    permissions: permissionReducer,
    users: userReducer,
  },
});

export default store;
