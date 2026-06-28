import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export const AuthLayout = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-bg-main text-text-main flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-bg-card border border-border-main shadow-premium rounded-2xl overflow-hidden flex flex-col p-8 gap-6 text-center">
        {/* Brand Header */}
        <div className="flex flex-col items-center gap-2">
          <div className="h-10 w-10 rounded-xl bg-primary-main flex items-center justify-center text-primary-text font-display font-black text-xl shadow-sm">
            V
          </div>
          <h2 className="font-display font-bold text-xl text-text-main">
            Verdan Admin Portal
          </h2>
          <p className="text-xs text-muted-main">
            Secure client and service dashboard administration
          </p>
        </div>

        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
