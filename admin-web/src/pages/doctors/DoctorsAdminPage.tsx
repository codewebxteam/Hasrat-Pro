import { useMemo, useState, type FormEvent } from 'react';
import {
  Stethoscope,
  Building2,
  CalendarClock,
  MapPin,
  Search,
  Plus,
  CheckCircle2,
  XCircle,
  Ticket,
  Phone,
  Clock,
  UserCheck,
} from 'lucide-react';
import {
  DOCTOR_CITIES,
  DOCTOR_STATUS_META,
  useDoctorAdminStore,
  type DoctorAvailabilityStatus,
} from '@/store/doctorAdminStore';

type ActiveTab = 'bookings' | 'doctors' | 'hospitals';

export function DoctorsAdminPage() {
  const {
    hospitals,
    bookings,
    toggleHospitalOpen,
    addHospital,
    updateDoctorStatus,
    addDoctor,
    assignToken,
    updateBookingStatus,
  } = useDoctorAdminStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('bookings');
  const [cityFilter, setCityFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState<string>('ALL');

  // Token assignment inline state
  const [tokenInputs, setTokenInputs] = useState<Record<string, string>>({});

  // Add Hospital modal state
  const [showAddHospital, setShowAddHospital] = useState(false);
  const [hospForm, setHospForm] = useState({
    city: 'Lucknow',
    name: '',
    address: '',
    landmark: '',
    timings: '09:00 AM – 08:00 PM',
  });

  // Add Doctor modal state
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [docHospitalId, setDocHospitalId] = useState(hospitals[0]?.id ?? 'hosp-lko-1');
  const [docForm, setDocForm] = useState({
    name: '',
    qualification: '',
    specialty: '',
    experienceYears: '10',
    fee: '500',
    timings: '10:00 AM – 02:00 PM',
    slotsRemaining: '10',
  });

  // Stats
  const stats = useMemo(() => {
    const allDoctors = hospitals.flatMap((h) => h.doctors);
    const availableDoctors = allDoctors.filter(
      (d) => d.status === 'available' || d.status === 'limited',
    ).length;
    const pendingTokens = bookings.filter((b) => b.status === 'Confirmed • Token Pending').length;
    const openHospitals = hospitals.filter((h) => h.isOpenToday).length;
    return {
      totalHospitals: hospitals.length,
      openHospitals,
      totalDoctors: allDoctors.length,
      availableDoctors,
      totalBookings: bookings.length,
      pendingTokens,
    };
  }, [hospitals, bookings]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (cityFilter !== 'ALL' && b.city !== cityFilter) return false;
      if (bookingStatusFilter !== 'ALL' && b.status !== bookingStatusFilter) return false;
      if (
        q &&
        !b.patientName.toLowerCase().includes(q) &&
        !b.doctorName.toLowerCase().includes(q) &&
        !b.hospitalName.toLowerCase().includes(q) &&
        !b.bookingRef.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [bookings, cityFilter, bookingStatusFilter, searchQuery]);

  const flattenedDoctors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return hospitals
      .filter((h) => cityFilter === 'ALL' || h.city === cityFilter)
      .flatMap((h) =>
        h.doctors.map((d) => ({
          hospital: h,
          doctor: d,
        })),
      )
      .filter(({ hospital, doctor }) => {
        if (!q) return true;
        return (
          doctor.name.toLowerCase().includes(q) ||
          doctor.specialty.toLowerCase().includes(q) ||
          hospital.name.toLowerCase().includes(q)
        );
      });
  }, [hospitals, cityFilter, searchQuery]);

  const filteredHospitals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return hospitals.filter((h) => {
      if (cityFilter !== 'ALL' && h.city !== cityFilter) return false;
      if (
        q &&
        !h.name.toLowerCase().includes(q) &&
        !h.address.toLowerCase().includes(q) &&
        !h.city.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [hospitals, cityFilter, searchQuery]);

  const handleAssignToken = (bookingId: string) => {
    const token = tokenInputs[bookingId]?.trim() || `T-${Math.floor(10 + Math.random() * 89)}`;
    assignToken(bookingId, token);
  };

  const handleCreateHospital = (e: FormEvent) => {
    e.preventDefault();
    if (!hospForm.name.trim() || !hospForm.address.trim()) return;
    addHospital(hospForm);
    setHospForm({
      city: 'Lucknow',
      name: '',
      address: '',
      landmark: '',
      timings: '09:00 AM – 08:00 PM',
    });
    setShowAddHospital(false);
  };

  const handleCreateDoctor = (e: FormEvent) => {
    e.preventDefault();
    if (!docForm.name.trim() || !docForm.specialty.trim()) return;
    addDoctor(docHospitalId, {
      name: docForm.name.trim(),
      qualification: docForm.qualification.trim() || 'MBBS, MD',
      specialty: docForm.specialty.trim(),
      experienceYears: Number(docForm.experienceYears) || 5,
      fee: Number(docForm.fee) || 500,
      timings: docForm.timings.trim() || '10:00 AM – 02:00 PM',
      slotsRemaining: Number(docForm.slotsRemaining) || 8,
    });
    setDocForm({
      name: '',
      qualification: '',
      specialty: '',
      experienceYears: '10',
      fee: '500',
      timings: '10:00 AM – 02:00 PM',
      slotsRemaining: '10',
    });
    setShowAddDoctor(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0F4C81] to-[#0D9488] p-6 text-white shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            <Stethoscope className="h-3.5 w-3.5" />
            Doctors & Clinics Control Center
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
            Hospitals, Doctors & Patient Token Queue
          </h2>
          <p className="mt-1 text-sm text-teal-100">
            Mobile app ke Doctors & Clinics section ka live control: availability status, hospital open/closed aur token numbers manage karein.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowAddHospital(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 px-4 py-2.5 text-xs font-bold text-white transition cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Hospital
          </button>
          <button
            type="button"
            onClick={() => setShowAddDoctor(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-white text-[#0F4C81] hover:bg-slate-100 px-4 py-2.5 text-xs font-bold shadow-sm transition cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Doctor
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Hospitals & Clinics
          </p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {stats.openHospitals}{' '}
            <span className="text-sm font-medium text-slate-400">/ {stats.totalHospitals} Open</span>
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Doctors Available Today
          </p>
          <p className="mt-2 text-2xl font-extrabold text-emerald-600">
            {stats.availableDoctors}{' '}
            <span className="text-sm font-medium text-slate-400">/ {stats.totalDoctors} Doctors</span>
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Token Pending Queue
          </p>
          <p className="mt-2 text-2xl font-extrabold text-amber-600">{stats.pendingTokens}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total OPD Bookings
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#0F4C81]">{stats.totalBookings}</p>
        </div>
      </div>

      {/* Tabs + Filters */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveTab('bookings')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
              activeTab === 'bookings'
                ? 'bg-[#0F4C81] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <CalendarClock className="h-4 w-4" />
            Bookings & Tokens ({bookings.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('doctors')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
              activeTab === 'doctors'
                ? 'bg-[#0F4C81] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Stethoscope className="h-4 w-4" />
            Doctors & Availability ({stats.totalDoctors})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('hospitals')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
              activeTab === 'hospitals'
                ? 'bg-[#0F4C81] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Building2 className="h-4 w-4" />
            Hospitals & Clinics ({hospitals.length})
          </button>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search patient, doctor, hospital..."
              className="rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-800 focus:border-[#0F4C81] focus:bg-white focus:outline-none w-60"
            />
          </div>

          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-[#0F4C81] focus:outline-none"
          >
            <option value="ALL">All Cities</option>
            {DOCTOR_CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          {activeTab === 'bookings' && (
            <select
              value={bookingStatusFilter}
              onChange={(e) => setBookingStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-[#0F4C81] focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="Confirmed • Token Pending">Token Pending</option>
              <option value="Token Assigned">Token Assigned</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          )}
        </div>
      </div>

      {/* TAB 1: BOOKINGS & TOKEN QUEUE */}
      {activeTab === 'bookings' && (
        <div className="space-y-3">
          {filteredBookings.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
              No doctor bookings match your current filters.
            </div>
          ) : (
            filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="rounded-lg bg-[#0F4C81]/10 px-2.5 py-1 text-xs font-extrabold text-[#0F4C81]">
                      #{booking.bookingRef}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        booking.status === 'Token Assigned'
                          ? 'bg-emerald-100 text-emerald-800'
                          : booking.status === 'Confirmed • Token Pending'
                            ? 'bg-amber-100 text-amber-800'
                            : booking.status === 'Completed'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {booking.status}
                    </span>
                    {booking.tokenNumber && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-extrabold text-teal-800">
                        <Ticket className="h-3 w-3" />
                        Token {booking.tokenNumber}
                      </span>
                    )}
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {booking.visitType}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 flex-wrap pt-1">
                    <p className="text-sm font-bold text-slate-900">
                      Patient: {booking.patientName}
                    </p>
                    <p className="inline-flex items-center gap-1 text-xs text-slate-600">
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      {booking.patientPhone}
                    </p>
                    <p className="inline-flex items-center gap-1 text-xs text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {booking.patientAddress}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">{booking.doctorName}</span> ({booking.specialty}) •{' '}
                    <span className="font-medium">{booking.hospitalName}</span> ({booking.city}) •{' '}
                    <span className="font-bold text-[#0F4C81]">₹{booking.fee}</span> • {booking.timings}
                  </p>
                </div>

                {/* Action Controls */}
                <div className="flex items-center gap-2 flex-wrap shrink-0">
                  {booking.status === 'Confirmed • Token Pending' && (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={tokenInputs[booking.id] ?? ''}
                        onChange={(e) =>
                          setTokenInputs((prev) => ({ ...prev, [booking.id]: e.target.value }))
                        }
                        placeholder="e.g. T-14"
                        className="w-24 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#0F4C81] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleAssignToken(booking.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] hover:bg-[#0B7C72] px-3.5 py-2 text-xs font-bold text-white transition cursor-pointer"
                      >
                        <Ticket className="h-3.5 w-3.5" />
                        Assign Token
                      </button>
                    </div>
                  )}

                  {booking.status === 'Token Assigned' && (
                    <button
                      type="button"
                      onClick={() => updateBookingStatus(booking.id, 'Completed')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F4C81] hover:bg-[#0B3B66] px-3.5 py-2 text-xs font-bold text-white transition cursor-pointer"
                    >
                      <UserCheck className="h-3.5 w-3.5" />
                      Mark Completed
                    </button>
                  )}

                  {booking.status !== 'Cancelled' && booking.status !== 'Completed' && (
                    <button
                      type="button"
                      onClick={() => updateBookingStatus(booking.id, 'Cancelled')}
                      className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 px-3 py-2 text-xs font-bold text-rose-700 transition cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: DOCTORS & LIVE AVAILABILITY */}
      {activeTab === 'doctors' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {flattenedDoctors.map(({ hospital, doctor }) => {
            const meta = DOCTOR_STATUS_META[doctor.status];
            return (
              <div
                key={doctor.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-slate-900">{doctor.name}</h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#0F4C81] mt-0.5">
                      {doctor.specialty} • {doctor.qualification}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {hospital.name} ({hospital.city})
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-base font-extrabold text-slate-900">₹{doctor.fee}</p>
                    <p className="text-[11px] text-slate-500">{doctor.experienceYears} yrs exp</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 rounded-xl px-3.5 py-2.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {doctor.timings}
                  </span>
                  <span className="font-semibold text-slate-800">{doctor.statusNote}</span>
                </div>

                {/* Quick Status Switcher */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Live Availability Control
                  </p>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {(Object.keys(DOCTOR_STATUS_META) as DoctorAvailabilityStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => updateDoctorStatus(hospital.id, doctor.id, st)}
                        className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold border transition cursor-pointer ${
                          doctor.status === st
                            ? 'bg-[#0F4C81] text-white border-[#0F4C81]'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {DOCTOR_STATUS_META[st].label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: HOSPITALS & CLINICS */}
      {activeTab === 'hospitals' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredHospitals.map((hospital) => (
            <div
              key={hospital.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0F4C81]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0F4C81]">
                      <MapPin className="h-3 w-3" />
                      {hospital.city}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-slate-900">{hospital.name}</h3>
                    <p className="mt-1 text-xs text-slate-600">{hospital.address}</p>
                    <p className="mt-0.5 text-xs text-slate-400">Landmark: {hospital.landmark}</p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shrink-0 ${
                      hospital.isOpenToday
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {hospital.isOpenToday ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Open Today
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" /> Closed Today
                      </>
                    )}
                  </span>
                </div>

                {!hospital.isOpenToday && hospital.closedNote && (
                  <p className="mt-2 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700">
                    {hospital.closedNote}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="text-xs text-slate-600">
                  <span className="font-bold text-slate-900">{hospital.doctors.length}</span> Doctors •{' '}
                  <span>{hospital.timings}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleHospitalOpen(hospital.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                    hospital.isOpenToday
                      ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  {hospital.isOpenToday ? 'Mark Closed Today' : 'Reopen Hospital'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD HOSPITAL MODAL */}
      {showAddHospital && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateHospital}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900">Add New Hospital / Clinic</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">City</label>
              <select
                value={hospForm.city}
                onChange={(e) => setHospForm({ ...hospForm, city: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                {DOCTOR_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Hospital Name</label>
              <input
                required
                value={hospForm.name}
                onChange={(e) => setHospForm({ ...hospForm, name: e.target.value })}
                placeholder="e.g. Hasrat Apex Hospital"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Full Address</label>
              <input
                required
                value={hospForm.address}
                onChange={(e) => setHospForm({ ...hospForm, address: e.target.value })}
                placeholder="Plot / Street, Area, Pin"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Landmark</label>
                <input
                  value={hospForm.landmark}
                  onChange={(e) => setHospForm({ ...hospForm, landmark: e.target.value })}
                  placeholder="Near Metro / Chauraha"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Timings</label>
                <input
                  value={hospForm.timings}
                  onChange={(e) => setHospForm({ ...hospForm, timings: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddHospital(false)}
                className="rounded-xl px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#0F4C81] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B3B66] cursor-pointer"
              >
                Save Hospital
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD DOCTOR MODAL */}
      {showAddDoctor && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateDoctor}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900">Add New Doctor</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Hospital / Clinic</label>
              <select
                value={docHospitalId}
                onChange={(e) => setDocHospitalId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                {hospitals.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} ({h.city})
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Doctor Name</label>
                <input
                  required
                  value={docForm.name}
                  onChange={(e) => setDocForm({ ...docForm, name: e.target.value })}
                  placeholder="Dr. ..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Specialty</label>
                <input
                  required
                  value={docForm.specialty}
                  onChange={(e) => setDocForm({ ...docForm, specialty: e.target.value })}
                  placeholder="Cardiologist"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Qualification</label>
              <input
                value={docForm.qualification}
                onChange={(e) => setDocForm({ ...docForm, qualification: e.target.value })}
                placeholder="MBBS, MD"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Fee (₹)</label>
                <input
                  type="number"
                  value={docForm.fee}
                  onChange={(e) => setDocForm({ ...docForm, fee: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Exp (Yrs)</label>
                <input
                  type="number"
                  value={docForm.experienceYears}
                  onChange={(e) => setDocForm({ ...docForm, experienceYears: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Slots</label>
                <input
                  type="number"
                  value={docForm.slotsRemaining}
                  onChange={(e) => setDocForm({ ...docForm, slotsRemaining: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">OPD Timings</label>
              <input
                value={docForm.timings}
                onChange={(e) => setDocForm({ ...docForm, timings: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddDoctor(false)}
                className="rounded-xl px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#0F4C81] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B3B66] cursor-pointer"
              >
                Add Doctor
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
