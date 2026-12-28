import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from '@/layouts/AdminLayout';
import { LoginPage } from '@/pages/auth/LoginPage';
import { DashboardOverviewPage } from '@/pages/dashboard/DashboardOverviewPage';
import { DoctorsAdminPage } from '@/pages/doctors/DoctorsAdminPage';
import { AdminRolesPage } from '@/pages/admins/AdminRolesPage';
import { NextModulePage } from '@/pages/placeholders/NextModulePage';
import { ProtectedRoute } from '@/routes/ProtectedRoute';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/" element={<DashboardOverviewPage />} />

            <Route element={<ProtectedRoute requiredSection="doctors" />}>
              <Route path="/doctors" element={<DoctorsAdminPage />} />
            </Route>

            <Route element={<ProtectedRoute requiredSection="property" />}>
              <Route
                path="/property"
                element={
                  <NextModulePage
                    stepLabel="Step 2 • Next Section"
                    title="Property & Real Estate Admin"
                    description="Iske baad hum Property listings, Plots, Builders aur Site Visit bookings ka complete admin module banayenge."
                  />
                }
              />
            </Route>

            <Route element={<ProtectedRoute requiredSection="contractors" />}>
              <Route
                path="/contractors"
                element={
                  <NextModulePage
                    stepLabel="Step 3 • Upcoming"
                    title="Contractors & Interior Admin"
                    description="Yahan Contractors, Interior Designers aur SQft Quotation requests manage kiye jayenge."
                  />
                }
              />
            </Route>

            <Route element={<ProtectedRoute requiredSection="wholesale" />}>
              <Route
                path="/wholesale"
                element={
                  <NextModulePage
                    stepLabel="Step 4 • Upcoming"
                    title="Shops & Manufacturers Admin"
                    description="Yahan Thok Dealers, Manufacturers, MOQ Products, Bulk Orders aur Quotations manage kiye jayenge."
                  />
                }
              />
            </Route>

            <Route element={<ProtectedRoute requiredSection="admins" />}>
              <Route path="/admins" element={<AdminRolesPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
