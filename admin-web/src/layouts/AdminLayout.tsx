import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Stethoscope,
  Building2,
  HardHat,
  Store,
  ShieldCheck,
  LogOut,
  MapPin,
} from 'lucide-react';
import {
  ADMIN_ROLE_LABELS,
  canAccessSection,
  type AdminSectionKey,
} from '@/shared';
import { useAdminAuthStore } from '@/store/adminAuthStore';

interface NavItem {
  section: AdminSectionKey;
  label: string;
  to: string;
  icon: typeof LayoutDashboard;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { section: 'overview', label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { section: 'doctors', label: 'Doctors & Clinics', to: '/doctors', icon: Stethoscope, badge: 'Live' },
  { section: 'property', label: 'Property & Real Estate', to: '/property', icon: Building2, badge: 'Next' },
  { section: 'contractors', label: 'Contractors & Interior', to: '/contractors', icon: HardHat, badge: 'Soon' },
  { section: 'wholesale', label: 'Shops & Manufacturers', to: '/wholesale', icon: Store, badge: 'Soon' },
  { section: 'admins', label: 'Admin Roles & Users', to: '/admins', icon: ShieldCheck },
];

export function AdminLayout() {
  const navigate = useNavigate();
  const { admin, logout } = useAdminAuthStore();

  if (!admin) return null;

  const visibleNav = NAV_ITEMS.filter((item) => canAccessSection(admin.role, item.section));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-[#F4F7FB]">
      {/* Sidebar */}
      <aside className="w-72 bg-[#092C4C] text-white flex flex-col justify-between shrink-0">
        <div>
          <div className="px-6 py-5 border-b border-white/10 flex items-center gap-3">
            <img
              src="/hasrat-pro-logo.png"
              alt="Hasrat Pro"
              className="h-10 w-10 rounded-xl bg-white p-1 object-contain"
            />
            <div>
              <p className="text-base font-extrabold tracking-wide text-white">HASRAT PRO</p>
              <p className="text-[11px] text-teal-300 font-medium">Admin Control Panel</p>
            </div>
          </div>

          <div className="px-4 pt-5 pb-2">
            <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Role Modules
            </p>
          </div>

          <nav className="px-3 space-y-1">
            {visibleNav.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? 'bg-gradient-to-r from-[#0F4C81] to-[#0D9488] text-white shadow-sm'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.badge === 'Live'
                          ? 'bg-emerald-400/20 text-emerald-300'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Logged-in Card */}
        <div className="p-4 border-t border-white/10">
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-xs font-bold text-white truncate">{admin.name}</p>
            <p className="text-[11px] text-teal-300 font-medium mt-0.5">
              {ADMIN_ROLE_LABELS[admin.role]}
            </p>
            {admin.assignedCity && (
              <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-slate-300">
                <MapPin className="h-3 w-3 text-teal-300" />
                {admin.assignedCity}
              </p>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-white/15 hover:bg-rose-500/80 px-3 py-1.5 text-xs font-semibold text-white transition cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Switch Role / Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-base font-bold text-slate-900">
              {ADMIN_ROLE_LABELS[admin.role]} Workspace
            </h1>
            <p className="text-xs text-slate-500">
              Hasrat Development Group • Multi-Service Platform Admin
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {admin.email}
            </span>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
