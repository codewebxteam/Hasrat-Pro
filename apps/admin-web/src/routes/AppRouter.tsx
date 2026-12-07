import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ADMIN_ROLE_LABELS } from '@marketplace/shared';

function AdminFoundationPlaceholder() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6">
      <div className="max-w-lg w-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Hasrat Marketplace Admin</h1>
        <p className="mt-2 text-sm text-slate-600">
          Monorepo foundation ready. Supported admin roles:{' '}
          {Object.values(ADMIN_ROLE_LABELS).join(', ')}.
        </p>
      </div>
    </main>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<AdminFoundationPlaceholder />} />
      </Routes>
    </BrowserRouter>
  );
}
