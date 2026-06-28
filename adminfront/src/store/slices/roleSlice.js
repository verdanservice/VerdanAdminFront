import { createSlice } from '@reduxjs/toolkit';
import { ROLES, DEFAULT_ROLE_PERMISSIONS } from '../../constants/roles';

const initialState = {
  rolesList: [
    { name: ROLES.SUPER_ADMIN, description: 'Has complete access to all system actions and settings.', status: 'Active' },
    { name: ROLES.ADMIN, description: 'Manages employees, customers, bookings, and financial logs.', status: 'Active' },
    { name: ROLES.MANAGER, description: 'Oversees bookings operations, worker partner updates, and client reviews.', status: 'Active' },
    { name: ROLES.FINANCE, description: 'Handles payments ledger, worker settlements, and refunds.', status: 'Active' },
    { name: ROLES.SUPPORT, description: 'Addresses customer complaints, manages workers status, and reads bookings.', status: 'Active' },
    { name: ROLES.OPERATIONS, description: 'Directs booking allocations, worker onboarding, and cancels assignments.', status: 'Active' },
  ],
  rolePermissions: DEFAULT_ROLE_PERMISSIONS, // mapping: roleName -> array of permission strings
};

const roleSlice = createSlice({
  name: 'roles',
  initialState,
  reducers: {
    addRole: (state, action) => {
      const { name, description } = action.payload;
      state.rolesList.push({ name, description, status: 'Active' });
      state.rolePermissions[name] = []; // starts with empty rights
    },
    updateRole: (state, action) => {
      const { originalName, name, description } = action.payload;
      state.rolesList = state.rolesList.map(r => r.name === originalName ? { name, description, status: r.status } : r);
      if (originalName !== name) {
        state.rolePermissions[name] = state.rolePermissions[originalName];
        delete state.rolePermissions[originalName];
      }
    },
    deleteRole: (state, action) => {
      const name = action.payload;
      state.rolesList = state.rolesList.filter(r => r.name !== name);
      delete state.rolePermissions[name];
    },
    updateRolePermissions: (state, action) => {
      const { role, permissions } = action.payload;
      state.rolePermissions[role] = permissions;
    }
  }
});

export const { addRole, updateRole, deleteRole, updateRolePermissions } = roleSlice.actions;
export default roleSlice.reducer;
