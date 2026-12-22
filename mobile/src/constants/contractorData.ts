export type ContractorCategory = 'Civil Contractor' | 'Interior Designer' | 'Turnkey Builder';

export interface PastProject {
  id: string;
  title: string;
  location: string;
  area: string;
  year: string;
  imageUrl: string;
}

export interface ContractorProfile {
  id: string;
  name: string;
  firmName: string;
  category: ContractorCategory;
  city: string;
  address: string;
  experienceYears: number;
  projectsCompleted: number;
  teamSize: string;
  rating: number;
  reviewCount: number;
  rateLabel: string;
  availability: 'Available' | 'Next Slot: 24 Dec';
  specialties: string[];
  about: string;
  coverImage: string;
  pastProjects: PastProject[];
}

export interface ContractorBooking {
  id: string;
  bookingRef: string;
  contractorId: string;
  contractorName: string;
  firmName: string;
  category: ContractorCategory;
  city: string;
  clientName: string;
  clientPhone: string;
  siteAddress: string;
  projectType: 'New Construction' | 'Interior Design' | 'Renovation' | 'Turnkey Contract';
  approxAreaSqFt: string;
  visitDate: string;
  timeSlot: string;
  rateLabel: string;
  status: 'Confirmed • Site Visit Scheduled';
  createdAt: string;
}

export const DEMO_CONTRACTORS: ContractorProfile[] = [
  {
    id: 'con-1',
    name: 'Rajesh Verma (Senior Thekedaar)',
    firmName: 'Verma Civil & Structural Works',
    category: 'Civil Contractor',
    city: 'Lucknow',
    address: 'Sector-C, Aliganj, Lucknow - 226024',
    experienceYears: 16,
    projectsCompleted: 64,
    teamSize: '45+ Skilled Masons & Site Supervisors',
    rating: 4.9,
    reviewCount: 142,
    rateLabel: '₹1,150 / sq.ft (Grey Structure)',
    availability: 'Available',
    specialties: ['RCC Frame Structure', 'Brick Masonry', 'Waterproofing', 'Foundation Work'],
    about:
      'Government-registered Class-A civil contractor specializing in residential bungalows, duplexes, and commercial RCC structures with daily material & curing quality logs.',
    coverImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=700&q=80',
    pastProjects: [
      {
        id: 'pp-1',
        title: '3,200 sq.ft Duplex Villa – Gomti Nagar Ext.',
        location: 'Lucknow',
        area: '3,200 sq.ft',
        year: '2026',
        imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
      },
      {
        id: 'pp-2',
        title: 'G+3 Commercial Complex – Shaheed Path',
        location: 'Lucknow',
        area: '8,400 sq.ft',
        year: '2025',
        imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80',
      },
    ],
  },
  {
    id: 'con-2',
    name: 'Aarohi Saxena (Principal Designer)',
    firmName: 'Aarohi Space & Interior Studio',
    category: 'Interior Designer',
    city: 'Lucknow',
    address: 'Vibhuti Khand, Gomti Nagar, Lucknow - 226010',
    experienceYears: 11,
    projectsCompleted: 82,
    teamSize: '18 Designers, 3D Visualizers & Carpenters',
    rating: 4.9,
    reviewCount: 176,
    rateLabel: '₹1,450 / sq.ft (End-to-End)',
    availability: 'Available',
    specialties: ['3D Walkthroughs', 'Modular Kitchen', 'False Ceiling & Lighting', 'Custom Furniture'],
    about:
      'Award-winning interior design studio delivering turnkey luxury residences, showrooms, and boutique offices with transparent BOQ and 45-day execution guarantee.',
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700&q=80',
    pastProjects: [
      {
        id: 'pp-3',
        title: '4 BHK Contemporary Penthouse Interiors',
        location: 'Vibhuti Khand, Lucknow',
        area: '2,650 sq.ft',
        year: '2026',
        imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80',
      },
      {
        id: 'pp-4',
        title: 'Modular Kitchen & Living Makeover',
        location: 'Hazratganj, Lucknow',
        area: '1,400 sq.ft',
        year: '2025',
        imageUrl: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
      },
    ],
  },
  {
    id: 'con-3',
    name: 'Imran Khan (Turnkey Contractor)',
    firmName: 'Hasrat Turnkey Buildcon',
    category: 'Turnkey Builder',
    city: 'Lucknow',
    address: 'Plot 22, Transport Nagar, Lucknow - 226012',
    experienceYears: 14,
    projectsCompleted: 51,
    teamSize: '60+ Engineers, Electricians & Plumbers',
    rating: 4.8,
    reviewCount: 118,
    rateLabel: '₹1,750 / sq.ft (With Material)',
    availability: 'Available',
    specialties: ['Plot to Possession', 'Architectural Plan', 'Plumbing & Electrical', 'Painting & Flooring'],
    about:
      'Complete turnkey home construction from soil testing and map approval to final handover with branded Ultratech, Tata Tiscon, and Jaquar materials.',
    coverImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80',
    pastProjects: [
      {
        id: 'pp-5',
        title: 'Complete Turnkey Bungalow – Sushant Golf City',
        location: 'Lucknow',
        area: '2,800 sq.ft',
        year: '2026',
        imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80',
      },
    ],
  },
  {
    id: 'con-4',
    name: 'Vikramaditya Kapoor',
    firmName: 'Studio Vastu & Modern Interiors',
    category: 'Interior Designer',
    city: 'Delhi NCR',
    address: 'Sector 18, Noida, Delhi NCR - 201301',
    experienceYears: 13,
    projectsCompleted: 95,
    teamSize: '25+ Architects & Execution Crew',
    rating: 4.8,
    reviewCount: 204,
    rateLabel: '₹1,650 / sq.ft (Turnkey Interior)',
    availability: 'Available',
    specialties: ['Corporate Offices', 'Luxury Flats', 'Acoustic Panelling', 'Smart Lighting'],
    about:
      'Full-service interior architecture firm crafting functional, Vastu-aligned homes and high-productivity workspaces across Delhi NCR.',
    coverImage: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=700&q=80',
    pastProjects: [
      {
        id: 'pp-6',
        title: 'Tech Startup HQ & Co-Working Floor',
        location: 'Sector 62, Noida',
        area: '4,500 sq.ft',
        year: '2026',
        imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
      },
    ],
  },
  {
    id: 'con-5',
    name: 'Suresh Mishra (Master Thekedaar)',
    firmName: 'Mishra & Sons Construction Co.',
    category: 'Civil Contractor',
    city: 'Kanpur',
    address: 'Swaroop Nagar, Kanpur - 208002',
    experienceYears: 19,
    projectsCompleted: 78,
    teamSize: '50+ Skilled Workforce',
    rating: 4.7,
    reviewCount: 96,
    rateLabel: '₹1,080 / sq.ft (Labour + Supervision)',
    availability: 'Next Slot: 24 Dec',
    specialties: ['Residential Houses', 'Warehouse Sheds', 'Renovation & Retrofitting', 'Boundary Walls'],
    about:
      'Trusted civil contracting team with nearly two decades of experience in residential, industrial, and renovation projects across Kanpur.',
    coverImage: 'https://images.unsplash.com/photo-1581578731548-c6464c6951d5?w=700&q=80',
    pastProjects: [
      {
        id: 'pp-7',
        title: 'Industrial Warehouse & Office Block',
        location: 'Panki, Kanpur',
        area: '6,000 sq.ft',
        year: '2025',
        imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80',
      },
    ],
  },
  {
    id: 'con-6',
    name: 'Meera Tiwari (Interior Architect)',
    firmName: 'Kashi Craft & Design Studio',
    category: 'Interior Designer',
    city: 'Varanasi',
    address: 'Sigra, Varanasi - 221010',
    experienceYears: 9,
    projectsCompleted: 44,
    teamSize: '14 Designers & Carpenters',
    rating: 4.8,
    reviewCount: 73,
    rateLabel: '₹1,300 / sq.ft (Custom Interior)',
    availability: 'Available',
    specialties: ['Home Interiors', 'Boutique Hotels', 'Teak Woodwork', 'Wall Textures'],
    about:
      'Blending heritage craftsmanship with modern minimalism for homes, cafes, and boutique stays in Varanasi.',
    coverImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80',
    pastProjects: [
      {
        id: 'pp-8',
        title: 'Boutique Heritage Homestay Suite',
        location: 'Assi Ghat, Varanasi',
        area: '2,100 sq.ft',
        year: '2026',
        imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80',
      },
    ],
  },
];
