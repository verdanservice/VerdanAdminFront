import apiInstance from './axios';
import ENDPOINTS from './endpoints';

export const workerService = {
  getWorkers: async () => {
    return apiInstance.get(ENDPOINTS.WORKERS);
  },
  getWorkerById: async (id) => {
    return apiInstance.get(ENDPOINTS.WORKER_DETAILS(id));
  },
  createWorker: async (data) => {
    return apiInstance.post(ENDPOINTS.WORKERS, data);
  },
  updateWorker: async (id, data) => {
    return apiInstance.put(ENDPOINTS.WORKER_DETAILS(id), data);
  },
  deleteWorker: async (id) => {
    return apiInstance.delete(ENDPOINTS.WORKER_DETAILS(id));
  },
  suspendWorker: async (id, days) => {
    return apiInstance.post(ENDPOINTS.WORKER_SUSPEND(id), { days: Number(days) });
  },
  unsuspendWorker: async (id) => {
    return apiInstance.post(ENDPOINTS.WORKER_UNSUSPEND(id));
  },
  getSubServices: async () => {
    return apiInstance.get('/SubService');
  }
};

export default workerService;
