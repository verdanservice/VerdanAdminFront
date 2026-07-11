import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const subServiceService = {
  getSubServices: async () => {
    return apiInstance.get(ENDPOINTS.SUBSERVICES);
  },
  getSubServiceById: async (id) => {
    return apiInstance.get(ENDPOINTS.SUBSERVICE_DETAILS(id));
  },
  createSubService: async (data) => {
    const payload = {
      serviceId: Number(data.serviceId),
      serviceName: data.serviceName,
      price: Number(data.price),
      duration: data.duration || null,
      isActive: data.isActive === undefined ? true : data.isActive
    };
    return apiInstance.post(ENDPOINTS.SUBSERVICES, payload);
  },
  updateSubService: async (id, data) => {
    const payload = {
      serviceId: Number(data.serviceId),
      serviceName: data.serviceName,
      price: Number(data.price),
      duration: data.duration || null,
      isActive: data.isActive === undefined ? true : data.isActive
    };
    return apiInstance.put(ENDPOINTS.SUBSERVICE_DETAILS(id), payload);
  },
  deleteSubService: async (id) => {
    return apiInstance.delete(ENDPOINTS.SUBSERVICE_DETAILS(id));
  }
};

export default subServiceService;
