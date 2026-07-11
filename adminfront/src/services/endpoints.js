export const ENDPOINTS = {
  LOGIN: '/Account/login',
  LOGOUT: '/Account/logout',
  FORGOT_PASSWORD: '/Account/forgot-password',
  RESET_PASSWORD: '/Account/reset-password',
  CHANGE_PASSWORD: '/Account/change-password',
  REGISTER_USER: '/Account/register-user',
  
  USERS: '/User',
  USER_DETAILS: (id) => `/User/${id}`,
  USER_STATUS: (id) => `/User/${id}/status`,
  USER_RESET_PASSWORD: (id) => `/User/${id}/reset-password`,
  
  ROLES: '/Role',
  ROLE_DETAILS: (id) => `/Role/${id}`,
  ROLE_PERMISSIONS: (id) => `/Role/${id}/permissions`,
  
  CUSTOMERS: '/Customer/GetCustomers',
  CUSTOMER_DETAILS: (id) => `/Customer/GetCustomerById/${id}`,
  CUSTOMER_INSERT: '/Customer/InsertCustomer',
  CUSTOMER_UPDATE: (id) => `/Customer/UpdateCustomer/${id}`,
  CUSTOMER_DELETE: (id) => `/Customer/DeleteCustomer/${id}`,
  
  WORKERS: '/Worker/GetWorkers',
  WORKER_DETAILS: (id) => `/Worker/GetWorkerById/${id}`,
  WORKER_INSERT: '/Worker/InsertWorker',
  WORKER_UPDATE: (id) => `/Worker/UpdateWorker/${id}`,
  WORKER_DELETE: (id) => `/Worker/DeleteWorker/${id}`,
  WORKER_SUSPEND: (id) => `/Worker/${id}/suspend`,
  WORKER_UNSUSPEND: (id) => `/Worker/${id}/unsuspend`,
  
  BOOKINGS: '/bookings',
  BOOKING_DETAILS: (id) => `/bookings/${id}`,
  BOOKING_STATUS: (id) => `/bookings/${id}/status`,
  BOOKING_ASSIGN: (id) => `/bookings/${id}/assign`,
  
  PAYMENTS: '/payments',
  PAYMENTS_REFUND: (id) => `/payments/${id}/refund`,
  
  REPORTS: '/reports',
  SETTINGS: '/settings',
  SUBSERVICES: '/SubService',
  SUBSERVICE_DETAILS: (id) => `/SubService/${id}`,
  SERVICES: '/Service',
  SERVICE_DETAILS: (id) => `/Service/${id}`,
  
  COUNTRY: '/Country',
  COUNTRY_DETAILS: (id) => `/Country/${id}`,
  STATE: '/State',
  STATE_DETAILS: (id) => `/State/${id}`,
  CITY: '/City',
  CITY_DETAILS: (id) => `/City/${id}`,
  PINCODE: '/Pincode',
  PINCODE_DETAILS: (id) => `/Pincode/${id}`,
};

export default ENDPOINTS;
