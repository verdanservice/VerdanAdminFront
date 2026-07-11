import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userPermissions: [],
};

const permissionSlice = createSlice({
  name: 'permissions',
  initialState,
  reducers: {
    setUserPermissions: (state, action) => {
      state.userPermissions = action.payload;
    },
    clearUserPermissions: (state) => {
      state.userPermissions = [];
    }
  }
});

export const { setUserPermissions, clearUserPermissions } = permissionSlice.actions;

// Selector helper to check dynamic user access rights
export const selectHasPermission = (state, permission) => {
  const { role, isAuthenticated, user } = state.auth;
  if (!isAuthenticated) return false;
  
  // Super Admin role or Super Admin user always has full access
  if (
    role === 'Super Admin' || 
    (user && (
      (user.email || '').toLowerCase() === 'verdan@admin.com' || 
      user.name === 'Super Admin' || 
      user.role === 'Super Admin'
    ))
  ) {
    return true;
  }
  
  if (!permission) return true;
  
  const activePermissions = state.roles.rolePermissions[role] || [];
  return activePermissions.includes(permission);
};

export default permissionSlice.reducer;
