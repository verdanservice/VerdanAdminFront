import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const userService = {
  getAllUsers: async () => {
    // return apiInstance.get(ENDPOINTS.USERS);
    await new Promise((resolve) => setTimeout(resolve, 400));
    return []; // Handled dynamically in Redux userSlice or fallback data
  },
  getUserById: async (id) => {
    // return apiInstance.get(ENDPOINTS.USER_DETAILS(id));
    await new Promise((resolve) => setTimeout(resolve, 300));
    return null;
  },
  createUser: async (data) => {
    // return apiInstance.post(ENDPOINTS.USERS, data);
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { success: true, data };
  },
  updateUser: async (id, data) => {
    // return apiInstance.put(ENDPOINTS.USER_DETAILS(id), data);
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { success: true, data };
  },
  deleteUser: async (id) => {
    // return apiInstance.delete(ENDPOINTS.USER_DETAILS(id));
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },
  updateStatus: async (id, status) => {
    // return apiInstance.patch(ENDPOINTS.USER_STATUS(id), { status });
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },
  resetPassword: async (id, newPassword) => {
    // return apiInstance.patch(ENDPOINTS.USER_RESET_PASSWORD(id), { password: newPassword });
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  }
};

export default userService;
