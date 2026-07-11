import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const roleService = {
  getRoles: async () => {
    return apiInstance.get(ENDPOINTS.ROLES);
  },
  getRoleById: async (id) => {
    return apiInstance.get(ENDPOINTS.ROLE_DETAILS(id));
  },
  createRole: async (data) => {
    const payload = {
      roleName: data.name,
      description: data.description
    };
    return apiInstance.post(ENDPOINTS.ROLES, payload);
  },
  updateRole: async (id, data) => {
    const payload = {
      roleName: data.name,
      description: data.description
    };
    return apiInstance.put(ENDPOINTS.ROLE_DETAILS(id), payload);
  },
  deleteRole: async (id) => {
    return apiInstance.delete(ENDPOINTS.ROLE_DETAILS(id));
  }
};

export default roleService;
