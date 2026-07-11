import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const customerService = {
  getCustomers: async () => {
    return apiInstance.get(ENDPOINTS.CUSTOMERS);
  },
  getCustomerById: async (id) => {
    return apiInstance.get(ENDPOINTS.CUSTOMER_DETAILS(id));
  },
  createCustomer: async (data) => {
    return apiInstance.post(ENDPOINTS.CUSTOMERS, data);
  },
  updateCustomer: async (id, data) => {
    return apiInstance.put(ENDPOINTS.CUSTOMER_DETAILS(id), data);
  },
  deleteCustomer: async (id) => {
    return apiInstance.delete(ENDPOINTS.CUSTOMER_DETAILS(id));
  }
};

export default customerService;
