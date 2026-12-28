import { Navigate, Outlet } from 'react-router-dom';
import { canAccessSection, type AdminSectionKey } from '@/shared';
import { useAdminAuthStore } from '@/store/adminAuthStore';

interface ProtectedRouteProps {
  requiredSection?: AdminSectionKey;
}

export function ProtectedRoute({ requiredSection }: ProtectedRouteProps) {
  const admin = useAdminAuthStore((s) => s.admin);

  if (!admin) {
    return <Navigate to="/login" replace />;
  }

  if (requiredSection && !canAccessSection(admin.role, requiredSection)) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm max-w-lg mx-auto mt-10">
        <h2 className="text-lg font-bold text-rose-700">Access Restricted</h2>
        <p className="mt-2 text-sm text-slate-600">
          Your current role does not have permission to open the{' '}
          <span className="font-semibold">{requiredSection}</span> module.
        </p>
      </div>
    );
  }

  return <Outlet />;
}
