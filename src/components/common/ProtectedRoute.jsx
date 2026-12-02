import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated, quickLoginByRole } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="card-surface p-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-800">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h2 className="font-serif text-3xl font-semibold text-ink-900">Restricted Portal</h2>
          <p className="mt-2 text-sm text-stone-600">
            You are signed in as <span className="font-semibold">{user.name}</span> ({user.role}).
            This section requires one of the following roles:{' '}
            <span className="font-semibold capitalize">{allowedRoles.join(', ')}</span>.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {allowedRoles.map((role) => (
              <button
                key={role}
                onClick={() => quickLoginByRole(role)}
                className="btn-primary capitalize"
              >
                Switch to Demo {role}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return children;
}

