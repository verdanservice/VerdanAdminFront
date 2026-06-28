export const ENDPOINTS = {
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  CHANGE_PASSWORD: '/auth/change-password',
  REGISTER_USER: '/auth/register-user',
  
  USERS: '/users',
  USER_DETAILS: (id) => `/users/${id}`,
  USER_STATUS: (id) => `/users/${id}/status`,
  USER_RESET_PASSWORD: (id) => `/users/${id}/reset-password`,
  
  ROLES: '/roles',
  ROLE_DETAILS: (id) => `/roles/${id}`,
  ROLE_PERMISSIONS: (id) => `/roles/${id}/permissions`,
  
  CUSTOMERS: '/customers',
  CUSTOMER_DETAILS: (id) => `/customers/${id}`,
  
  WORKERS: '/workers',
  WORKER_DETAILS: (id) => `/workers/${id}`,
  
  BOOKINGS: '/bookings',
  BOOKING_DETAILS: (id) => `/bookings/${id}`,
  BOOKING_STATUS: (id) => `/bookings/${id}/status`,
  BOOKING_ASSIGN: (id) => `/bookings/${id}/assign`,
  
  PAYMENTS: '/payments',
  PAYMENTS_REFUND: (id) => `/payments/${id}/refund`,
  
  REPORTS: '/reports',
  SETTINGS: '/settings',
};

export default ENDPOINTS;
