export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const DOCTOR_FLOW_STEPS = [
  {
    step: '01',
    title: 'Choose Your City',
    detail: 'Pick from Lucknow, Delhi NCR, Kanpur, or Varanasi to see hospitals near you.',
  },
  {
    step: '02',
    title: 'Pick Hospital & Address',
    detail:
      'View full street address, landmark, ratings, timings, and whether the hospital is Open or Closed Today.',
  },
  {
    step: '03',
    title: 'Check Doctor Availability',
    detail:
      'See specialty, degree, experience, consultation fee, OPD timings, and remaining slots before booking.',
  },
  {
    step: '04',
    title: 'Confirm & Get Queue Token',
    detail:
      'Enter patient name, phone, full address & visit type (First Visit or Follow-up). Your token is assigned shortly after confirmation.',
  },
] as const;

export const DOCTOR_SPECIALTIES = [
  'General Physician',
  'Gynecologist',
  'Cardiologist',
  'Dental Surgeon',
  'Orthopedics (Bone & Joint)',
  'Child Specialist (Pediatrics)',
  'Skin & Hair (Dermatology)',
  'ENT Specialist',
  'Eye Surgeon',
  'Diabetologist',
] as const;

export const DOCTOR_LIVE_STATUSES = [
  {
    label: 'Available',
    note: 'Instant booking open with live remaining slot count shown (e.g. 11 Slots Available Today).',
  },
  {
    label: 'Limited Slots',
    note: 'Alerts patients immediately when only 2–3 appointments remain so they can confirm quickly.',
  },
  {
    label: 'Booking Full',
    note: 'Blocks extra bookings cleanly and displays the exact next available day and timing.',
  },
  {
    label: 'Closed Today',
    note: 'Clearly marks weekly off or hospital maintenance days so users never make a wasted trip.',
  },
  {
    label: 'On Leave',
    note: 'Shows leave status in advance along with the date the doctor returns to OPD.',
  },
] as const;

export const DOCTOR_SAMPLE_HOSPITALS = [
  {
    city: 'Lucknow',
    name: 'Hasrat Medicity Super Specialty Hospital',
    area: 'Vibhuti Khand, Gomti Nagar • Near High Court Gate 2',
    detail: 'Multiple specialists • Consultation fee shown clearly in app • Timings 09:00 AM – 08:30 PM',
  },
  {
    city: 'Delhi NCR',
    name: 'Hasrat Care Multi-Specialty Clinic',
    area: 'South Extension Part II • Near Metro Gate 2',
    detail: 'General Medicine & ENT • Live slot count & fee visible • Timings 09:00 AM – 08:00 PM',
  },
  {
    city: 'Kanpur & Varanasi',
    name: 'Ganges Lifeline & Kashi Health Polyclinic',
    area: 'Civil Lines (Kanpur) & Lanka Road near BHU Gate (Varanasi)',
    detail: 'Physicians, Diabetologists & Gynecologists • Instant booking available',
  },
] as const;

export const PROPERTY_TYPES = [
  {
    type: 'Plots',
    priceRange: 'Residential Plots',
    area: 'Gated Townships',
    detail: 'LDA-approved gated corner residential plots with 40ft wide RCC roads and immediate registry.',
  },
  {
    type: 'Apartments',
    priceRange: 'Smart Apartments',
    area: '2 & 3 BHK Flats',
    detail: 'Ready-to-move smart flats near metro stations and city hubs with clubhouse, gym & covered parking.',
  },
  {
    type: 'Villas',
    priceRange: 'Luxury Villas',
    area: '4 BHK Duplex & Floors',
    detail: 'Architectural duplex villas and builder floors with private lawn, terrace, smart locks & EV charging.',
  },
  {
    type: 'Commercial',
    priceRange: 'Commercial Spaces',
    area: 'Showrooms & Offices',
    detail: 'High-footfall main-road glass-front showrooms ideal for banks, clinics, retail brands & offices.',
  },
] as const;

export const PROPERTY_SAMPLE_LISTINGS = [
  {
    title: 'Hasrat Green Meadows – Corner Plot',
    location: 'Gomti Nagar Ext., Lucknow (Near Ekana Stadium)',
    price: 'Immediate Registry',
    meta: 'Corner Plot • 40ft Wide Road • Gated Township',
  },
  {
    title: 'Royal Crest – 3 BHK Sky Apartment',
    location: 'Vibhuti Khand, Lucknow',
    price: 'Ready to Move',
    meta: 'East Facing • Clubhouse & Covered Parking',
  },
  {
    title: 'The Grand Atrium – 4 BHK Duplex Villa',
    location: 'Amar Shaheed Path, Lucknow',
    price: 'Possession Dec 2027',
    meta: 'Private Lawn • Smart Locks • EV Charging',
  },
  {
    title: 'Apex Residency – 2 BHK Smart Flat',
    location: 'Sector 62, Noida (Delhi NCR)',
    price: 'Ready to Move',
    meta: '200m to Metro • Park Facing • Verified Listing',
  },
] as const;

export const SITE_VISIT_MODES = [
  {
    title: 'In-Person Site Visit',
    detail: 'Choose your preferred date & time slot and visit the location directly with our Relationship Manager.',
  },
  {
    title: 'Cab Pickup Requested',
    detail: 'Need transport? Request a convenient pickup from your address directly inside the visit booking form.',
  },
  {
    title: 'Live Video Tour',
    detail: 'Living in another city? Inspect the plot, flat, or villa live over video before traveling.',
  },
] as const;

export const CONTRACTOR_ROLES = [
  {
    title: 'Civil Contractors (Thekedaar)',
    rate: 'Get Custom Quote',
    sub: 'Grey Structure • 16+ Yrs Avg Exp',
    detail:
      'RCC frame structure, brick masonry, foundation work, waterproofing, and daily material & curing quality tracking for bungalows and commercial builds.',
    tags: ['RCC Frame', 'Masonry', 'Waterproofing', 'Foundation'],
  },
  {
    title: 'Interior Designers',
    rate: 'Get Custom Quote',
    sub: 'End-to-End Interiors • 45-Day Execution',
    detail:
      '3D walkthroughs, modular kitchens, false ceilings & warm lighting, custom wardrobes, and transparent bill of quantities (BOQ) for homes and showrooms.',
    tags: ['3D Walkthrough', 'Modular Kitchen', 'False Ceiling', 'Custom Furniture'],
  },
  {
    title: 'Turnkey Builders',
    rate: 'Get Custom Quote',
    sub: 'With Material • Plot to Possession',
    detail:
      'Complete construction from soil test and map approval through electrical, plumbing, flooring, and painting using trusted branded materials.',
    tags: ['Plot to Possession', 'Map Plan', 'Plumbing & Electrical', 'Branded Material'],
  },
] as const;

export const QUOTE_FLOW_STEPS = [
  { num: '1', label: 'Browse past work, ratings, experience & per-sq.ft rate' },
  { num: '2', label: 'Tap "Get Quotes" (no confusing cart or checkout steps)' },
  { num: '3', label: 'Enter Name, Phone, Approx. SQ.ft & Project Type' },
  { num: '4', label: 'Get confirmation & site discussion scheduled directly' },
] as const;

export const WHOLESALE_HUBS = [
  {
    hub: 'Surat',
    shop: 'Shree Laxmi Saree Mills',
    owner: 'Ramesh Agarwal',
    type: 'Manufacturer',
    category: 'Sarees',
    moq: 'Bulk Lots Available',
    price: 'Factory Direct',
    example: 'Available for direct MOQ purchase or custom quotation (RFQ) inside the app.',
    detail: 'Box-packed wedding silk & daily-wear georgette wholesale bundles directly from Ring Road Textile Market.',
  },
  {
    hub: 'Delhi',
    shop: 'Royal Mens Wear & Denim Factory',
    owner: 'Imran Qureshi',
    type: 'Manufacturer',
    category: 'Mens Wear',
    moq: 'Bulk Lots Available',
    price: 'Factory Direct',
    example: 'Direct contact, GST-ready invoicing & wholesale quotations available in app.',
    detail: 'M to XXL 100% cotton shirts & heavy lycra stretchable denim straight from Tank Road, Karol Bagh.',
  },
  {
    hub: 'Tiruppur',
    shop: 'Tiruppur Womens Kurti & Suit House',
    owner: 'Suresh Nair',
    type: 'Manufacturer',
    category: 'Womens Wear',
    moq: 'Bulk Lots Available',
    price: 'Factory Direct',
    example: 'Assorted sizes & colours — place MOQ orders or request a custom quote in app.',
    detail: 'S to XL assorted kurtis (5 colours) & 3-piece festive embroidered suit sets at direct factory rates.',
  },
  {
    hub: 'Agra',
    shop: 'Agra Footwear & Shoes Wholesale',
    owner: 'Deepak Bansal',
    type: 'Wholesale Dealer',
    category: 'Footwear & Shoes',
    moq: 'Carton Orders',
    price: 'Factory Direct',
    example: 'Full size-set retail cartons with direct dealer contact & transparent GST in app.',
    detail: 'Sizes 6–10 lightweight EVA sports running shoes & leather formal loafers packed in retail cartons.',
  },
] as const;

export const ALL_BUSINESS_CATEGORIES = [
  {
    id: 'hospital-doctor',
    title: 'Hospital & Doctors',
    tag: 'Healthcare',
    detail: 'No-queue OPD token booking, verified specialists, live slot counts & clinic timings.',
    href: '#doctors',
    poster: '/images/franchise/hospital-doctor.jpg',
  },
  {
    id: 'property',
    title: 'Property & Real Estate',
    tag: 'Real Estate',
    detail: 'RERA-verified plots, apartments, villas & commercial spaces with guided site visits.',
    href: '#property',
    poster: '/images/franchise/property-real-estate.jpg',
  },
  {
    id: 'hotels',
    title: 'Hotels & Stays',
    tag: 'Hospitality',
    detail: 'Partner hotels & guest houses operating under trusted Doodera co-branding with instant bookings.',
    href: '#brand-partner',
    poster: '/images/franchise/hotel-resort.jpg',
  },
  {
    id: 'interior-designer',
    title: 'Interior & Designers',
    tag: 'Design Studio',
    detail: '3D walkthroughs, modular kitchens, false ceilings & complete home or showroom interiors.',
    href: '#contractors',
    poster: '/images/franchise/interior-construction.jpg',
  },
  {
    id: 'civil-engineer-contractor',
    title: 'Civil Engineers & Contractors',
    tag: 'Construction',
    detail: 'Structural engineers, thekedaars & turnkey builders with transparent per-sq.ft quotes.',
    href: '#contractors',
    poster: '/images/franchise/civil-contractors.jpg',
  },
  {
    id: 'dress-fashion-manufacturer',
    title: 'Dress & Fashion Manufacturers',
    tag: 'Wholesale Apparel',
    detail: 'Direct factory sarees, menswear, denim, kurtis & footwear at genuine thok rates.',
    href: '#wholesale',
    poster: '/images/franchise/fashion-hub.jpg',
  },
  {
    id: 'hardware-manufacturer',
    title: 'Wholesale Hardware Manufacturers',
    tag: 'Hardware & Tools',
    detail: 'Sanitary fittings, door hardware, fasteners, electricals & bulk construction supplies.',
    href: '#brand-partner',
    poster: '/images/franchise/wholesale-hardware.jpg',
  },
  {
    id: 'beautician',
    title: 'Beauticians & Salons',
    tag: 'Beauty & Wellness',
    detail: 'Bridal makeup, skincare, hair styling & verified local salon slot bookings.',
    href: '#brand-partner',
    poster: '/images/franchise/beauty-salon.jpg',
  },
  {
    id: 'tailor-boutique',
    title: 'Tailors & Boutiques',
    tag: 'Custom Fashion',
    detail: 'Designer stitching, bridal lehengas, bespoke ethnic wear & doorstep fitting orders.',
    href: '#brand-partner',
    poster: '/images/franchise/boutique-tailor.jpg',
  },
  {
    id: 'retail-counter',
    title: 'Retail Counters & Sellers',
    tag: 'Local Retail',
    detail: 'Neighborhood shops, showrooms & multi-category counters selling directly on Doodera.',
    href: '#brand-partner',
    poster: '/images/franchise/retail-counter.jpg',
  },
  {
    id: 'furniture-decor',
    title: 'Furniture & Home Decor',
    tag: 'Living & Craft',
    detail: 'Solid wood beds, sofas, dining sets, office furniture & curated home decor.',
    href: '#brand-partner',
    poster: '/images/franchise/furniture-decor.jpg',
  },
  {
    id: 'perfume-water',
    title: 'Perfume, Water Supplies & Essentials',
    tag: 'Fragrance & Daily Supply',
    detail: 'Luxury perfumes, attars, packaged drinking water & daily supplies sold under Doodera branding.',
    href: '#brand-partner',
    poster: '/images/franchise/perfume-water.jpg',
  },
] as const;

export const BRAND_PARTNER_EXAMPLES = [
  {
    sector: 'Mineral Water & Perfume',
    headline: 'Sell Pure Mineral Water & Perfume Under Doodera Branding',
    desc: 'Packaged mineral water plants and perfume houses can label & distribute 500ml water bottles and luxury fragrances under the trusted Doodera identity while Doodera drives retail and bulk orders.',
    badge: 'White-Label & Co-Brand',
    poster: '/images/products/water-bottle-full.jpg',
  },
  {
    sector: 'Hotels & Guest Stays',
    headline: 'Co-Branded Partner Identity for Hotels',
    desc: 'Independent hotels and guest houses adopt Doodera branding at the front desk to build instant guest trust and receive continuous room bookings.',
    badge: 'Hospitality Partner',
    poster: '/images/franchise/hotel-resort.jpg',
  },
  {
    sector: 'Hardware, Furniture & Retail Counters',
    headline: 'Turn Local Counters into Branded Outlets',
    desc: 'Hardware manufacturers, furniture showrooms, beauticians, tailors & boutiques display the Doodera Verified Partner seal to win instant buyer trust and steady leads.',
    badge: 'Sales & Lead Engine',
    poster: '/images/franchise/wholesale-hardware.jpg',
  },
] as const;

export const BRAND_PARTNER_STEPS = [
  {
    step: '01',
    title: 'List Your Business or Product',
    detail: 'Join as a Manufacturer, Water/Oil Supplier, Hotel, Contractor, Salon, Boutique, Furniture Store, or Retail Counter.',
  },
  {
    step: '02',
    title: 'Adopt the Doodera Identity',
    detail: 'Use Doodera co-branding on your product packaging, shop counter, or hotel facade so buyers trust your quality immediately.',
  },
  {
    step: '03',
    title: 'Receive Orders & Guaranteed Sales',
    detail: 'Doodera promotes your listing inside the app and routes direct customer bookings, retail orders, and bulk RFQs straight to you.',
  },
] as const;

export const SELLABLE_ICON_PRODUCTS = [
  { id: 'perfume', name: 'Perfume', sub: 'Luxury Fragrance', tag: 'Doodera Brand', image: '/images/products/perfume.jpg' },
  { id: 'water-bottles', name: 'Mineral Water', sub: '500ml Pure Water Bottle', tag: 'Doodera Brand', image: '/images/products/water-bottle.jpg' },
  { id: 'silk-sarees', name: 'Silk Sarees', sub: 'Surat Zari Silk', tag: 'Factory Rate', image: '/images/products/silk-sarees.jpg' },
  { id: 'mens-shirts', name: 'Mens Shirts', sub: 'Pure Cotton', tag: 'Wholesale Lot', image: '/images/products/mens-shirts.jpg' },
  { id: 'denim-jeans', name: 'Denim Jeans', sub: 'Stretch Denim', tag: 'MOQ Ready', image: '/images/products/denim-jeans.jpg' },
  { id: 'kurtis-suits', name: 'Kurtis & Suits', sub: 'Embroidered Sets', tag: 'Tiruppur Rate', image: '/images/products/kurtis-suits.jpg' },
  { id: 'sports-shoes', name: 'Sports Shoes', sub: 'Running & Casual', tag: 'Carton Deal', image: '/images/products/sports-shoes.jpg' },
  { id: 'door-hardware', name: 'Door Hardware', sub: 'Locks & Fittings', tag: 'Wholesale', image: '/images/products/door-hardware.jpg' },
  { id: 'sanitary-pipes', name: 'Pipes & Taps', sub: 'Bath & Plumbing', tag: 'Factory Rate', image: '/images/products/sanitary-pipes.jpg' },
  { id: 'wooden-sofa', name: 'Wooden Sofa', sub: 'Teak Wood Sets', tag: 'Showroom', image: '/images/products/wooden-sofa.jpg' },
  { id: 'modular-kitchen', name: 'Kitchen Units', sub: 'Custom Modular', tag: 'Custom Fit', image: '/images/products/modular-kitchen.jpg' },
  { id: 'beauty-kits', name: 'Beauty Kits', sub: 'Salon Cosmetics', tag: 'Verified', image: '/images/products/beauty-kits.jpg' },
  { id: 'bridal-wear', name: 'Bridal Wear', sub: 'Designer Lehenga', tag: 'Boutique', image: '/images/products/bridal-wear.jpg' },
  { id: 'led-lights', name: 'LED & Lights', sub: 'Ceiling & Panels', tag: 'Bulk Supply', image: '/images/products/led-lights.jpg' },
  { id: 'spices-fmcg', name: 'Spices & Atta', sub: 'Grocery & Staples', tag: 'Retail Counter', image: '/images/products/spices-fmcg.jpg' },
  { id: 'home-decor', name: 'Home Decor', sub: 'Vases & Lamps', tag: 'Direct Buy', image: '/images/products/home-decor.jpg' },
] as const;

export const APP_TABS = [
  {
    name: 'Home',
    desc: 'Pick your city and jump straight into Doctors & Clinics, Property & Real Estate, Contractors & Interior, or Shops & Manufacturers.',
  },
  {
    name: 'Bookings',
    desc: 'See all your real live appointments — filter effortlessly between Doctor OPDs, Property Site Visits, and Contractor Visits (no fake clutter).',
  },
  {
    name: 'Orders',
    desc: 'Track every wholesale MOQ purchase order and every custom quotation request submitted to manufacturers and dealers.',
  },
  {
    name: 'Chat',
    desc: 'Communicate directly for booking updates, quotation follow-ups, and service assistance without leaving the app.',
  },
  {
    name: 'Profile',
    desc: 'Save patient and delivery addresses, switch your default city, and manage your account smoothly in one place.',
  },
] as const;

export const TRUST_PILLARS = [
  {
    title: 'Zero Queue, Zero Guesswork',
    desc: 'Live hospital open/closed tags, doctor slot availability, and token assignment keep you informed before you step out.',
  },
  {
    title: 'Transparent Pricing & RERA Details',
    desc: 'See doctor fees, property price per sq.ft & RERA IDs, contractor per-sq.ft rates, and wholesale MOQ + GST upfront.',
  },
  {
    title: 'Direct Owner & Partner Access',
    desc: 'No layers of middlemen — connect straight with clinics, builders, Relationship Managers, contractors, and factory owners.',
  },
  {
    title: 'One Clean App for Everything',
    desc: 'Stop juggling four separate apps. Manage your health visits, home search, renovation quotes, and bulk buying from one profile.',
  },
] as const;

export const APP_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What is Doodera and which businesses & services are available inside the app?',
    answer:
      'Doodera is an all-in-one platform covering 12+ daily and business categories: Hospital & Doctors, Property & Real Estate, Hotels & Stays, Interior Designers, Civil Engineers & Contractors, Dress & Fashion Manufacturers, Wholesale Hardware Manufacturers, Beauticians & Salons, Tailors & Boutiques, Retail Counters & Sellers, Furniture & Home Decor, and Perfume & Water Supplies.',
  },
  {
    id: 'faq-9',
    category: 'Brand Partner',
    question: 'How does selling under the Doodera brand work for businesses?',
    answer:
      'Any manufacturer, water supply plant, perfume brand, hotel, hardware dealer, furniture showroom, salon, boutique, or retail counter can adopt Doodera branding on their storefront or products. Just like leading hospitality networks bring bookings to partner properties under one trusted brand, Doodera gives your business instant brand credibility and delivers direct customer bookings, retail orders, and bulk leads.',
  },
  {
    id: 'faq-2',
    category: 'Doctors',
    question: 'How does doctor booking and queue token assignment work?',
    answer:
      'First choose your city (Lucknow, Delhi NCR, Kanpur, or Varanasi), then select a hospital or clinic — you can see its exact address, landmark, timings, and Open/Closed status. Choose your doctor, enter the patient name, phone number, patient address, and visit type (First Visit or Follow-up), and confirm. Your booking shows immediately in the Bookings tab as "Confirmed • Token Pending", and updates once the clinic assigns your queue token number.',
  },
  {
    id: 'faq-3',
    category: 'Doctors',
    question: 'What happens if a doctor is Booking Full, Closed Today, or On Leave?',
    answer:
      'Every doctor displays their exact live status before you try to book: Available (with slot count), Limited Slots, Booking Full, Closed Today, or On Leave. When unavailable today, the app shows the next available day and timing so you never waste time traveling to a closed clinic.',
  },
  {
    id: 'faq-4',
    category: 'Property',
    question: 'Are the property listings verified, and how do site visits work?',
    answer:
      'Listings across Residential Plots, Apartments, Duplex Villas, and Commercial Showrooms show complete details including builder name, RERA ID, full address, facing direction, possession status, and price per sq.ft. To visit, pick your date, time slot, and preferred mode: In-Person Site Visit, Cab Pickup Requested, or Live Video Tour. A Relationship Manager (RM) is assigned and tracked directly in your Bookings tab.',
  },
  {
    id: 'faq-5',
    category: 'Contractors',
    question: 'How do I hire a Contractor or Interior Designer from Doodera?',
    answer:
      'Browse verified Civil Contractors (Thekedaar), Interior Designers, and Turnkey Builders with their years of experience, total projects completed, team size, transparent rate per sq.ft (grey structure, interior, or with-material turnkey), and past project photos. Tap "Get Quotes", enter your Name, Phone Number, approx. SQ.ft, and project type — no cart or complex checkout required.',
  },
  {
    id: 'faq-6',
    category: 'Wholesale',
    question: 'How does buying from Wholesale Shops & Manufacturers work?',
    answer:
      'Explore direct manufacturers and thok dealers from Surat (Sarees), Delhi (Mens Wear & Denim), Tiruppur (Womens Kurtis & Suits), and Agra (Footwear & Shoes). Each dealer displays their owner name, phone number, market address, MOQ (Minimum Order Quantity), per-unit price, and GST %. You can either place an instant MOQ purchase order or submit a custom Quotation (RFQ) request.',
  },
  {
    id: 'faq-7',
    category: 'Tracking',
    question: 'Where can I see all my bookings, site visits, orders, and quotations?',
    answer:
      'Open the "Bookings" tab to see your real Doctor OPD appointments, Property Site Visits, and Contractor Visits with quick filters. Open the "Orders" tab to track all wholesale MOQ orders and submitted quotation requests. Saved addresses and city preferences are inside your "Profile" tab.',
  },
  {
    id: 'faq-8',
    category: 'Download',
    question: 'Which cities are supported and how do I download the app?',
    answer:
      'Doctor clinics currently cover Lucknow, Delhi NCR, Kanpur, and Varanasi. Property listings cover major areas across Lucknow and Delhi NCR, while wholesale dealers ship nationwide from Surat, Delhi, Tiruppur, and Agra. Tap the "Download App" / "Get it on Google Play" button anywhere on this page to open the Android download modal.',
  },
];
