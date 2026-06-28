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
  const { role, isAuthenticated } = state.auth;
  if (!isAuthenticated) return false;
  if (role === 'Super Admin') return true; // Super Admin bypasses all checks
  if (!permission) return true; // Default standard resource
  
  const activePermissions = state.roles.rolePermissions[role] || [];
  return activePermissions.includes(permission);
};

export default permissionSlice.reducer;
