import React from 'react';
import { 
  FiGrid, FiUsers, FiUserCheck, FiCalendar, FiDollarSign, 
  FiBarChart2, FiImage, FiPercent, FiBell, FiSettings, FiBriefcase, FiTool
} from 'react-icons/fi';
import { PERMISSIONS } from '../../constants/permissions';
import Badge from '../ui/Badge';

export const PermissionTable = ({ roleName, currentPermissions = [], onPermissionChange }) => {
  const PAGE_MODULES = [
    {
      name: 'Dashboard',
      icon: FiGrid,
      description: 'Overview of key metrics, charts, and recent activity.',
      permissions: [
        { name: 'View Dashboard', key: PERMISSIONS.DASHBOARD_VIEW }
      ]
    },
    {
      name: 'User',
      icon: FiUsers,
      description: 'Manage user profiles, roles, and administrative access.',
      permissions: [
        { name: 'View User List', key: PERMISSIONS.USER_READ },
        { name: 'Create Users', key: PERMISSIONS.USER_CREATE },
        { name: 'Update Users', key: PERMISSIONS.USER_UPDATE },
        { name: 'Delete Users', key: PERMISSIONS.USER_DELETE },
        { name: 'Manage Roles & Permissions', key: PERMISSIONS.ROLE_MANAGE }
      ]
    },
    {
      name: 'Customer',
      icon: FiUserCheck,
      description: 'Manage customers and view their histories.',
      permissions: [
        { name: 'View Customer List', key: PERMISSIONS.CUSTOMER_READ },
        { name: 'View Booking History', key: PERMISSIONS.CUSTOMER_BOOKINGS },
        { name: 'View Payment History', key: PERMISSIONS.CUSTOMER_PAYMENTS },
        { name: 'Update Customer Info', key: PERMISSIONS.CUSTOMER_UPDATE }
      ]
    },
    {
      name: 'Worker',
      icon: FiBriefcase,
      description: 'Manage service providers/workers.',
      permissions: [
        { name: 'View Worker List', key: PERMISSIONS.WORKER_READ },
        { name: 'View Worker Payments', key: PERMISSIONS.WORKER_PAYMENTS },
        { name: 'View Working History', key: PERMISSIONS.WORKER_HISTORY },
        { name: 'View Worker Overview', key: PERMISSIONS.WORKER_OVERVIEW },
        { name: 'Update Worker Info', key: PERMISSIONS.WORKER_UPDATE }
      ]
    },
    {
      name: 'Booking',
      icon: FiCalendar,
      description: 'Manage customer bookings and lifecycle.',
      permissions: [
        { name: 'View All Bookings', key: PERMISSIONS.BOOKING_ALL },
        { name: 'View Pending Bookings', key: PERMISSIONS.BOOKING_PENDING },
        { name: 'View Accepted Bookings', key: PERMISSIONS.BOOKING_ACCEPTED },
        { name: 'View Ongoing Bookings', key: PERMISSIONS.BOOKING_ONGOING },
        { name: 'View Completed Bookings', key: PERMISSIONS.BOOKING_COMPLETED },
        { name: 'View Cancelled Bookings', key: PERMISSIONS.BOOKING_CANCELLED },
        { name: 'View Rescheduled Bookings', key: PERMISSIONS.BOOKING_RESCHEDULED },
        { name: 'Update Booking Details', key: PERMISSIONS.BOOKING_UPDATE },
        { name: 'Approve Bookings', key: PERMISSIONS.BOOKING_APPROVE },
        { name: 'Reject Bookings', key: PERMISSIONS.BOOKING_REJECT }
      ]
    },
    {
      name: 'Payment',
      icon: FiDollarSign,
      description: 'Track earnings, settlements, and customer refunds.',
      permissions: [
        { name: 'View Customer Payments', key: PERMISSIONS.PAYMENT_CUSTOMERS },
        { name: 'View Worker Payments', key: PERMISSIONS.PAYMENT_WORKERS },
        { name: 'View Settlements', key: PERMISSIONS.PAYMENT_SETTLEMENTS },
        { name: 'View Refunds', key: PERMISSIONS.PAYMENT_REFUNDS },
        { name: 'Process Refunds', key: PERMISSIONS.PAYMENT_REFUND },
        { name: 'Export Payment Logs', key: PERMISSIONS.PAYMENT_EXPORT }
      ]
    },
    {
      name: 'Reports',
      icon: FiBarChart2,
      description: 'View administrative reporting logs.',
      permissions: [
        { name: 'View Revenue Report', key: PERMISSIONS.REPORT_REVENUE },
        { name: 'View Booking Report', key: PERMISSIONS.REPORT_BOOKING },
        { name: 'View Customer Report', key: PERMISSIONS.REPORT_CUSTOMER },
        { name: 'View Worker Report', key: PERMISSIONS.REPORT_WORKER },
        { name: 'View GST Report', key: PERMISSIONS.REPORT_GST },
        { name: 'View Payment Report', key: PERMISSIONS.REPORT_PAYMENT },
        { name: 'Export Reports', key: PERMISSIONS.REPORTS_EXPORT }
      ]
    },
    {
      name: 'Coupon',
      icon: FiPercent,
      description: 'Create and configure discount coupons.',
      permissions: [
        { name: 'Manage Coupons', key: PERMISSIONS.COUPON_MANAGE }
      ]
    },
    {
      name: 'Notification',
      icon: FiBell,
      description: 'Broadcast push notifications to users.',
      permissions: [
        { name: 'Send Notifications', key: PERMISSIONS.NOTIFICATION_SEND }
      ]
    },
    {
      name: 'Settings & Service Control',
      icon: FiSettings,
      description: 'Configure configuration options and parent/sub service lists.',
      permissions: [
        { name: 'View Settings', key: PERMISSIONS.SETTINGS_VIEW },
        { name: 'Manage Settings', key: PERMISSIONS.SETTINGS_MANAGE },
        { name: 'Manage Service Control', key: PERMISSIONS.SERVICE_CONTROL_MANAGE }
      ]
    }
  ];

  const handleToggleAll = (module) => {
    if (roleName === 'Super Admin') return;
    const keys = module.permissions.map(p => p.key);
    const hasAll = keys.every(k => currentPermissions.includes(k));
    let newPerms;
    if (hasAll) {
      newPerms = currentPermissions.filter(p => !keys.includes(p));
    } else {
      newPerms = [...currentPermissions, ...keys];
    }
    newPerms = [...new Set(newPerms)];
    onPermissionChange(newPerms);
  };

  const handleToggleSub = (permKey) => {
    if (roleName === 'Super Admin') return;
    let newPerms;
    if (currentPermissions.includes(permKey)) {
      newPerms = currentPermissions.filter(p => p !== permKey);
    } else {
      newPerms = [...currentPermissions, permKey];
    }
    newPerms = [...new Set(newPerms)];
    onPermissionChange(newPerms);
  };

  return (
    <div className="w-full border border-border-main rounded-xl bg-bg-card shadow-premium overflow-hidden">
      <div className="bg-bg-accent/35 border-b border-border-main px-6 py-4 flex justify-between items-center">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-muted-main">
          Page Access Permissions
        </span>
        <span className="text-[10px] text-muted-main bg-bg-accent px-2 py-0.5 rounded font-bold">
          Role: {roleName}
        </span>
      </div>

      <div className="divide-y divide-border-main/60">
        {PAGE_MODULES.map((mod) => {
          const Icon = mod.icon;
          const isAllChecked = roleName === 'Super Admin' || mod.permissions.every(p => currentPermissions.includes(p.key));
          const isDisabled = roleName === 'Super Admin';

          return (
            <div key={mod.name} className="px-6 py-5 flex flex-col gap-4 hover:bg-bg-accent/5 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary-main/10 flex items-center justify-center text-primary-main">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col gap-0.5 text-left">
                    <span className="text-sm font-bold text-text-main">{mod.name} Module</span>
                    <span className="text-xs text-muted-main">{mod.description}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-muted-main">Full Access</span>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isAllChecked}
                      onChange={() => handleToggleAll(mod)}
                      disabled={isDisabled}
                      className="sr-only peer"
                    />
                    <div className={`w-11 h-6 bg-border-main/70 peer-focus:outline-none rounded-full peer 
                      peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full 
                      peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] 
                      after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full 
                      after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-main
                      ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    ></div>
                  </label>
                </div>
              </div>

              {/* Sub-permissions / Sub-pages grid */}
              {mod.permissions.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pl-14 pt-3 border-t border-border-main/20">
                  {mod.permissions.map((perm) => {
                    const isSubChecked = roleName === 'Super Admin' || currentPermissions.includes(perm.key);
                    return (
                      <div key={perm.key} className="flex items-center justify-between p-2.5 rounded-lg bg-bg-card/40 border border-border-main/40 hover:border-border-main/80 transition-all select-none">
                        <span className="text-xs font-semibold text-text-main">{perm.name}</span>
                        <label className="relative inline-flex items-center cursor-pointer select-none scale-90">
                          <input
                            type="checkbox"
                            checked={isSubChecked}
                            onChange={() => handleToggleSub(perm.key)}
                            disabled={isDisabled}
                            className="sr-only peer"
                          />
                          <div className={`w-9 h-5 bg-border-main/70 peer-focus:outline-none rounded-full peer 
                            peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full 
                            peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] 
                            after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full 
                            after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-main
                            ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                          ></div>
                        </label>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PermissionTable;
