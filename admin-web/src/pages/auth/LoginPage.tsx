import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, ArrowRight, Stethoscope, Building2, HardHat, Store, Crown } from 'lucide-react';
import {
  ADMIN_ROLE_DESCRIPTIONS,
  ADMIN_ROLE_LABELS,
  type AdminRole,
} from '@/shared';
import { DEMO_ADMIN_ACCOUNTS, useAdminAuthStore } from '@/store/adminAuthStore';

const ROLE_ICONS: Record<AdminRole, typeof Crown> = {
  super_admin: Crown,
  doctor_admin: Stethoscope,
  property_admin: Building2,
  contractor_admin: HardHat,
  wholesale_admin: Store,
};

export function LoginPage() {
  const navigate = useNavigate();
  const { loginWithCredentials, loginAsRole } = useAdminAuthStore();

  const [email, setEmail] = useState('doctors@hasratpro.in');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = loginWithCredentials(email, password);
    if (!res.ok) {
      setError(res.error ?? 'Login failed');
      return;
    }
    navigate('/');
  };

  const handleQuickRole = (role: AdminRole) => {
    loginAsRole(role);
    navigate(role === 'doctor_admin' ? '/doctors' : '/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#072A4A] via-[#0F4C81] to-[#0D9488] flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white shadow-2xl border border-white/20">
        {/* Left Branding & Form */}
        <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/hasrat-pro-logo.png"
                alt="Hasrat Pro"
                className="h-12 w-12 rounded-xl object-contain bg-slate-50 p-1 border border-slate-200"
              />
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-[#0F4C81]">
                  HASRAT PRO
                </h1>
                <p className="text-xs font-medium text-slate-500">
                  A Unit of Hasrat Development Group • Admin Console
                </p>
              </div>
            </div>

            <div className="mt-8">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0F4C81]/10 px-3 py-1 text-xs font-semibold text-[#0F4C81]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
                Role-Based Access Control (RBAC)
              </div>
              <h2 className="mt-3 text-2xl font-bold text-slate-900">
                Sign in to Admin Panel
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Har section ke liye alag role aur permissions configured hain.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@hasratpro.in"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:border-[#0F4C81] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C81]/15"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:border-[#0F4C81] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C81]/15"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0F4C81] to-[#0D9488] px-4 py-3 text-sm font-semibold text-white shadow-md hover:opacity-95 transition cursor-pointer"
              >
                Sign In to Dashboard
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          <p className="mt-6 text-xs text-slate-400">
            Demo password for all role accounts: <code className="font-semibold text-slate-600">password123</code>
          </p>
        </div>

        {/* Right Quick Role-Based Login Panel */}
        <div className="lg:col-span-6 bg-slate-50 border-t lg:border-t-0 lg:border-l border-slate-200 p-8 md:p-10">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
            Quick Role-Based Login (Demo)
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Kisi bhi role par click karein aur uske restricted dashboard aur permissions dekhein.
          </p>

          <div className="mt-5 space-y-3">
            {DEMO_ADMIN_ACCOUNTS.map((acc) => {
              const Icon = ROLE_ICONS[acc.role];
              const isDoctorsOrSuper = acc.role === 'super_admin' || acc.role === 'doctor_admin';
              return (
                <button
                  key={acc.uid}
                  type="button"
                  onClick={() => handleQuickRole(acc.role)}
                  className="w-full text-left rounded-2xl border border-slate-200 bg-white p-4 hover:border-[#0F4C81] hover:shadow-md transition group cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div
                        className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isDoctorsOrSuper
                            ? 'bg-[#0F4C81]/10 text-[#0F4C81]'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-slate-900 group-hover:text-[#0F4C81]">
                            {ADMIN_ROLE_LABELS[acc.role]}
                          </span>
                          {acc.role === 'doctor_admin' && (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                              ACTIVE MODULE
                            </span>
                          )}
                          {acc.role === 'super_admin' && (
                            <span className="rounded-full bg-[#0F4C81]/10 px-2 py-0.5 text-[10px] font-bold text-[#0F4C81]">
                              FULL ACCESS
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {ADMIN_ROLE_DESCRIPTIONS[acc.role]}
                        </p>
                        <p className="mt-1.5 text-[11px] font-medium text-slate-400">
                          {acc.email} {acc.assignedCity ? `• City: ${acc.assignedCity}` : ''}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#0F4C81] mt-1 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
