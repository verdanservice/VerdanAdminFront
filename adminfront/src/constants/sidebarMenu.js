import { 
  FiGrid, FiUsers, FiShield, FiUserCheck, FiCalendar, FiDollarSign, 
  FiBarChart2, FiPercent, FiBell, FiSettings, FiTool 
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
    title: 'User',
    icon: FiUsers,
    permission: PERMISSIONS.USER_READ,
    key: 'users',
    submenu: [
      { title: 'User List', path: '/users/list', permission: PERMISSIONS.USER_READ },
      { title: 'Roles & Permissions', path: '/roles/list', permission: PERMISSIONS.ROLE_MANAGE },
    ],
  },
  {
    title: 'Customer',
    icon: FiUserCheck,
    permission: PERMISSIONS.CUSTOMER_READ,
    key: 'customers',
    submenu: [
      { title: 'Customer List', path: '/customers/list', permission: PERMISSIONS.CUSTOMER_READ },
      { title: 'Booking History', path: '/customers/bookings', permission: PERMISSIONS.CUSTOMER_BOOKINGS },
      { title: 'Payment History', path: '/customers/payments', permission: PERMISSIONS.CUSTOMER_PAYMENTS },
    ],
  },
  {
    title: 'Worker',
    icon: FiUsers,
    permission: PERMISSIONS.WORKER_READ,
    key: 'workers',
    submenu: [
      { title: 'Worker List', path: '/workers/list', permission: PERMISSIONS.WORKER_READ },
      { title: 'Payment History', path: '/workers/payments', permission: PERMISSIONS.WORKER_PAYMENTS },
      { title: 'Working History', path: '/workers/history', permission: PERMISSIONS.WORKER_HISTORY },
      { title: 'Worker Overview', path: '/workers/overview', permission: PERMISSIONS.WORKER_OVERVIEW },
    ],
  },
  {
    title: 'Booking',
    icon: FiCalendar,
    permission: PERMISSIONS.BOOKING_READ,
    key: 'bookings',
    submenu: [
      { title: 'All Bookings', path: '/bookings/all', permission: PERMISSIONS.BOOKING_ALL },
      { title: 'Pending Bookings', path: '/bookings/pending', permission: PERMISSIONS.BOOKING_PENDING },
      { title: 'Accepted Bookings', path: '/bookings/accepted', permission: PERMISSIONS.BOOKING_ACCEPTED },
      { title: 'Ongoing Bookings', path: '/bookings/ongoing', permission: PERMISSIONS.BOOKING_ONGOING },
      { title: 'Completed Bookings', path: '/bookings/completed', permission: PERMISSIONS.BOOKING_COMPLETED },
      { title: 'Cancelled Bookings', path: '/bookings/cancelled', permission: PERMISSIONS.BOOKING_CANCELLED },
      { title: 'Rescheduled Bookings', path: '/bookings/rescheduled', permission: PERMISSIONS.BOOKING_RESCHEDULED },
    ],
  },
  {
    title: 'Payment',
    icon: FiDollarSign,
    permission: PERMISSIONS.PAYMENT_READ,
    key: 'payments',
    submenu: [
      { title: 'Customer Payments', path: '/payments/customers', permission: PERMISSIONS.PAYMENT_CUSTOMERS },
      { title: 'Worker Payments', path: '/payments/workers', permission: PERMISSIONS.PAYMENT_WORKERS },
      { title: 'Settlements', path: '/payments/settlements', permission: PERMISSIONS.PAYMENT_SETTLEMENTS },
      { title: 'Refunds', path: '/payments/refunds', permission: PERMISSIONS.PAYMENT_REFUNDS },
    ],
  },
  {
    title: 'Reports',
    icon: FiBarChart2,
    permission: PERMISSIONS.REPORTS_VIEW,
    key: 'reports',
    submenu: [
      { title: 'Revenue Report', path: '/reports/revenue', permission: PERMISSIONS.REPORT_REVENUE },
      { title: 'Booking Report', path: '/reports/booking', permission: PERMISSIONS.REPORT_BOOKING },
      { title: 'Customer Report', path: '/reports/customer', permission: PERMISSIONS.REPORT_CUSTOMER },
      { title: 'Worker Report', path: '/reports/worker', permission: PERMISSIONS.REPORT_WORKER },
      { title: 'GST Report', path: '/reports/gst', permission: PERMISSIONS.REPORT_GST },
      { title: 'Payment Report', path: '/reports/payment', permission: PERMISSIONS.REPORT_PAYMENT },
    ],
  },

  {
    title: 'Coupon',
    icon: FiPercent,
    path: '/coupons',
    permission: PERMISSIONS.COUPON_MANAGE,
  },
  {
    title: 'Notification',
    icon: FiBell,
    path: '/notifications',
    permission: PERMISSIONS.NOTIFICATION_SEND,
  },
  {
    title: 'Locations',
    icon: FiGrid,
    permission: PERMISSIONS.LOCATION_MANAGE,
    key: 'locations',
    submenu: [
      { title: 'Countries', path: '/locations/countries', permission: PERMISSIONS.LOCATION_MANAGE },
      { title: 'States', path: '/locations/states', permission: PERMISSIONS.LOCATION_MANAGE },
      { title: 'Cities', path: '/locations/cities', permission: PERMISSIONS.LOCATION_MANAGE },
      { title: 'Pincodes', path: '/locations/pincodes', permission: PERMISSIONS.LOCATION_MANAGE },
    ],
  },
  {
    title: 'Settings',
    icon: FiSettings,
    path: '/settings',
    permission: PERMISSIONS.SETTINGS_VIEW,
  },
  {
    title: 'Service Control',
    icon: FiTool,
    path: '/services/control',
    permission: PERMISSIONS.SERVICE_CONTROL_MANAGE,
    dividerBefore: true,
  },
];

export default SIDEBAR_MENU;
