import type { OrderClassification } from '@/shared';

export interface DemoCategory {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  segment: 'property' | 'construction' | 'interior' | 'furniture' | 'electrical' | 'kitchen' | 'services' | 'repair' | 'materials' | 'clothing' | 'meat';
  imageUrl: string;
  itemCount: number;
}

export interface DemoStore {
  id: string;
  sellerId: string;
  name: string;
  city: string;
  state: string;
  businessType: 'Manufacturer' | 'Trader' | 'Wholesaler' | 'Contractor';
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  designCountLabel: string;
  minOrderAmount: number;
  maxCapacity: string;
  categories: string[];
  description: string;
  logoInitials: string;
}

export interface DemoProduct {
  id: string;
  sellerId: string;
  storeId: string;
  storeName: string;
  storeCity: string;
  categoryId: string;
  title: string;
  unit: string;
  price: number;
  moq: number;
  minOrderAmount?: number;
  gstPercent: number;
  imageUrl: string;
  isService?: boolean;
  isFeatured?: boolean;
  rating: number;
  attributes: {
    sizes?: string[];
    colors?: string[];
    cuts?: string[];
    specs?: string;
  };
  bulkTiers: { minQty: number; price: number }[];
  description: string;
}

export interface DemoVendorOrder {
  id: string;
  vendorOrderNumber: string;
  sellerId: string;
  storeName: string;
  storeCity: string;
  itemsSummary: string;
  itemCount: number;
  subtotal: number;
  gstAmount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'packed' | 'dispatched' | 'in_transit' | 'delivered';
  invoiceNumber: string;
  trackingId?: string;
  carrier?: string;
}

export interface DemoParentOrder {
  id: string;
  orderNumber: string;
  createdAt: string;
  grandTotal: number;
  classification: OrderClassification;
  vendorOrders: DemoVendorOrder[];
}

export interface DemoRfq {
  id: string;
  rfqNumber: string;
  productTitle: string;
  storeName: string;
  buyerName: string;
  requestedQty: number;
  unit: string;
  variantSummary: string;
  deliveryCity: string;
  targetPrice?: number;
  status: 'submitted' | 'quoted' | 'accepted' | 'rejected';
  createdAt: string;
  quotation?: {
    quotationNumber: string;
    unitPrice: number;
    discount: number;
    gstAmount: number;
    packagingCharges: number;
    transportCharges: number;
    totalAmount: number;
    deliveryDays: number;
    paymentTerms: string;
    validUntil: string;
  };
}

export interface DemoChatThread {
  id: string;
  partnerName: string;
  roleLabel: string;
  unread: number;
  lastMessage: string;
  time: string;
  messages: { id: string; sender: 'me' | 'them'; text: string; time: string }[];
}

export interface DemoAddress {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  line: string;
  city: string;
  isDefault: boolean;
}

export const HASRAT_CATEGORIES: DemoCategory[] = [
  {
    id: 'cat-doctors',
    number: 0,
    title: 'DOCTORS & CLINICS',
    shortTitle: 'Doctors',
    segment: 'services',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&q=80',
    itemCount: 56,
  },
  {
    id: 'cat-1',
    number: 1,
    title: 'PROPERTY & LAND',
    shortTitle: 'Property',
    segment: 'property',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&q=80',
    itemCount: 42,
  },
  {
    id: 'cat-2',
    number: 2,
    title: 'CONSTRUCTION & CIVIL WORK',
    shortTitle: 'Construction',
    segment: 'construction',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500&q=80',
    itemCount: 68,
  },
  {
    id: 'cat-3',
    number: 3,
    title: 'INTERIOR DESIGN & SOLUTIONS',
    shortTitle: 'Interiors',
    segment: 'interior',
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500&q=80',
    itemCount: 95,
  },
  {
    id: 'cat-4',
    number: 4,
    title: 'FURNITURE & HOME DECOR',
    shortTitle: 'Furniture',
    segment: 'furniture',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80',
    itemCount: 120,
  },
  {
    id: 'cat-5',
    number: 5,
    title: 'ELECTRICAL & LIGHTING',
    shortTitle: 'Electrical',
    segment: 'electrical',
    imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&q=80',
    itemCount: 84,
  },
  {
    id: 'cat-6',
    number: 6,
    title: 'KITCHEN & BATHROOM',
    shortTitle: 'Kitchen & Bath',
    segment: 'kitchen',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500&q=80',
    itemCount: 73,
  },
  {
    id: 'cat-7',
    number: 7,
    title: 'PROFESSIONAL SERVICES',
    shortTitle: 'Professionals',
    segment: 'services',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&q=80',
    itemCount: 54,
  },
  {
    id: 'cat-8',
    number: 8,
    title: 'REPAIR & MAINTENANCE',
    shortTitle: 'Repair',
    segment: 'repair',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c6464c6951d5?w=500&q=80',
    itemCount: 39,
  },
  {
    id: 'cat-9',
    number: 9,
    title: 'MATERIAL & SUPPLIERS',
    shortTitle: 'Materials',
    segment: 'materials',
    imageUrl: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=500&q=80',
    itemCount: 140,
  },
];

export const TRUST_BADGES = [
  { id: 't1', label: 'Verified\nPartners', icon: 'shield-check', color: '#0D9488' },
  { id: 't2', label: 'Finance &\nEMI', icon: 'wallet', color: '#2563EB' },
  { id: 't3', label: 'Delivery &\nTransport', icon: 'truck', color: '#EA580C' },
  { id: 't4', label: 'Quotation &\nBooking', icon: 'calendar-check', color: '#7C3AED' },
  { id: 't5', label: 'Complaint &\nSupport', icon: 'headphones', color: '#0284C7' },
] as const;

export const DEMO_STORES: DemoStore[] = [
  {
    id: 'store-a',
    sellerId: 'SELLER_001',
    name: 'Merchant A – Hasrat Infra & Materials',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    businessType: 'Manufacturer',
    isVerified: true,
    rating: 4.8,
    reviewCount: 164,
    designCountLabel: '50+ SKUs',
    minOrderAmount: 25000,
    maxCapacity: '5,000 Tons / Month',
    categories: ['cat-1', 'cat-2', 'cat-6', 'cat-9'],
    description: 'ISO-certified TMT steel, AAC blocks, Ultratech bulk cement, and civil contracting materials supplier.',
    logoInitials: 'MA',
  },
  {
    id: 'store-b',
    sellerId: 'SELLER_002',
    name: 'Merchant B – Royal Living & Lighting',
    city: 'Delhi',
    state: 'Delhi NCR',
    businessType: 'Wholesaler',
    isVerified: true,
    rating: 4.7,
    reviewCount: 98,
    designCountLabel: '100+ Designs',
    minOrderAmount: 50000,
    maxCapacity: '2,000 Units / Month',
    categories: ['cat-3', 'cat-4', 'cat-5', 'cat-6'],
    description: 'B2B architectural lighting, modular kitchen fittings, and bespoke hotel/home furniture wholesaler.',
    logoInitials: 'MB',
  },
  {
    id: 'store-c',
    sellerId: 'SELLER_003',
    name: 'Merchant C – Tiruppur Textiles & Services',
    city: 'Tiruppur',
    state: 'Tamil Nadu',
    businessType: 'Manufacturer',
    isVerified: true,
    rating: 4.9,
    reviewCount: 215,
    designCountLabel: '75+ Designs',
    minOrderAmount: 25000,
    maxCapacity: '50,000 Pieces / Month',
    categories: ['cat-7', 'cat-8', 'cat-9'],
    description: 'Direct garment manufacturer + certified civil engineering & maintenance partner network.',
    logoInitials: 'MC',
  },
];

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: 'prod-1',
    sellerId: 'SELLER_001',
    storeId: 'store-a',
    storeName: 'Merchant A – Hasrat Infra & Materials',
    storeCity: 'Lucknow',
    categoryId: 'cat-9',
    title: 'OPC 53 Grade Bulk Cement (50 Kg Bags)',
    unit: 'bag',
    price: 385,
    moq: 100,
    minOrderAmount: 38500,
    gstPercent: 28,
    imageUrl: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=600&q=80',
    isFeatured: true,
    rating: 4.8,
    attributes: {
      specs: '53 Grade OPC • IS 12269 Certified',
    },
    bulkTiers: [
      { minQty: 100, price: 385 },
      { minQty: 500, price: 368 },
      { minQty: 2000, price: 350 },
    ],
    description: 'High-strength OPC 53 grade cement for commercial slabs, columns, and residential construction.',
  },
  {
    id: 'prod-2',
    sellerId: 'SELLER_002',
    storeId: 'store-b',
    storeName: 'Merchant B – Royal Living & Lighting',
    storeCity: 'Delhi',
    categoryId: 'cat-5',
    title: 'Warm Brass Pendant Chandelier Set (Commercial Lot)',
    unit: 'set',
    price: 4500,
    moq: 10,
    minOrderAmount: 45000,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&q=80',
    isFeatured: true,
    rating: 4.7,
    attributes: {
      colors: ['Antique Brass', 'Matte Black', 'Brushed Gold'],
      specs: 'LED 3000K • 2-Year Warranty',
    },
    bulkTiers: [
      { minQty: 10, price: 4500 },
      { minQty: 50, price: 4100 },
    ],
    description: 'Designer warm pendant lighting ideal for villas, showrooms, restaurants, and turnkey interior projects.',
  },
  {
    id: 'prod-3',
    sellerId: 'SELLER_002',
    storeId: 'store-b',
    storeName: 'Merchant B – Royal Living & Lighting',
    storeCity: 'Delhi',
    categoryId: 'cat-3',
    title: 'Turnkey Villa Interior Design & Execution',
    unit: 'sq.ft',
    price: 1450,
    moq: 500,
    minOrderAmount: 100000,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80',
    isService: true,
    isFeatured: true,
    rating: 4.9,
    attributes: {
      specs: '3D Renders + Civil + Modular + Lighting',
    },
    bulkTiers: [
      { minQty: 500, price: 1450 },
      { minQty: 2000, price: 1290 },
    ],
    description: 'Complete end-to-end interior contracting with dedicated site engineer and transparent BOQ.',
  },
  {
    id: 'prod-4',
    sellerId: 'SELLER_003',
    storeId: 'store-c',
    storeName: 'Merchant C – Tiruppur Textiles & Services',
    storeCity: 'Tiruppur',
    categoryId: 'cat-9',
    title: 'Design A-101 – Wholesale Cotton Kurti Lot',
    unit: 'piece',
    price: 250,
    moq: 100,
    minOrderAmount: 25000,
    gstPercent: 5,
    imageUrl: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80',
    isFeatured: true,
    rating: 4.9,
    attributes: {
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Crimson', 'Ivory', 'Mustard', 'Teal', 'Navy'],
      specs: '100% Combed Cotton • 5 Colours',
    },
    bulkTiers: [
      { minQty: 100, price: 250 },
      { minQty: 500, price: 225 },
      { minQty: 2000, price: 205 },
    ],
    description: 'Direct factory lot of Design A-101 Kurti with 5 colourways and S-XL size ratio.',
  },
  {
    id: 'prod-5',
    sellerId: 'SELLER_001',
    storeId: 'store-a',
    storeName: 'Merchant A – Hasrat Infra & Materials',
    storeCity: 'Lucknow',
    categoryId: 'cat-6',
    title: 'Modular L-Shape Kitchen & Granite Countertop',
    unit: 'unit',
    price: 125000,
    moq: 1,
    minOrderAmount: 100000,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
    isFeatured: false,
    rating: 4.6,
    attributes: {
      colors: ['Walnut Oak', 'Matte Ivory', 'Charcoal'],
      specs: 'BWP Marine Ply + Hettich Soft-Close',
    },
    bulkTiers: [{ minQty: 1, price: 125000 }],
    description: 'Pre-engineered modular kitchen package with installation in Lucknow & nearby regions.',
  },
  {
    id: 'prod-6',
    sellerId: 'SELLER_001',
    storeId: 'store-a',
    storeName: 'Merchant A – Hasrat Infra & Materials',
    storeCity: 'Lucknow',
    categoryId: 'cat-1',
    title: 'LDA Approved Residential Plot – Gomti Nagar Ext.',
    unit: 'sq.ft',
    price: 4200,
    moq: 1000,
    minOrderAmount: 100000,
    gstPercent: 0,
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
    isService: true,
    rating: 4.8,
    attributes: {
      specs: 'Corner Plot • 40ft Wide Road • Ready Registry',
    },
    bulkTiers: [{ minQty: 1000, price: 4200 }],
    description: 'Verified RERA & LDA approved residential and commercial plots with clear title documentation.',
  },
  {
    id: 'prod-7',
    sellerId: 'SELLER_001',
    storeId: 'store-a',
    storeName: 'Merchant A – Hasrat Infra & Materials',
    storeCity: 'Lucknow',
    categoryId: 'cat-2',
    title: 'Turnkey RCC Grey Structure Civil Construction',
    unit: 'sq.ft',
    price: 1150,
    moq: 1000,
    minOrderAmount: 100000,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80',
    isService: true,
    rating: 4.9,
    attributes: {
      specs: 'RCC M25 + Fe550D Steel + Brick Masonry',
    },
    bulkTiers: [
      { minQty: 1000, price: 1150 },
      { minQty: 5000, price: 1050 },
    ],
    description: 'Complete civil construction contract with structural drawings, daily site supervision & quality checks.',
  },
  {
    id: 'prod-8',
    sellerId: 'SELLER_002',
    storeId: 'store-b',
    storeName: 'Merchant B – Royal Living & Lighting',
    storeCity: 'Delhi',
    categoryId: 'cat-4',
    title: 'Teakwood 6-Seater Sofa & Centre Table Set',
    unit: 'set',
    price: 48000,
    moq: 2,
    minOrderAmount: 96000,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    rating: 4.7,
    attributes: {
      colors: ['Tan Leatherette', 'Ivory Bouclé', 'Charcoal'],
      specs: 'Seasoned Burma Teak • 5-Year Warranty',
    },
    bulkTiers: [
      { minQty: 2, price: 48000 },
      { minQty: 10, price: 43500 },
    ],
    description: 'Handcrafted solid teakwood living room sofa set for residences, lounges, and hospitality projects.',
  },
  {
    id: 'prod-9',
    sellerId: 'SELLER_003',
    storeId: 'store-c',
    storeName: 'Merchant C – Tiruppur Textiles & Services',
    storeCity: 'Lucknow',
    categoryId: 'cat-7',
    title: 'Architect & Structural Engineer Site Consultation',
    unit: 'visit',
    price: 4999,
    moq: 1,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
    isService: true,
    rating: 4.9,
    attributes: {
      specs: '2D Floor Plan + 3D Elevation + BOQ Estimate',
    },
    bulkTiers: [{ minQty: 1, price: 4999 }],
    description: 'Certified architect and structural engineer visit with complete Vastu-compliant layout & cost estimate.',
  },
  {
    id: 'prod-10',
    sellerId: 'SELLER_003',
    storeId: 'store-c',
    storeName: 'Merchant C – Tiruppur Textiles & Services',
    storeCity: 'Lucknow',
    categoryId: 'cat-8',
    title: 'Annual Home & Commercial Maintenance Package',
    unit: 'plan',
    price: 9999,
    moq: 1,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c6464c6951d5?w=600&q=80',
    isService: true,
    rating: 4.8,
    attributes: {
      specs: 'Plumbing + Electrical + Waterproofing + AC',
    },
    bulkTiers: [{ minQty: 1, price: 9999 }],
    description: '12-month priority repair & maintenance plan with 4-hour SLA technician dispatch.',
  },
  {
    id: 'prod-11',
    sellerId: 'SELLER_001',
    storeId: 'store-a',
    storeName: 'Merchant A – Hasrat Infra & Materials',
    storeCity: 'Lucknow',
    categoryId: 'cat-1',
    title: 'Commercial Corner Showroom Plot – Shaheed Path',
    unit: 'sq.ft',
    price: 6800,
    moq: 1500,
    minOrderAmount: 200000,
    gstPercent: 0,
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80',
    rating: 4.9,
    attributes: { specs: 'Commercial Zone • Main Highway Frontage' },
    bulkTiers: [{ minQty: 1500, price: 6800 }],
    description: 'Prime commercial land parcel ideal for showrooms, offices, and retail complexes.',
  },
  {
    id: 'prod-12',
    sellerId: 'SELLER_001',
    storeId: 'store-a',
    storeName: 'Merchant A – Hasrat Infra & Materials',
    storeCity: 'Lucknow',
    categoryId: 'cat-2',
    title: 'Pre-Engineered Steel Shed & Boundary Wall Package',
    unit: 'sq.ft',
    price: 780,
    moq: 2000,
    minOrderAmount: 150000,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80',
    rating: 4.7,
    attributes: { specs: 'Heavy Gauge PEB + Civil Foundation' },
    bulkTiers: [{ minQty: 2000, price: 780 }],
    description: 'Industrial warehouse & factory shed construction with full civil foundation.',
  },
  {
    id: 'prod-13',
    sellerId: 'SELLER_002',
    storeId: 'store-b',
    storeName: 'Merchant B – Royal Living & Lighting',
    storeCity: 'Delhi',
    categoryId: 'cat-3',
    title: 'Acoustic Wall Panel & False Ceiling Gypsum Kit',
    unit: 'sq.ft',
    price: 165,
    moq: 500,
    minOrderAmount: 82500,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80',
    rating: 4.8,
    attributes: { colors: ['Warm Walnut', 'Charcoal Oak', 'Ivory'], specs: 'Fire-Retardant • Acoustic Grade' },
    bulkTiers: [{ minQty: 500, price: 165 }, { minQty: 2000, price: 148 }],
    description: 'Ready-to-install fluted wall panels and Saint-Gobain gypsum ceiling material lot.',
  },
  {
    id: 'prod-14',
    sellerId: 'SELLER_002',
    storeId: 'store-b',
    storeName: 'Merchant B – Royal Living & Lighting',
    storeCity: 'Delhi',
    categoryId: 'cat-4',
    title: 'Executive Office Workstation & Ergonomic Chair Lot',
    unit: 'set',
    price: 14500,
    moq: 10,
    minOrderAmount: 145000,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80',
    rating: 4.8,
    attributes: { colors: ['Matte Black', 'White Oak'], specs: 'Modular Desk + Mesh Chair' },
    bulkTiers: [{ minQty: 10, price: 14500 }, { minQty: 50, price: 13200 }],
    description: 'Bulk corporate workstation & ergonomic chair packages for offices and co-working spaces.',
  },
  {
    id: 'prod-15',
    sellerId: 'SELLER_002',
    storeId: 'store-b',
    storeName: 'Merchant B – Royal Living & Lighting',
    storeCity: 'Delhi',
    categoryId: 'cat-5',
    title: 'Modular Touch Switchboard & Copper Wiring Bundle',
    unit: 'box',
    price: 3200,
    moq: 25,
    minOrderAmount: 80000,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80',
    rating: 4.7,
    attributes: { colors: ['Glass White', 'Graphite Black'], specs: 'FR-LSH Copper • ISI Marked' },
    bulkTiers: [{ minQty: 25, price: 3200 }, { minQty: 100, price: 2950 }],
    description: 'Smart Wi-Fi touch switchboards with Havells/Polycab grade flame-retardant wiring.',
  },
  {
    id: 'prod-16',
    sellerId: 'SELLER_001',
    storeId: 'store-a',
    storeName: 'Merchant A – Hasrat Infra & Materials',
    storeCity: 'Lucknow',
    categoryId: 'cat-6',
    title: 'Jaquar-Grade Sanitaryware & Rain Shower Combo',
    unit: 'set',
    price: 18500,
    moq: 5,
    minOrderAmount: 92500,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80',
    rating: 4.8,
    attributes: { colors: ['Chrome', 'Matte Black', 'Brushed Gold'], specs: '10-Year Cartridge Warranty' },
    bulkTiers: [{ minQty: 5, price: 18500 }, { minQty: 20, price: 16800 }],
    description: 'Complete bathroom fittings set with concealed cistern, diverter, and rain shower.',
  },
  {
    id: 'prod-17',
    sellerId: 'SELLER_003',
    storeId: 'store-c',
    storeName: 'Merchant C – Tiruppur Textiles & Services',
    storeCity: 'Lucknow',
    categoryId: 'cat-7',
    title: 'Turnkey MEP & Electrical Load Audit Consulting',
    unit: 'project',
    price: 15000,
    moq: 1,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80',
    isService: true,
    rating: 4.9,
    attributes: { specs: 'AutoCAD MEP Layouts + Load Sheet' },
    bulkTiers: [{ minQty: 1, price: 15000 }],
    description: 'Licensed MEP engineering drawings for commercial buildings, villas, and hospitals.',
  },
  {
    id: 'prod-18',
    sellerId: 'SELLER_003',
    storeId: 'store-c',
    storeName: 'Merchant C – Tiruppur Textiles & Services',
    storeCity: 'Lucknow',
    categoryId: 'cat-8',
    title: 'Terrace Waterproofing & Exterior Repainting Service',
    unit: 'sq.ft',
    price: 45,
    moq: 1000,
    minOrderAmount: 45000,
    gstPercent: 18,
    imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&q=80',
    isService: true,
    rating: 4.8,
    attributes: { specs: 'Dr. Fixit 7-Layer Coat + 5-Yr Warranty' },
    bulkTiers: [{ minQty: 1000, price: 45 }, { minQty: 5000, price: 39 }],
    description: 'Chemical waterproofing & weatherproof exterior painting with mechanized scaffolding.',
  },
  {
    id: 'prod-19',
    sellerId: 'SELLER_003',
    storeId: 'store-c',
    storeName: 'Hasrat Health & Polyclinic Network',
    storeCity: 'Lucknow',
    categoryId: 'cat-doctors',
    title: 'Dr. Aarav Verma (MD Medicine) – Priority Slot Booking',
    unit: 'visit',
    price: 500,
    moq: 1,
    gstPercent: 0,
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80',
    isService: true,
    rating: 4.9,
    attributes: { specs: 'No-Queue Token • 15+ Years Exp • Gomti Nagar' },
    bulkTiers: [{ minQty: 1, price: 500 }],
    description: 'Direct clinic appointment with zero waiting queue and digital prescription.',
  },
  {
    id: 'prod-20',
    sellerId: 'SELLER_003',
    storeId: 'store-c',
    storeName: 'Hasrat Health & Polyclinic Network',
    storeCity: 'Lucknow',
    categoryId: 'cat-doctors',
    title: 'Complete Dental & Root Canal Consultation Package',
    unit: 'session',
    price: 799,
    moq: 1,
    gstPercent: 0,
    imageUrl: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80',
    isService: true,
    rating: 4.8,
    attributes: { specs: 'Digital X-Ray + Specialist Consultation' },
    bulkTiers: [{ minQty: 1, price: 799 }],
    description: 'Verified multi-specialty dental clinic booking with transparent treatment pricing.',
  },
];

export const INITIAL_PARENT_ORDERS: DemoParentOrder[] = [
  {
    id: 'po-1',
    orderNumber: 'HDG-2026-1001',
    createdAt: '07 Dec 2026, 04:15 PM',
    grandTotal: 1000000,
    classification: 'mega_bulk',
    vendorOrders: [
      {
        id: 'vo-a001',
        vendorOrderNumber: '#A001',
        sellerId: 'SELLER_001',
        storeName: 'Merchant A – Hasrat Infra & Materials',
        storeCity: 'Lucknow',
        itemsSummary: '10 Designs • Construction & Civil Bulk Lot',
        itemCount: 10,
        subtotal: 169492,
        gstAmount: 30508,
        total: 200000,
        status: 'dispatched',
        invoiceNumber: 'INV-A001-2026',
        trackingId: 'TRK-HDG-88412',
        carrier: 'Hasrat Logistics Express',
      },
      {
        id: 'vo-b001',
        vendorOrderNumber: '#B001',
        sellerId: 'SELLER_002',
        storeName: 'Merchant B – Royal Living & Lighting',
        storeCity: 'Delhi',
        itemsSummary: '5 Designs • Architectural Lighting & Decor',
        itemCount: 5,
        subtotal: 254237,
        gstAmount: 45763,
        total: 300000,
        status: 'packed',
        invoiceNumber: 'INV-B001-2026',
        trackingId: 'Pending Pickup',
        carrier: 'Delhivery B2B Freight',
      },
      {
        id: 'vo-c001',
        vendorOrderNumber: '#C001',
        sellerId: 'SELLER_003',
        storeName: 'Merchant C – Tiruppur Textiles & Services',
        storeCity: 'Tiruppur',
        itemsSummary: '8 Designs • Design A-101 Wholesale Lot',
        itemCount: 8,
        subtotal: 476190,
        gstAmount: 23810,
        total: 500000,
        status: 'processing',
        invoiceNumber: 'INV-C001-2026',
      },
    ],
  },
];

export const INITIAL_RFQS: DemoRfq[] = [
  {
    id: 'rfq-1',
    rfqNumber: 'RFQ-2026-409',
    productTitle: 'OPC 53 Grade Bulk Cement (50 Kg Bags)',
    storeName: 'Merchant A – Hasrat Infra & Materials',
    buyerName: 'Aditya Constructions',
    requestedQty: 1200,
    unit: 'bags',
    variantSummary: '53 Grade OPC • Delivery to Gomti Nagar, Lucknow',
    deliveryCity: 'Lucknow',
    targetPrice: 360,
    status: 'quoted',
    createdAt: '07 Dec 2026',
    quotation: {
      quotationNumber: 'QT-2026-881',
      unitPrice: 362,
      discount: 6400,
      gstAmount: 120000,
      packagingCharges: 2500,
      transportCharges: 14500,
      totalAmount: 565000,
      deliveryDays: 3,
      paymentTerms: '30% Advance, 70% on Delivery',
      validUntil: '14 Dec 2026',
    },
  },
  {
    id: 'rfq-2',
    rfqNumber: 'RFQ-2026-412',
    productTitle: 'Design A-101 – Wholesale Cotton Kurti Lot',
    storeName: 'Merchant C – Tiruppur Textiles & Services',
    buyerName: 'Hasrat Retail Mart',
    requestedQty: 500,
    unit: 'pieces',
    variantSummary: 'Sizes: S, M, L, XL • 5 Colours',
    deliveryCity: 'Lucknow',
    targetPrice: 220,
    status: 'submitted',
    createdAt: '07 Dec 2026',
  },
];

export const INITIAL_CHATS: DemoChatThread[] = [
  {
    id: 'chat-1',
    partnerName: 'Merchant A – Hasrat Infra',
    roleLabel: 'Verified Seller',
    unread: 1,
    lastMessage: 'Dispatch truck #UP32-HT-4410 has left Transport Nagar.',
    time: '4:20 PM',
    messages: [
      { id: 'm1', sender: 'them', text: 'Hello Aditya! Your 200 bags OPC 53 order is confirmed.', time: '3:50 PM' },
      { id: 'm2', sender: 'me', text: 'Great, please share vehicle number when dispatched.', time: '4:05 PM' },
      { id: 'm3', sender: 'them', text: 'Dispatch truck #UP32-HT-4410 has left Transport Nagar.', time: '4:20 PM' },
    ],
  },
  {
    id: 'chat-2',
    partnerName: 'Hasrat Complaint & Support',
    roleLabel: '24×7 Helpdesk',
    unread: 1,
    lastMessage: 'Your B2B credit limit & EMI pre-approval is active.',
    time: '2:10 PM',
    messages: [
      { id: 'm1', sender: 'them', text: 'Welcome to Hasrat Development Group Support! How can we help?', time: '2:00 PM' },
      { id: 'm2', sender: 'them', text: 'Your B2B credit limit & EMI pre-approval is active.', time: '2:10 PM' },
    ],
  },
];

export const INITIAL_ADDRESSES: DemoAddress[] = [
  {
    id: 'addr-1',
    label: 'Primary Site / Home',
    recipient: 'Aditya Sharma',
    phone: '+91 98765 43210',
    line: '4/112, Vibhuti Khand, Gomti Nagar',
    city: 'Lucknow, UP - 226010',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Commercial Warehouse',
    recipient: 'Hasrat Project Site #2',
    phone: '+91 98765 43210',
    line: 'Plot 18, Transport Nagar Phase II',
    city: 'Lucknow, UP - 226012',
    isDefault: false,
  },
];
