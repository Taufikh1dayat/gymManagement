import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Role } from '../../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
}) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950 text-orange-500 font-semibold text-lg">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 mr-3"></div>
        Loading PowerFit...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to respective dashboard if role not permitted
    switch (user.role) {
      case 'ADMIN':
        return <Navigate to="/dashboard/admin" replace />;
      case 'STAFF':
        return <Navigate to="/dashboard/staff" replace />;
      case 'TRAINER':
        return <Navigate to="/dashboard/trainer" replace />;
      case 'MEMBER':
      default:
        return <Navigate to="/dashboard/member" replace />;
    }
  }

  return <>{children}</>;
};
