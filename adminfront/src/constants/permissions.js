export const PERMISSIONS = {
  DASHBOARD_VIEW: 'dashboard.view',
  
  USER_CREATE: 'user.create',
  USER_READ: 'user.read',
  USER_UPDATE: 'user.update',
  USER_DELETE: 'user.delete',
  
  ROLE_MANAGE: 'role.manage',
  
  CUSTOMER_READ: 'customer.read',
  CUSTOMER_BOOKINGS: 'customer.bookings',
  CUSTOMER_PAYMENTS: 'customer.payments',
  CUSTOMER_UPDATE: 'customer.update',
  
  WORKER_READ: 'worker.read',
  WORKER_PAYMENTS: 'worker.payments',
  WORKER_HISTORY: 'worker.history',
  WORKER_OVERVIEW: 'worker.overview',
  WORKER_UPDATE: 'worker.update',
  
  BOOKING_ALL: 'booking.all',
  BOOKING_PENDING: 'booking.pending',
  BOOKING_ACCEPTED: 'booking.accepted',
  BOOKING_ONGOING: 'booking.ongoing',
  BOOKING_COMPLETED: 'booking.completed',
  BOOKING_CANCELLED: 'booking.cancelled',
  BOOKING_RESCHEDULED: 'booking.rescheduled',
  BOOKING_READ: 'booking.read',
  BOOKING_UPDATE: 'booking.update',
  BOOKING_APPROVE: 'booking.approve',
  BOOKING_REJECT: 'booking.reject',
  
  PAYMENT_CUSTOMERS: 'payment.customers',
  PAYMENT_WORKERS: 'payment.workers',
  PAYMENT_SETTLEMENTS: 'payment.settlements',
  PAYMENT_REFUNDS: 'payment.refunds',
  PAYMENT_READ: 'payment.read',
  PAYMENT_REFUND: 'payment.refund',
  PAYMENT_EXPORT: 'payment.export',
  
  REPORT_REVENUE: 'report.revenue',
  REPORT_BOOKING: 'report.booking',
  REPORT_CUSTOMER: 'report.customer',
  REPORT_WORKER: 'report.worker',
  REPORT_GST: 'report.gst',
  REPORT_PAYMENT: 'report.payment',
  REPORTS_VIEW: 'report.view',
  REPORTS_EXPORT: 'report.export',
  
  SETTINGS_VIEW: 'settings.view',
  SETTINGS_MANAGE: 'settings.manage',
  SERVICE_CONTROL_MANAGE: 'services.control.manage',
  
  NOTIFICATION_SEND: 'notification.send',
  
  BANNER_MANAGE: 'banner.manage',
  COUPON_MANAGE: 'coupon.manage',
  LOCATION_MANAGE: 'location.manage',
};

export default PERMISSIONS;
