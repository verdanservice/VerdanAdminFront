import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const authService = {
  login: async (credentials) => {
    // Prepared API call for ASP.NET:
    // return apiInstance.post(ENDPOINTS.LOGIN, credentials);
    
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      data: {
        token: 'mock_jwt_token_alex',
        refreshToken: 'mock_refresh_token_alex',
        user: {
          name: 'Alex Mercer',
          email: credentials.email,
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
        }
      }
    };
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
