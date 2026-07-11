import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const authService = {
  login: async (credentials) => {
    try {
      const response = await apiInstance.post(ENDPOINTS.LOGIN, {
        usernameOrEmail: credentials.email,
        password: credentials.password
      });
      if (response.data && response.data.success) {
        const apiData = response.data.data;
        return {
          data: {
            token: apiData.token,
            refreshToken: 'refresh_token_placeholder',
            user: {
              name: apiData.fullName || 'Admin User',
              email: credentials.email,
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'
            }
          }
        };
      }
    } catch (err) {
      console.warn("Real login API failed, falling back to mock login flow.", err);
      if (credentials.email === 'verdan@admin.com' && credentials.password === '88494@vERDAN') {
        return {
          data: {
            token: 'mock_jwt_token_alex',
            refreshToken: 'mock_refresh_token_alex',
            user: {
              name: 'Super Admin',
              email: credentials.email,
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
            }
          }
        };
      }
      throw err;
    }
  },
  forgotPassword: async (email) => {
    // return apiInstance.post(ENDPOINTS.FORGOT_PASSWORD, { email });
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },
  resetPassword: async (data) => {
    // return apiInstance.post(ENDPOINTS.RESET_PASSWORD, data);
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },
  changePassword: async (data) => {
    // return apiInstance.post(ENDPOINTS.CHANGE_PASSWORD, data);
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },
  registerUser: async (data) => {
    // return apiInstance.post(ENDPOINTS.REGISTER_USER, data);
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true, data };
  }
};

export default authService;
