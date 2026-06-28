import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../routes/ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';
import AuthLayout from '../layouts/AuthLayout';
import { PERMISSIONS } from '../constants/permissions';

// Fallback spinner
const Loading = () => (
  <div className="h-[70vh] w-full flex items-center justify-center">
    <div className="flex flex-col items-center gap-3 animate-fade-in">
      <svg className="animate-spin h-7 w-7 text-primary-main" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
      <span className="text-[10px] font-bold text-muted-main uppercase tracking-widest">Loading Panel...</span>
    </div>
  </div>
);

// Auth Pages
const Login = lazy(() => import('../pages/auth/Login'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('../pages/auth/ResetPassword'));
const ChangePassword = lazy(() => import('../pages/auth/ChangePassword'));
const RegisterUser = lazy(() => import('../pages/auth/RegisterUser'));

// Dashboard Page
const Dashboard = lazy(() => import('../pages/dashboard/Dashboard'));

// User Pages
const UserList = lazy(() => import('../pages/users/UserList'));
const CreateUser = lazy(() => import('../pages/users/CreateUser'));
const EditUser = lazy(() => import('../pages/users/EditUser'));

// Roles Pages
const RoleList = lazy(() => import('../pages/roles/RoleList'));
const PermissionMatrix = lazy(() => import('../pages/roles/PermissionMatrix'));

// Customer Pages
const CustomerList = lazy(() => import('../pages/customers/CustomerList'));
const CustomerDetails = lazy(() => import('../pages/customers/CustomerDetails'));
const CustomerBookings = lazy(() => import('../pages/customers/CustomerBookings'));
const CustomerPayments = lazy(() => import('../pages/customers/CustomerPayments'));

// Worker Pages
const WorkerList = lazy(() => import('../pages/workers/WorkerList'));
const WorkerDetails = lazy(() => import('../pages/workers/WorkerDetails'));
const WorkerPayments = lazy(() => import('../pages/workers/WorkerPayments'));
const WorkerHistory = lazy(() => import('../pages/workers/WorkerHistory'));
const WorkerOverview = lazy(() => import('../pages/workers/WorkerOverview'));

// Booking Pages
const AllBookings = lazy(() => import('../pages/bookings/AllBookings'));
const PendingBookings = lazy(() => import('../pages/bookings/PendingBookings'));
const AcceptedBookings = lazy(() => import('../pages/bookings/AcceptedBookings'));
const OngoingBookings = lazy(() => import('../pages/bookings/OngoingBookings'));
const CompletedBookings = lazy(() => import('../pages/bookings/CompletedBookings'));
const CancelledBookings = lazy(() => import('../pages/bookings/CancelledBookings'));
const RescheduleBookings = lazy(() => import('../pages/bookings/RescheduleBookings'));

// Payment Pages
const PayCustomerPayments = lazy(() => import('../pages/payments/CustomerPayments'));
const PayWorkerPayments = lazy(() => import('../pages/payments/WorkerPayments'));
const PendingSettlements = lazy(() => import('../pages/payments/PendingSettlements'));
const Refunds = lazy(() => import('../pages/payments/Refunds'));

// Report Pages
const RevenueReport = lazy(() => import('../pages/reports/RevenueReport'));
const BookingReport = lazy(() => import('../pages/reports/BookingReport'));
const CustomerReport = lazy(() => import('../pages/reports/CustomerReport'));
const WorkerReport = lazy(() => import('../pages/reports/WorkerReport'));
const GSTReport = lazy(() => import('../pages/reports/GSTReport'));
const PaymentReport = lazy(() => import('../pages/reports/PaymentReport'));

// Banner Pages & Coupons
const HomeBanner = lazy(() => import('../pages/banners/HomeBanner'));
const OfferBanner = lazy(() => import('../pages/banners/OfferBanner'));
const PopupBanner = lazy(() => import('../pages/banners/PopupBanner'));
const CouponManagement = lazy(() => import('../pages/coupons/CouponManagement'));
const NotificationManagement = lazy(() => import('../pages/notifications/NotificationManagement'));

// Settings Page
const AppSettings = lazy(() => import('../pages/settings/AppSettings'));

// Error Pages
const Error401 = lazy(() => import('../pages/errors/Error401'));
const Error403 = lazy(() => import('../pages/errors/Error403'));
const Error404 = lazy(() => import('../pages/errors/Error404'));
const Error500 = lazy(() => import('../pages/errors/Error500'));

export const AppRouter = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/users/register" element={<RegisterUser />} />
        </Route>

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="change-password" element={<ChangePassword />} />

          {/* Users */}
          <Route path="users">
            <Route
              path="list"
              element={
                <ProtectedRoute permission={PERMISSIONS.USER_READ}>
                  <UserList />
                </ProtectedRoute>
              }
            />
            <Route
              path="edit/:id"
              element={
                <ProtectedRoute permission={PERMISSIONS.USER_UPDATE}>
                  <EditUser />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Roles */}
          <Route path="roles">
            <Route
              path="list"
              element={
                <ProtectedRoute permission={PERMISSIONS.ROLE_MANAGE}>
                  <RoleList />
                </ProtectedRoute>
              }
            />
            <Route
              path="matrix"
              element={
                <ProtectedRoute permission={PERMISSIONS.ROLE_MANAGE}>
                  <PermissionMatrix />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Customers */}
          <Route path="customers">
            <Route path="list" element={<ProtectedRoute permission={PERMISSIONS.CUSTOMER_READ}><CustomerList /></ProtectedRoute>} />
            <Route path="details" element={<ProtectedRoute permission={PERMISSIONS.CUSTOMER_READ}><CustomerDetails /></ProtectedRoute>} />
            <Route path="bookings" element={<ProtectedRoute permission={PERMISSIONS.CUSTOMER_READ}><CustomerBookings /></ProtectedRoute>} />
            <Route path="payments" element={<ProtectedRoute permission={PERMISSIONS.CUSTOMER_READ}><CustomerPayments /></ProtectedRoute>} />
          </Route>

          {/* Workers */}
          <Route path="workers">
            <Route path="list" element={<ProtectedRoute permission={PERMISSIONS.WORKER_READ}><WorkerList /></ProtectedRoute>} />
            <Route path="details" element={<ProtectedRoute permission={PERMISSIONS.WORKER_READ}><WorkerDetails /></ProtectedRoute>} />
            <Route path="payments" element={<ProtectedRoute permission={PERMISSIONS.WORKER_READ}><WorkerPayments /></ProtectedRoute>} />
            <Route path="history" element={<ProtectedRoute permission={PERMISSIONS.WORKER_READ}><WorkerHistory /></ProtectedRoute>} />
            <Route path="overview" element={<ProtectedRoute permission={PERMISSIONS.WORKER_READ}><WorkerOverview /></ProtectedRoute>} />
          </Route>

          {/* Bookings */}
          <Route path="bookings">
            <Route path="all" element={<ProtectedRoute permission={PERMISSIONS.BOOKING_READ}><AllBookings /></ProtectedRoute>} />
            <Route path="pending" element={<ProtectedRoute permission={PERMISSIONS.BOOKING_READ}><PendingBookings /></ProtectedRoute>} />
            <Route path="accepted" element={<ProtectedRoute permission={PERMISSIONS.BOOKING_READ}><AcceptedBookings /></ProtectedRoute>} />
            <Route path="ongoing" element={<ProtectedRoute permission={PERMISSIONS.BOOKING_READ}><OngoingBookings /></ProtectedRoute>} />
            <Route path="completed" element={<ProtectedRoute permission={PERMISSIONS.BOOKING_READ}><CompletedBookings /></ProtectedRoute>} />
            <Route path="cancelled" element={<ProtectedRoute permission={PERMISSIONS.BOOKING_READ}><CancelledBookings /></ProtectedRoute>} />
            <Route path="rescheduled" element={<ProtectedRoute permission={PERMISSIONS.BOOKING_READ}><RescheduleBookings /></ProtectedRoute>} />
          </Route>

          {/* Payments */}
          <Route path="payments">
            <Route path="customers" element={<ProtectedRoute permission={PERMISSIONS.PAYMENT_READ}><PayCustomerPayments /></ProtectedRoute>} />
            <Route path="workers" element={<ProtectedRoute permission={PERMISSIONS.PAYMENT_READ}><PayWorkerPayments /></ProtectedRoute>} />
            <Route path="settlements" element={<ProtectedRoute permission={PERMISSIONS.PAYMENT_READ}><PendingSettlements /></ProtectedRoute>} />
            <Route path="refunds" element={<ProtectedRoute permission={PERMISSIONS.PAYMENT_READ}><Refunds /></ProtectedRoute>} />
          </Route>

          {/* Reports */}
          <Route path="reports">
            <Route path="revenue" element={<ProtectedRoute permission={PERMISSIONS.REPORTS_VIEW}><RevenueReport /></ProtectedRoute>} />
            <Route path="booking" element={<ProtectedRoute permission={PERMISSIONS.REPORTS_VIEW}><BookingReport /></ProtectedRoute>} />
            <Route path="customer" element={<ProtectedRoute permission={PERMISSIONS.REPORTS_VIEW}><CustomerReport /></ProtectedRoute>} />
            <Route path="worker" element={<ProtectedRoute permission={PERMISSIONS.REPORTS_VIEW}><WorkerReport /></ProtectedRoute>} />
            <Route path="gst" element={<ProtectedRoute permission={PERMISSIONS.REPORTS_VIEW}><GSTReport /></ProtectedRoute>} />
            <Route path="payment" element={<ProtectedRoute permission={PERMISSIONS.REPORTS_VIEW}><PaymentReport /></ProtectedRoute>} />
          </Route>

          {/* Banners */}
          <Route path="banners">
            <Route path="home" element={<ProtectedRoute permission={PERMISSIONS.BANNER_MANAGE}><HomeBanner /></ProtectedRoute>} />
            <Route path="offer" element={<ProtectedRoute permission={PERMISSIONS.BANNER_MANAGE}><OfferBanner /></ProtectedRoute>} />
            <Route path="popup" element={<ProtectedRoute permission={PERMISSIONS.BANNER_MANAGE}><PopupBanner /></ProtectedRoute>} />
          </Route>
          <Route path="coupons" element={<ProtectedRoute permission={PERMISSIONS.COUPON_MANAGE}><CouponManagement /></ProtectedRoute>} />
          <Route path="notifications" element={<ProtectedRoute permission={PERMISSIONS.NOTIFICATION_SEND}><NotificationManagement /></ProtectedRoute>} />

          {/* Settings */}
          <Route path="settings" element={<ProtectedRoute permission={PERMISSIONS.SETTINGS_VIEW}><AppSettings /></ProtectedRoute>} />
        </Route>

        <Route path="/401" element={<Error401 />} />
        <Route path="/403" element={<Error403 />} />
        <Route path="/500" element={<Error500 />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
