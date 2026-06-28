import * as Yup from 'yup';

export const LOGIN_SCHEMA = Yup.object().shape({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email address is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const FORGOT_PASSWORD_SCHEMA = Yup.object().shape({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email address is required'),
});

export const RESET_PASSWORD_SCHEMA = Yup.object().shape({
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('New Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Please confirm your new password'),
});

// Master Schemas
export const COUNTRY_SCHEMA = {
  name: Yup.string().required('Country Name is required'),
  code: Yup.string().required('Country Code is required').max(3, 'Max 3 chars'),
  currency: Yup.string().required('Currency is required'),
  status: Yup.string().required('Status is required'),
};

export const STATE_SCHEMA = {
  name: Yup.string().required('State Name is required'),
  country: Yup.string().required('Country name is required'),
  code: Yup.string().required('State Code is required'),
  status: Yup.string().required('Status is required'),
};

export const CITY_SCHEMA = {
  name: Yup.string().required('City Name is required'),
  state: Yup.string().required('State is required'),
  country: Yup.string().required('Country is required'),
  status: Yup.string().required('Status is required'),
};

export const SERVICE_SCHEMA = {
  name: Yup.string().required('Service name is required'),
  description: Yup.string().required('Description is required'),
  commissionRate: Yup.string().required('Commission Rate is required'),
  status: Yup.string().required('Status is required'),
};

export const INSIDE_SERVICE_SCHEMA = {
  name: Yup.string().required('Inside Service name is required'),
  service: Yup.string().required('Parent Service category is required'),
  basePrice: Yup.string().required('Base Price is required'),
  status: Yup.string().required('Status is required'),
};

export const PAYMENT_MASTER_SCHEMA = {
  name: Yup.string().required('Gateway Name is required'),
  type: Yup.string().required('Payment Type is required'),
  status: Yup.string().required('Status is required'),
};

export const DISTANCE_SCHEMA = {
  city: Yup.string().required('City selection is required'),
  baseRange: Yup.string().required('Base Range is required'),
  basePrice: Yup.string().required('Base Price is required'),
  excessPricePerKm: Yup.string().required('Excess Price is required'),
  status: Yup.string().required('Status is required'),
};

export const BANNER_SCHEMA = {
  title: Yup.string().required('Banner title is required'),
  image: Yup.string().url('Must be a valid URL link').required('Banner Image URL is required'),
  type: Yup.string().required('Banner Type selection is required'),
  status: Yup.string().required('Status is required'),
};

export const COUPON_SCHEMA = {
  code: Yup.string().required('Coupon Code is required').min(4, 'Min 4 characters'),
  discount: Yup.string().required('Discount percentage is required'),
  maxDiscount: Yup.string().required('Max Discount cap is required'),
  minOrder: Yup.string().required('Min Order limit is required'),
  expiryDate: Yup.string().required('Expiry Date is required'),
  status: Yup.string().required('Status is required'),
};

export const NOTIFICATION_SCHEMA = {
  title: Yup.string().required('Notification Title is required'),
  body: Yup.string().required('Message Body is required'),
  type: Yup.string().required('Target type is required'),
  scheduledTime: Yup.string().required('Scheduled Time is required'),
};
