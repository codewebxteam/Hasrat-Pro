import { Link } from 'react-router-dom';
import {
  Stethoscope,
  Building2,
  HardHat,
  Store,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { ADMIN_ROLE_LABELS, canAccessSection } from '@/shared';
import { useAdminAuthStore } from '@/store/adminAuthStore';
import { useDoctorAdminStore } from '@/store/doctorAdminStore';

export function DashboardOverviewPage() {
  const admin = useAdminAuthStore((s) => s.admin);
  const { hospitals, bookings } = useDoctorAdminStore();

  if (!admin) return null;

  const totalDoctors = hospitals.reduce((sum, h) => sum + h.doctors.length, 0);
  const pendingTokens = bookings.filter((b) => b.status === 'Confirmed • Token Pending').length;

  const modules = [
    {
      key: 'doctors' as const,
      title: 'Doctors & Clinics',
      desc: 'Hospitals, availability status, OPD slots & patient token queue.',
      to: '/doctors',
      icon: Stethoscope,
      status: 'Live Now',
      metric: `${hospitals.length} Hospitals • ${totalDoctors} Doctors`,
    },
    {
      key: 'property' as const,
      title: 'Property & Real Estate',
      desc: 'Verified listings, plots, projects & site visit bookings.',
      to: '/property',
      icon: Building2,
      status: 'Next Step',
      metric: 'Ready to build next',
    },
    {
      key: 'contractors' as const,
      title: 'Contractors & Interior',
      desc: 'Thekedaar profiles, interior designers & SQft quote requests.',
      to: '/contractors',
      icon: HardHat,
      status: 'Upcoming',
      metric: 'Step 3 in queue',
    },
    {
      key: 'wholesale' as const,
      title: 'Shops & Manufacturers',
      desc: 'Thok dealers, MOQ products, bulk orders & quotations.',
      to: '/wholesale',
      icon: Store,
      status: 'Upcoming',
      metric: 'Step 4 in queue',
    },
  ].filter((m) => canAccessSection(admin.role, m.key));

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0F4C81]/10 px-3 py-1 text-xs font-bold text-[#0F4C81]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
            Logged in as {ADMIN_ROLE_LABELS[admin.role]}
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
            Welcome, {admin.name}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Har section ko step-by-step build kiya ja raha hai. Abhi{' '}
            <span className="font-semibold text-emerald-700">Doctors & Clinics Admin</span> live hai.
          </p>
        </div>

        {canAccessSection(admin.role, 'doctors') && (
          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F4C81] to-[#0D9488] px-5 py-3 text-xs font-bold text-white shadow-sm hover:opacity-95 transition shrink-0"
          >
            Open Doctors Control Center
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {/* Live Snapshot for Doctors */}
      {canAccessSection(admin.role, 'doctors') && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Hospitals
            </p>
            <p className="mt-2 text-2xl font-extrabold text-[#0F4C81]">{hospitals.length}</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Registered Doctors
            </p>
            <p className="mt-2 text-2xl font-extrabold text-emerald-600">{totalDoctors}</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pending Patient Tokens
            </p>
            <p className="mt-2 text-2xl font-extrabold text-amber-600">{pendingTokens}</p>
          </div>
        </div>
      )}

      {/* Role-Filtered Modules Grid */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 mb-3">
          Your Accessible Modules
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            const isLive = mod.status === 'Live Now';
            return (
              <Link
                key={mod.key}
                to={mod.to}
                className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#0F4C81] hover:shadow-md transition flex items-start justify-between gap-4 group"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${
                      isLive
                        ? 'bg-[#0F4C81]/10 text-[#0F4C81]'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-[#0F4C81]">
                        {mod.title}
                      </h4>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          isLive
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {isLive ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {mod.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{mod.desc}</p>
                    <p className="mt-2 text-xs font-semibold text-[#0D9488]">{mod.metric}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#0F4C81] mt-1 shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
