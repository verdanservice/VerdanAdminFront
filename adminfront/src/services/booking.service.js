import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const bookingService = {
  getAllBookings: async () => {
    // return apiInstance.get(ENDPOINTS.BOOKINGS);
    await new Promise((resolve) => setTimeout(resolve, 400));
    return [];
  },
  updateStatus: async (id, status) => {
    // return apiInstance.patch(ENDPOINTS.BOOKING_STATUS(id), { status });
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },
  assignWorker: async (id, workerId) => {
    // return apiInstance.post(ENDPOINTS.BOOKING_ASSIGN(id), { workerId });
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  }
};

export default bookingService;
