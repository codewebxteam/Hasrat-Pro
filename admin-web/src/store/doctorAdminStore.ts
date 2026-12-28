import { create } from 'zustand';

export type DoctorAvailabilityStatus =
  | 'available'
  | 'limited'
  | 'booking_full'
  | 'closed_today'
  | 'on_leave';

export const DOCTOR_STATUS_META: Record<
  DoctorAvailabilityStatus,
  { label: string; badgeClass: string; defaultNote: string }
> = {
  available: {
    label: 'Available',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    defaultNote: 'Slots Available Today',
  },
  limited: {
    label: 'Limited Slots',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    defaultNote: 'Only Few Slots Left Today',
  },
  booking_full: {
    label: 'Booking Full',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    defaultNote: 'Booking Full for Today',
  },
  closed_today: {
    label: 'Closed Today',
    badgeClass: 'bg-slate-200 text-slate-700 border-slate-300',
    defaultNote: 'Department Closed Today',
  },
  on_leave: {
    label: 'On Leave',
    badgeClass: 'bg-purple-100 text-purple-800 border-purple-200',
    defaultNote: 'Doctor on Leave Today',
  },
};

export interface DoctorProfile {
  id: string;
  name: string;
  qualification: string;
  specialty: string;
  experienceYears: number;
  fee: number;
  timings: string;
  status: DoctorAvailabilityStatus;
  slotsRemaining?: number;
  statusNote: string;
  nextAvailable?: string;
}

export interface DoctorHospital {
  id: string;
  city: string;
  name: string;
  address: string;
  landmark: string;
  timings: string;
  rating: number;
  reviewCount: number;
  isOpenToday: boolean;
  closedNote?: string;
  doctors: DoctorProfile[];
}

export interface DoctorBooking {
  id: string;
  bookingRef: string;
  city: string;
  hospitalId: string;
  hospitalName: string;
  hospitalAddress: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  patientName: string;
  patientPhone: string;
  patientAddress: string;
  visitType: 'First Visit' | 'Follow-up';
  fee: number;
  timings: string;
  status: 'Confirmed • Token Pending' | 'Token Assigned' | 'Completed' | 'Cancelled';
  tokenNumber?: string;
  createdAt: string;
}

export const DOCTOR_CITIES = ['Lucknow', 'Delhi NCR', 'Kanpur', 'Varanasi'] as const;

const INITIAL_HOSPITALS: DoctorHospital[] = [
  {
    id: 'hosp-lko-1',
    city: 'Lucknow',
    name: 'Hasrat Medicity Super Specialty Hospital',
    address: 'Plot 14, Vibhuti Khand, Gomti Nagar, Lucknow - 226010',
    landmark: 'Near High Court Gate No. 2',
    timings: '09:00 AM – 08:30 PM',
    rating: 4.9,
    reviewCount: 412,
    isOpenToday: true,
    doctors: [
      {
        id: 'doc-1',
        name: 'Dr. Aarav Verma',
        qualification: 'MBBS, MD (General Medicine)',
        specialty: 'General Physician',
        experienceYears: 15,
        fee: 500,
        timings: '10:00 AM – 02:00 PM',
        status: 'available',
        slotsRemaining: 11,
        statusNote: '11 Slots Available Today',
      },
      {
        id: 'doc-2',
        name: 'Dr. Priya Nair',
        qualification: 'MBBS, MS (Obstetrics & Gynecology)',
        specialty: 'Gynecologist',
        experienceYears: 12,
        fee: 700,
        timings: '11:00 AM – 03:00 PM',
        status: 'limited',
        slotsRemaining: 2,
        statusNote: 'Only 2 Slots Left Today',
      },
      {
        id: 'doc-3',
        name: 'Dr. Rajesh Khanna',
        qualification: 'MD, DM (Cardiology)',
        specialty: 'Senior Cardiologist',
        experienceYears: 20,
        fee: 1200,
        timings: '04:00 PM – 07:00 PM',
        status: 'booking_full',
        slotsRemaining: 0,
        statusNote: 'Booking Full for Today',
        nextAvailable: 'Tomorrow, 04:00 PM',
      },
      {
        id: 'doc-4',
        name: 'Dr. Neha Kapoor',
        qualification: 'BDS, MDS (Endodontics)',
        specialty: 'Dental Surgeon',
        experienceYears: 9,
        fee: 450,
        timings: '10:30 AM – 06:00 PM',
        status: 'closed_today',
        statusNote: 'Department Closed Today (Weekly Off)',
        nextAvailable: 'Opens Tomorrow, 10:30 AM',
      },
      {
        id: 'doc-5',
        name: 'Dr. Vikram Singh',
        qualification: 'MBBS, MS (Orthopedics)',
        specialty: 'Bone & Joint Specialist',
        experienceYears: 14,
        fee: 800,
        timings: '12:00 PM – 04:00 PM',
        status: 'on_leave',
        statusNote: 'Doctor on Leave Today',
        nextAvailable: 'Available from Tomorrow',
      },
    ],
  },
  {
    id: 'hosp-lko-2',
    city: 'Lucknow',
    name: 'City Care Polyclinic & Diagnostics',
    address: '28-B, Sapru Marg, Hazratganj, Lucknow - 226001',
    landmark: 'Opposite DRM Office',
    timings: '08:30 AM – 09:00 PM',
    rating: 4.7,
    reviewCount: 238,
    isOpenToday: true,
    doctors: [
      {
        id: 'doc-6',
        name: 'Dr. Ananya Mishra',
        qualification: 'MBBS, MD (Pediatrics)',
        specialty: 'Child Specialist',
        experienceYears: 10,
        fee: 550,
        timings: '09:30 AM – 01:30 PM',
        status: 'available',
        slotsRemaining: 8,
        statusNote: '8 Slots Available Today',
      },
      {
        id: 'doc-7',
        name: 'Dr. Farhan Siddiqui',
        qualification: 'MBBS, MD (Dermatology)',
        specialty: 'Skin & Hair Specialist',
        experienceYears: 11,
        fee: 650,
        timings: '05:00 PM – 08:00 PM',
        status: 'booking_full',
        slotsRemaining: 0,
        statusNote: 'Booking Full for Today',
        nextAvailable: 'Tomorrow, 05:00 PM',
      },
    ],
  },
  {
    id: 'hosp-lko-3',
    city: 'Lucknow',
    name: 'Sunrise Eye & ENT Centre',
    address: 'C-12, Sector-K, Aliganj, Lucknow - 226024',
    landmark: 'Near Purania Chauraha',
    timings: 'Closed Today',
    rating: 4.6,
    reviewCount: 154,
    isOpenToday: false,
    closedNote: 'Hospital Closed Today (Sunday Maintenance)',
    doctors: [
      {
        id: 'doc-8',
        name: 'Dr. Saurabh Tiwari',
        qualification: 'MBBS, MS (Ophthalmology)',
        specialty: 'Eye Surgeon',
        experienceYears: 13,
        fee: 600,
        timings: '10:00 AM – 05:00 PM',
        status: 'closed_today',
        statusNote: 'Clinic Closed Today',
        nextAvailable: 'Opens Tomorrow, 10:00 AM',
      },
    ],
  },
  {
    id: 'hosp-del-1',
    city: 'Delhi NCR',
    name: 'Hasrat Care Multi-Specialty Clinic',
    address: 'D-42, South Extension Part II, New Delhi - 110049',
    landmark: 'Near South Ex Metro Gate 2',
    timings: '09:00 AM – 08:00 PM',
    rating: 4.8,
    reviewCount: 310,
    isOpenToday: true,
    doctors: [
      {
        id: 'doc-9',
        name: 'Dr. Rohan Malhotra',
        qualification: 'MBBS, MD (Internal Medicine)',
        specialty: 'General Physician',
        experienceYears: 16,
        fee: 800,
        timings: '10:00 AM – 03:00 PM',
        status: 'available',
        slotsRemaining: 9,
        statusNote: '9 Slots Available Today',
      },
      {
        id: 'doc-10',
        name: 'Dr. Meera Joshi',
        qualification: 'MBBS, MS (ENT)',
        specialty: 'ENT Specialist',
        experienceYears: 11,
        fee: 750,
        timings: '04:00 PM – 07:30 PM',
        status: 'booking_full',
        slotsRemaining: 0,
        statusNote: 'Booking Full for Today',
        nextAvailable: 'Tomorrow, 04:00 PM',
      },
    ],
  },
  {
    id: 'hosp-knp-1',
    city: 'Kanpur',
    name: 'Ganges Lifeline Hospital',
    address: '112/45, Civil Lines, Kanpur - 208001',
    landmark: 'Near Green Park Stadium',
    timings: '09:00 AM – 07:30 PM',
    rating: 4.7,
    reviewCount: 189,
    isOpenToday: true,
    doctors: [
      {
        id: 'doc-11',
        name: 'Dr. Vivek Awasthi',
        qualification: 'MBBS, MD (Medicine)',
        specialty: 'Physician & Diabetologist',
        experienceYears: 18,
        fee: 500,
        timings: '10:00 AM – 02:00 PM',
        status: 'available',
        slotsRemaining: 14,
        statusNote: '14 Slots Available Today',
      },
    ],
  },
  {
    id: 'hosp-vns-1',
    city: 'Varanasi',
    name: 'Kashi Health & Polyclinic',
    address: 'B-21/8, Lanka Road, Varanasi - 221005',
    landmark: 'Near BHU Main Gate',
    timings: '09:30 AM – 08:00 PM',
    rating: 4.8,
    reviewCount: 142,
    isOpenToday: true,
    doctors: [
      {
        id: 'doc-12',
        name: 'Dr. Shalini Pandey',
        qualification: 'MBBS, MS (Gynecology)',
        specialty: 'Gynecologist',
        experienceYears: 12,
        fee: 500,
        timings: '11:00 AM – 03:30 PM',
        status: 'limited',
        slotsRemaining: 3,
        statusNote: 'Only 3 Slots Left Today',
      },
    ],
  },
];

const INITIAL_BOOKINGS: DoctorBooking[] = [
  {
    id: 'bk-doc-101',
    bookingRef: 'DOC-2601',
    city: 'Lucknow',
    hospitalId: 'hosp-lko-1',
    hospitalName: 'Hasrat Medicity Super Specialty Hospital',
    hospitalAddress: 'Plot 14, Vibhuti Khand, Gomti Nagar, Lucknow - 226010',
    doctorId: 'doc-1',
    doctorName: 'Dr. Aarav Verma',
    specialty: 'General Physician',
    patientName: 'Rahul Srivastava',
    patientPhone: '+91 98390 11223',
    patientAddress: 'B-42, Indira Nagar, Lucknow',
    visitType: 'First Visit',
    fee: 500,
    timings: '10:00 AM – 02:00 PM',
    status: 'Confirmed • Token Pending',
    createdAt: 'Today, 10:15 AM',
  },
  {
    id: 'bk-doc-102',
    bookingRef: 'DOC-2602',
    city: 'Lucknow',
    hospitalId: 'hosp-lko-1',
    hospitalName: 'Hasrat Medicity Super Specialty Hospital',
    hospitalAddress: 'Plot 14, Vibhuti Khand, Gomti Nagar, Lucknow - 226010',
    doctorId: 'doc-2',
    doctorName: 'Dr. Priya Nair',
    specialty: 'Gynecologist',
    patientName: 'Pooja Verma',
    patientPhone: '+91 94150 77889',
    patientAddress: '3/18, Vikas Khand, Gomti Nagar, Lucknow',
    visitType: 'Follow-up',
    fee: 700,
    timings: '11:00 AM – 03:00 PM',
    status: 'Token Assigned',
    tokenNumber: 'T-08',
    createdAt: 'Today, 09:40 AM',
  },
  {
    id: 'bk-doc-103',
    bookingRef: 'DOC-2603',
    city: 'Delhi NCR',
    hospitalId: 'hosp-del-1',
    hospitalName: 'Hasrat Care Multi-Specialty Clinic',
    hospitalAddress: 'D-42, South Extension Part II, New Delhi - 110049',
    doctorId: 'doc-9',
    doctorName: 'Dr. Rohan Malhotra',
    specialty: 'General Physician',
    patientName: 'Aman Malhotra',
    patientPhone: '+91 98111 44556',
    patientAddress: 'E-19, Lajpat Nagar II, New Delhi',
    visitType: 'First Visit',
    fee: 800,
    timings: '10:00 AM – 03:00 PM',
    status: 'Confirmed • Token Pending',
    createdAt: 'Today, 11:05 AM',
  },
];

interface DoctorAdminState {
  hospitals: DoctorHospital[];
  bookings: DoctorBooking[];
  toggleHospitalOpen: (hospitalId: string, closedNote?: string) => void;
  addHospital: (input: {
    city: string;
    name: string;
    address: string;
    landmark: string;
    timings: string;
  }) => void;
  updateDoctorStatus: (
    hospitalId: string,
    doctorId: string,
    status: DoctorAvailabilityStatus,
    slotsRemaining?: number,
    nextAvailable?: string,
  ) => void;
  addDoctor: (
    hospitalId: string,
    input: {
      name: string;
      qualification: string;
      specialty: string;
      experienceYears: number;
      fee: number;
      timings: string;
      slotsRemaining: number;
    },
  ) => void;
  assignToken: (bookingId: string, tokenNumber: string) => void;
  updateBookingStatus: (bookingId: string, status: DoctorBooking['status']) => void;
}

export const useDoctorAdminStore = create<DoctorAdminState>((set) => ({
  hospitals: INITIAL_HOSPITALS,
  bookings: INITIAL_BOOKINGS,

  toggleHospitalOpen: (hospitalId, closedNote) =>
    set((s) => ({
      hospitals: s.hospitals.map((h) => {
        if (h.id !== hospitalId) return h;
        const nextOpen = !h.isOpenToday;
        return {
          ...h,
          isOpenToday: nextOpen,
          closedNote: nextOpen ? undefined : closedNote || 'Hospital Closed Today',
          timings: nextOpen && h.timings === 'Closed Today' ? '09:00 AM – 08:00 PM' : h.timings,
        };
      }),
    })),

  addHospital: (input) =>
    set((s) => ({
      hospitals: [
        {
          id: `hosp-${Date.now()}`,
          city: input.city,
          name: input.name,
          address: input.address,
          landmark: input.landmark,
          timings: input.timings,
          rating: 4.8,
          reviewCount: 1,
          isOpenToday: true,
          doctors: [],
        },
        ...s.hospitals,
      ],
    })),

  updateDoctorStatus: (hospitalId, doctorId, status, slotsRemaining, nextAvailable) =>
    set((s) => ({
      hospitals: s.hospitals.map((h) => {
        if (h.id !== hospitalId) return h;
        return {
          ...h,
          doctors: h.doctors.map((d) => {
            if (d.id !== doctorId) return d;
            const resolvedSlots =
              slotsRemaining !== undefined
                ? slotsRemaining
                : status === 'available'
                  ? 10
                  : status === 'limited'
                    ? 2
                    : 0;
            const statusNote =
              status === 'available'
                ? `${resolvedSlots} Slots Available Today`
                : status === 'limited'
                  ? `Only ${resolvedSlots} Slots Left Today`
                  : DOCTOR_STATUS_META[status].defaultNote;
            return {
              ...d,
              status,
              slotsRemaining: resolvedSlots,
              statusNote,
              nextAvailable:
                status === 'available' || status === 'limited'
                  ? undefined
                  : nextAvailable || d.nextAvailable || 'Tomorrow, 10:00 AM',
            };
          }),
        };
      }),
    })),

  addDoctor: (hospitalId, input) =>
    set((s) => ({
      hospitals: s.hospitals.map((h) => {
        if (h.id !== hospitalId) return h;
        const newDoc: DoctorProfile = {
          id: `doc-${Date.now()}`,
          name: input.name,
          qualification: input.qualification,
          specialty: input.specialty,
          experienceYears: input.experienceYears,
          fee: input.fee,
          timings: input.timings,
          status: input.slotsRemaining > 3 ? 'available' : 'limited',
          slotsRemaining: input.slotsRemaining,
          statusNote:
            input.slotsRemaining > 3
              ? `${input.slotsRemaining} Slots Available Today`
              : `Only ${input.slotsRemaining} Slots Left Today`,
        };
        return { ...h, doctors: [newDoc, ...h.doctors] };
      }),
    })),

  assignToken: (bookingId, tokenNumber) =>
    set((s) => ({
      bookings: s.bookings.map((b) =>
        b.id === bookingId
          ? { ...b, tokenNumber: tokenNumber.trim(), status: 'Token Assigned' }
          : b,
      ),
    })),

  updateBookingStatus: (bookingId, status) =>
    set((s) => ({
      bookings: s.bookings.map((b) => (b.id === bookingId ? { ...b, status } : b)),
    })),
}));
