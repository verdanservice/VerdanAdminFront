import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const serviceService = {
  getServices: async () => {
    return apiInstance.get(ENDPOINTS.SERVICES);
  },
  getServiceById: async (id) => {
    return apiInstance.get(ENDPOINTS.SERVICE_DETAILS(id));
  },
  createService: async (data) => {
    const payload = {
      serviceName: data.serviceName,
      icon: data.icon || '',
      image: data.image || '',
      description: data.description || '',
      isActive: data.isActive === 'true' || data.isActive === true || data.status === 'Active'
    };
    return apiInstance.post(ENDPOINTS.SERVICES, payload);
  },
  updateService: async (id, data) => {
    const payload = {
      serviceName: data.serviceName,
      icon: data.icon || '',
      image: data.image || '',
      description: data.description || '',
      isActive: data.isActive === 'true' || data.isActive === true || data.status === 'Active'
    };
    return apiInstance.put(ENDPOINTS.SERVICE_DETAILS(id), payload);
  },
  deleteService: async (id) => {
    return apiInstance.delete(ENDPOINTS.SERVICE_DETAILS(id));
  },
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiInstance.post(`${ENDPOINTS.SERVICES}/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  }
};

export default serviceService;
