import { createSlice } from '@reduxjs/toolkit';
import { ROLES, DEFAULT_ROLE_PERMISSIONS } from '../../constants/roles';

let savedRoles = typeof window !== 'undefined' ? localStorage.getItem('verdan_roles') : null;
let savedPermissions = typeof window !== 'undefined' ? localStorage.getItem('verdan_role_permissions') : null;

// Reset cached permissions if they do not contain the new granular keys (e.g. customer.bookings)
if (savedPermissions && !savedPermissions.includes('customer.bookings')) {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('verdan_role_permissions');
    localStorage.removeItem('verdan_roles');
    savedRoles = null;
    savedPermissions = null;
  }
}

const defaultRoles = [
  { name: ROLES.SUPER_ADMIN, description: 'Has complete access to all system actions and settings.', status: 'Active' },
  { name: ROLES.ADMIN, description: 'Manages employees, customers, bookings, and financial logs.', status: 'Active' },
  { name: ROLES.MANAGER, description: 'Oversees bookings operations, worker partner updates, and client reviews.', status: 'Active' },
  { name: ROLES.FINANCE, description: 'Handles payments ledger, worker settlements, and refunds.', status: 'Active' },
  { name: ROLES.SUPPORT, description: 'Addresses customer complaints, manages workers status, and reads bookings.', status: 'Active' },
  { name: ROLES.OPERATIONS, description: 'Directs booking allocations, worker onboarding, and cancels assignments.', status: 'Active' },
];

if (typeof window !== 'undefined' && !savedRoles) {
  localStorage.setItem('verdan_roles', JSON.stringify(defaultRoles));
}
if (typeof window !== 'undefined' && !savedPermissions) {
  localStorage.setItem('verdan_role_permissions', JSON.stringify(DEFAULT_ROLE_PERMISSIONS));
}

const initialState = {
  rolesList: savedRoles ? JSON.parse(savedRoles) : defaultRoles,
  rolePermissions: savedPermissions ? JSON.parse(savedPermissions) : DEFAULT_ROLE_PERMISSIONS,
};

const roleSlice = createSlice({
  name: 'roles',
  initialState,
  reducers: {
    setRoles: (state, action) => {
      state.rolesList = action.payload;
      localStorage.setItem('verdan_roles', JSON.stringify(state.rolesList));
    },
    addRole: (state, action) => {
      const { id, name, description } = action.payload;
      state.rolesList.push({ id, name, description, status: 'Active' });
      state.rolePermissions[name] = []; // starts with empty rights
      localStorage.setItem('verdan_roles', JSON.stringify(state.rolesList));
      localStorage.setItem('verdan_role_permissions', JSON.stringify(state.rolePermissions));
    },
    updateRole: (state, action) => {
      const { originalName, name, description } = action.payload;
      state.rolesList = state.rolesList.map(r => r.name === originalName ? { name, description, status: r.status } : r);
      if (originalName !== name) {
        state.rolePermissions[name] = state.rolePermissions[originalName] || [];
        delete state.rolePermissions[originalName];
      }
      localStorage.setItem('verdan_roles', JSON.stringify(state.rolesList));
      localStorage.setItem('verdan_role_permissions', JSON.stringify(state.rolePermissions));
    },
    deleteRole: (state, action) => {
      const name = action.payload;
      state.rolesList = state.rolesList.filter(r => r.name !== name);
      delete state.rolePermissions[name];
      localStorage.setItem('verdan_roles', JSON.stringify(state.rolesList));
      localStorage.setItem('verdan_role_permissions', JSON.stringify(state.rolePermissions));
    },
    updateRolePermissions: (state, action) => {
      const { role, permissions } = action.payload;
      state.rolePermissions[role] = permissions;
      localStorage.setItem('verdan_role_permissions', JSON.stringify(state.rolePermissions));
    }
  }
});

export const { setRoles, addRole, updateRole, deleteRole, updateRolePermissions } = roleSlice.actions;
export default roleSlice.reducer;
