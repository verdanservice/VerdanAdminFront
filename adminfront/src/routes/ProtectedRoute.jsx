import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectHasPermission } from '../store/slices/permissionSlice';

export const ProtectedRoute = ({ children, permission }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const storeState = useSelector((state) => state);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (permission && !selectHasPermission(storeState, permission)) {
    return <Navigate to="/403" replace />;
  }

  return children;
};

export default ProtectedRoute;
