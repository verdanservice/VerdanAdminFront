import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const paymentService = {
  getCustomerPayments: async () => {
    // return apiInstance.get(ENDPOINTS.PAYMENTS + '/customers');
    await new Promise((resolve) => setTimeout(resolve, 400));
    return [];
  },
  getWorkerPayments: async () => {
    // return apiInstance.get(ENDPOINTS.PAYMENTS + '/workers');
    await new Promise((resolve) => setTimeout(resolve, 400));
    return [];
  },
  refundPayment: async (id, amount) => {
    // return apiInstance.post(ENDPOINTS.PAYMENTS_REFUND(id), { amount });
    await new Promise((resolve) => setTimeout(resolve, 350));
    return { success: true };
  }
};

export default paymentService;
