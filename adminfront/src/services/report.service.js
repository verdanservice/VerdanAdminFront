import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const reportService = {
  getRevenueAnalytics: async () => {
    // return apiInstance.get(ENDPOINTS.REPORTS + '/revenue');
    await new Promise((resolve) => setTimeout(resolve, 300));
    return [];
  },
  getGSTReport: async () => {
    // return apiInstance.get(ENDPOINTS.REPORTS + '/gst');
    await new Promise((resolve) => setTimeout(resolve, 300));
    return [];
  }
};

export default reportService;
