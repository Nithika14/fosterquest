import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-soft-gradient flex items-center justify-center">
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 px-6 py-4 text-slate-200">
          Loading…
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/app/dashboard" replace />;
  }

  return children;
};

/** Use for routes that only students can access (e.g. Games, Lessons). Parent/teacher redirect to admin. */
export const StudentOnlyRoute = ({ children }) => {
  const { user } = useAuth();
  const isParentOrTeacher = user?.role === 'parent' || user?.role === 'teacher';
  if (isParentOrTeacher) {
    return <Navigate to="/app/admin" replace />;
  }
  return children;
};

