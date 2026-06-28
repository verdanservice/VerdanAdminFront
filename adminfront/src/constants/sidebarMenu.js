import { 
  FiGrid, FiUsers, FiShield, FiUserCheck, FiCalendar, FiDollarSign, 
  FiBarChart2, FiImage, FiPercent, FiBell, FiSettings 
} from 'react-icons/fi';
import { PERMISSIONS } from './permissions';

export const SIDEBAR_MENU = [
  {
    title: 'Dashboard',
    path: '/dashboard',
    icon: FiGrid,
    permission: PERMISSIONS.DASHBOARD_VIEW,
  },
  {
    title: 'User Management',
    icon: FiUsers,
    permission: PERMISSIONS.USER_READ,
    key: 'users',
    submenu: [
      { title: 'User List', path: '/users/list', permission: PERMISSIONS.USER_READ },
      { title: 'Roles & Permissions', path: '/roles/list', permission: PERMISSIONS.ROLE_MANAGE },
    ],
  },
  {
    title: 'Customer Management',
    icon: FiUserCheck,
    permission: PERMISSIONS.CUSTOMER_READ,
    key: 'customers',
    submenu: [
      { title: 'Customer List', path: '/customers/list', permission: PERMISSIONS.CUSTOMER_READ },
      { title: 'Customer Details', path: '/customers/details', permission: PERMISSIONS.CUSTOMER_READ },
      { title: 'Booking History', path: '/customers/bookings', permission: PERMISSIONS.CUSTOMER_READ },
      { title: 'Payment History', path: '/customers/payments', permission: PERMISSIONS.CUSTOMER_READ },
    ],
  },
  {
    title: 'Worker Management',
    icon: FiUsers,
    permission: PERMISSIONS.WORKER_READ,
    key: 'workers',
    submenu: [
      { title: 'Worker List', path: '/workers/list', permission: PERMISSIONS.WORKER_READ },
      { title: 'Worker Details', path: '/workers/details', permission: PERMISSIONS.WORKER_READ },
      { title: 'Payment History', path: '/workers/payments', permission: PERMISSIONS.WORKER_READ },
      { title: 'Working History', path: '/workers/history', permission: PERMISSIONS.WORKER_READ },
      { title: 'Worker Overview', path: '/workers/overview', permission: PERMISSIONS.WORKER_READ },
    ],
  },
  {
    title: 'Booking Management',
    icon: FiCalendar,
    permission: PERMISSIONS.BOOKING_READ,
    key: 'bookings',
    submenu: [
      { title: 'All Bookings', path: '/bookings/all', permission: PERMISSIONS.BOOKING_READ },
      { title: 'Pending Bookings', path: '/bookings/pending', permission: PERMISSIONS.BOOKING_READ },
      { title: 'Accepted Bookings', path: '/bookings/accepted', permission: PERMISSIONS.BOOKING_READ },
      { title: 'Ongoing Bookings', path: '/bookings/ongoing', permission: PERMISSIONS.BOOKING_READ },
      { title: 'Completed Bookings', path: '/bookings/completed', permission: PERMISSIONS.BOOKING_READ },
      { title: 'Cancelled Bookings', path: '/bookings/cancelled', permission: PERMISSIONS.BOOKING_READ },
      { title: 'Rescheduled Bookings', path: '/bookings/rescheduled', permission: PERMISSIONS.BOOKING_READ },
    ],
  },
  {
    title: 'Payment Management',
    icon: FiDollarSign,
    permission: PERMISSIONS.PAYMENT_READ,
    key: 'payments',
    submenu: [
      { title: 'Customer Payments', path: '/payments/customers', permission: PERMISSIONS.PAYMENT_READ },
      { title: 'Worker Payments', path: '/payments/workers', permission: PERMISSIONS.PAYMENT_READ },
      { title: 'Settlements', path: '/payments/settlements', permission: PERMISSIONS.PAYMENT_READ },
      { title: 'Refunds', path: '/payments/refunds', permission: PERMISSIONS.PAYMENT_READ },
    ],
  },
  {
    title: 'Reports',
    icon: FiBarChart2,
    permission: PERMISSIONS.REPORTS_VIEW,
    key: 'reports',
    submenu: [
      { title: 'Revenue Report', path: '/reports/revenue', permission: PERMISSIONS.REPORTS_VIEW },
      { title: 'Booking Report', path: '/reports/booking', permission: PERMISSIONS.REPORTS_VIEW },
      { title: 'Customer Report', path: '/reports/customer', permission: PERMISSIONS.REPORTS_VIEW },
      { title: 'Worker Report', path: '/reports/worker', permission: PERMISSIONS.REPORTS_VIEW },
      { title: 'GST Report', path: '/reports/gst', permission: PERMISSIONS.REPORTS_VIEW },
      { title: 'Payment Report', path: '/reports/payment', permission: PERMISSIONS.REPORTS_VIEW },
    ],
  },
  {
    title: 'Banner Management',
    icon: FiImage,
    permission: PERMISSIONS.BANNER_MANAGE,
    key: 'banners',
    submenu: [
      { title: 'Home Banner', path: '/banners/home', permission: PERMISSIONS.BANNER_MANAGE },
      { title: 'Offer Banner', path: '/banners/offer', permission: PERMISSIONS.BANNER_MANAGE },
      { title: 'Popup Banner', path: '/banners/popup', permission: PERMISSIONS.BANNER_MANAGE },
    ],
  },
  {
    title: 'Coupon Management',
    icon: FiPercent,
    path: '/coupons',
    permission: PERMISSIONS.COUPON_MANAGE,
  },
  {
    title: 'Notification Management',
    icon: FiBell,
    path: '/notifications',
    permission: PERMISSIONS.NOTIFICATION_SEND,
  },
  {
    title: 'Settings',
    icon: FiSettings,
    path: '/settings',
    permission: PERMISSIONS.SETTINGS_VIEW,
  },
];

export default SIDEBAR_MENU;
