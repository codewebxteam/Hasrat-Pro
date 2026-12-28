import { useState, type FormEvent } from 'react';
import { ShieldCheck, UserPlus, MapPin } from 'lucide-react';
import {
  ADMIN_ROLE_DESCRIPTIONS,
  ADMIN_ROLE_LABELS,
  type AdminRole,
} from '@/shared';
import { useAdminAuthStore } from '@/store/adminAuthStore';

export function AdminRolesPage() {
  const { adminAccounts, addAdminAccount } = useAdminAuthStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState<AdminRole>('doctor_admin');
  const [assignedCity, setAssignedCity] = useState('Lucknow');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    addAdminAccount({
      name: name.trim(),
      email: email.trim(),
      password: password || 'password123',
      role,
      assignedCity: role === 'doctor_admin' ? assignedCity : undefined,
    });
    setName('');
    setEmail('');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
        <div className="flex items-center gap-2 text-[#0F4C81]">
          <ShieldCheck className="h-5 w-5" />
          <h2 className="text-xl font-extrabold text-slate-900">
            Admin Users & Role-Based Permissions
          </h2>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Super Admin naye section-wise admins (Doctors, Property, Contractors, Wholesale) create aur manage kar sakta hai.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleAdd}
          className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-4 h-fit"
        >
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <UserPlus className="h-4 w-4 text-[#0D9488]" />
            Create Role-Based Admin
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Dr. Clinic Desk Kanpur"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="kanpur.doc@hasratpro.in"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as AdminRole)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              {(Object.keys(ADMIN_ROLE_LABELS) as AdminRole[]).map((r) => (
                <option key={r} value={r}>
                  {ADMIN_ROLE_LABELS[r]}
                </option>
              ))}
            </select>
          </div>

          {role === 'doctor_admin' && (
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Assigned City
              </label>
              <input
                value={assignedCity}
                onChange={(e) => setAssignedCity(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#0F4C81] hover:bg-[#0B3B66] py-2.5 text-xs font-bold text-white transition cursor-pointer"
          >
            Create Admin Account
          </button>
        </form>

        <div className="lg:col-span-7 space-y-3">
          {adminAccounts.map((acc) => (
            <div
              key={acc.uid}
              className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs flex items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-bold text-slate-900">{acc.name}</p>
                  <span className="rounded-full bg-[#0F4C81]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0F4C81]">
                    {ADMIN_ROLE_LABELS[acc.role]}
                  </span>
                  {acc.assignedCity && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700">
                      <MapPin className="h-3 w-3" />
                      {acc.assignedCity}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-1">{acc.email}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {ADMIN_ROLE_DESCRIPTIONS[acc.role]}
                </p>
              </div>
              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800 shrink-0">
                Active
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
