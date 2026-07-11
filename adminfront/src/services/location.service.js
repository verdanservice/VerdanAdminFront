import axiosInstance from './axios';
import { ENDPOINTS } from './endpoints';

export const countryService = {
  getCountries: () => axiosInstance.get(ENDPOINTS.COUNTRY),
  getCountryById: (id) => axiosInstance.get(ENDPOINTS.COUNTRY_DETAILS(id)),
  createCountry: (data) => axiosInstance.post(ENDPOINTS.COUNTRY, data),
  updateCountry: (id, data) => axiosInstance.put(ENDPOINTS.COUNTRY_DETAILS(id), data),
  deleteCountry: (id) => axiosInstance.delete(ENDPOINTS.COUNTRY_DETAILS(id)),
};

export const stateService = {
  getStates: () => axiosInstance.get(ENDPOINTS.STATE),
  getStateById: (id) => axiosInstance.get(ENDPOINTS.STATE_DETAILS(id)),
  createState: (data) => axiosInstance.post(ENDPOINTS.STATE, data),
  updateState: (id, data) => axiosInstance.put(ENDPOINTS.STATE_DETAILS(id), data),
  deleteState: (id) => axiosInstance.delete(ENDPOINTS.STATE_DETAILS(id)),
};

export const cityService = {
  getCities: () => axiosInstance.get(ENDPOINTS.CITY),
  getCityById: (id) => axiosInstance.get(ENDPOINTS.CITY_DETAILS(id)),
  createCity: (data) => axiosInstance.post(ENDPOINTS.CITY, data),
  updateCity: (id, data) => axiosInstance.put(ENDPOINTS.CITY_DETAILS(id), data),
  deleteCity: (id) => axiosInstance.delete(ENDPOINTS.CITY_DETAILS(id)),
};

export const pincodeService = {
  getPincodes: () => axiosInstance.get(ENDPOINTS.PINCODE),
  getPincodeById: (id) => axiosInstance.get(ENDPOINTS.PINCODE_DETAILS(id)),
  createPincode: (data) => axiosInstance.post(ENDPOINTS.PINCODE, data),
  updatePincode: (id, data) => axiosInstance.put(ENDPOINTS.PINCODE_DETAILS(id), data),
  deletePincode: (id) => axiosInstance.delete(ENDPOINTS.PINCODE_DETAILS(id)),
};
