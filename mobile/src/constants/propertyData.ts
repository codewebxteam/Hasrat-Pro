export type PropertyType = 'Plot' | 'Apartment' | 'Villa' | 'Commercial';

export interface PropertyListing {
  id: string;
  title: string;
  propertyType: PropertyType;
  city: string;
  locality: string;
  fullAddress: string;
  builderName: string;
  reraId: string;
  priceLabel: string;
  priceNumeric: number;
  areaLabel: string;
  pricePerSqFt: string;
  possessionStatus: 'Ready to Move' | 'Possession Dec 2026' | 'New Launch' | 'Immediate Registry';
  facing: string;
  highlights: string[];
  amenities: string[];
  imageUrl: string;
  description: string;
}

export interface SiteVisitBooking {
  id: string;
  bookingRef: string;
  propertyId: string;
  propertyTitle: string;
  propertyType: PropertyType;
  city: string;
  fullAddress: string;
  priceLabel: string;
  visitorName: string;
  visitorPhone: string;
  visitorAddress: string;
  visitDate: string;
  timeSlot: string;
  visitMode: 'In-Person Site Visit' | 'Cab Pickup Requested' | 'Live Video Tour';
  status: 'Confirmed • RM Assigned';
  createdAt: string;
}

export const DEMO_PROPERTIES: PropertyListing[] = [
  {
    id: 'prop-1',
    title: 'Hasrat Green Meadows – Corner Residential Plot',
    propertyType: 'Plot',
    city: 'Lucknow',
    locality: 'Gomti Nagar Extension',
    fullAddress: 'Sector-6, Near Ekana Stadium, Gomti Nagar Ext., Lucknow - 226010',
    builderName: 'Hasrat Infra Developers',
    reraId: 'UPRERAPRJ448210',
    priceLabel: '₹75.6 Lakh',
    priceNumeric: 7560000,
    areaLabel: '1,800 sq.ft',
    pricePerSqFt: '₹4,200 / sq.ft',
    possessionStatus: 'Immediate Registry',
    facing: 'North-East Corner',
    highlights: ['40ft Wide RCC Road', 'LDA Approved', 'Gated Township'],
    amenities: ['24×7 Security', 'Central Park', 'Underground Power', 'Rainwater Harvesting'],
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=80',
    description:
      'Prime corner residential plot inside an LDA-approved gated community, 5 mins from Ekana International Cricket Stadium and Phoenix Palassio Mall.',
  },
  {
    id: 'prop-2',
    title: 'Royal Crest 3 BHK Luxury Sky Apartment',
    propertyType: 'Apartment',
    city: 'Lucknow',
    locality: 'Vibhuti Khand, Gomti Nagar',
    fullAddress: 'Tower B, Royal Crest Residency, Vibhuti Khand, Lucknow - 226010',
    builderName: 'Hasrat Urban Living',
    reraId: 'UPRERAPRJ512904',
    priceLabel: '₹1.18 Cr',
    priceNumeric: 11800000,
    areaLabel: '3 BHK • 1,850 sq.ft',
    pricePerSqFt: '₹6,378 / sq.ft',
    possessionStatus: 'Ready to Move',
    facing: 'East Facing',
    highlights: ['Clubhouse Access', '2 Covered Parkings', 'Modular Kitchen'],
    amenities: ['Swimming Pool', 'Gymnasium', '24×7 Power Backup', 'Kids Play Zone'],
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=700&q=80',
    description:
      'Spacious 3 BHK apartment with Italian marble flooring, panoramic balcony view, and zero-wait possession in the heart of Vibhuti Khand.',
  },
  {
    id: 'prop-3',
    title: 'The Grand Atrium – Duplex Courtyard Villa',
    propertyType: 'Villa',
    city: 'Lucknow',
    locality: 'Shaheed Path',
    fullAddress: 'Villa 19, Emerald Enclave, Amar Shaheed Path, Lucknow - 226002',
    builderName: 'Emerald & Hasrat Homes',
    reraId: 'UPRERAPRJ609112',
    priceLabel: '₹2.10 Cr',
    priceNumeric: 21000000,
    areaLabel: '4 BHK • 3,100 sq.ft',
    pricePerSqFt: '₹6,774 / sq.ft',
    possessionStatus: 'Possession Dec 2026',
    facing: 'North Facing',
    highlights: ['Private Lawn', 'Home Automation', 'Double-Height Living'],
    amenities: ['Private Terrace', 'Smart Locks', 'Club Lounge', 'EV Charging'],
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=700&q=80',
    description:
      'Architectural 4 BHK duplex villa featuring private landscaped lawn, smart home controls, and seamless connectivity to Lucknow Airport.',
  },
  {
    id: 'prop-4',
    title: 'Hasrat Business Square – High-Street Showroom',
    propertyType: 'Commercial',
    city: 'Lucknow',
    locality: 'Sushant Golf City',
    fullAddress: 'GF-08, Hasrat Business Square, Sushant Golf City, Lucknow - 226030',
    builderName: 'Hasrat Commercial Group',
    reraId: 'UPRERAPRJ703418',
    priceLabel: '₹1.45 Cr',
    priceNumeric: 14500000,
    areaLabel: '1,250 sq.ft',
    pricePerSqFt: '₹11,600 / sq.ft',
    possessionStatus: 'Ready to Move',
    facing: 'Main Road Facing',
    highlights: ['Double Height 18ft', 'High Footfall', '100% Power Backup'],
    amenities: ['Basement Parking', 'CCTV Surveillance', 'High-Speed Elevators', 'Fire NOC'],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&q=80',
    description:
      'Prime ground-floor glass-front commercial showroom ideal for banks, retail brands, clinics, and corporate offices.',
  },
  {
    id: 'prop-5',
    title: 'Apex Residency – 2 BHK Smart Home Flat',
    propertyType: 'Apartment',
    city: 'Delhi NCR',
    locality: 'Sector 62, Noida',
    fullAddress: 'Tower A-4, Apex Residency, Sector 62, Noida, Delhi NCR - 201309',
    builderName: 'Apex NCR Developers',
    reraId: 'UPRERAPRJ884120',
    priceLabel: '₹88 Lakh',
    priceNumeric: 8800000,
    areaLabel: '2 BHK • 1,280 sq.ft',
    pricePerSqFt: '₹6,875 / sq.ft',
    possessionStatus: 'Ready to Move',
    facing: 'Park Facing',
    highlights: ['200m to Metro', 'Ready Registry', 'Zero Brokerage'],
    amenities: ['Metro Connectivity', '24×7 Security', 'Badminton Court', 'Visitor Parking'],
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=700&q=80',
    description:
      'Well-ventilated 2 BHK flat walking distance from Noida Electronic City Metro Station, ideal for families and IT professionals.',
  },
  {
    id: 'prop-6',
    title: 'South Ex Signature Floors – Builder Floor',
    propertyType: 'Villa',
    city: 'Delhi NCR',
    locality: 'South Extension II',
    fullAddress: 'Plot E-24, South Extension Part II, New Delhi - 110049',
    builderName: 'Hasrat Elite Estates',
    reraId: 'DLRERA2025P0019',
    priceLabel: '₹4.80 Cr',
    priceNumeric: 48000000,
    areaLabel: '4 BHK • 2,900 sq.ft',
    pricePerSqFt: '₹16,550 / sq.ft',
    possessionStatus: 'New Launch',
    facing: 'East Facing',
    highlights: ['Private Lift', 'Stilt Parking for 3 Cars', 'VRV Air Conditioning'],
    amenities: ['Italian Kitchen', 'Servant Quarter', 'Video Door Phone', 'Solar Water'],
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=700&q=80',
    description:
      'Ultra-luxury independent builder floor in South Delhi with private elevator lobby and bespoke interior finishes.',
  },
  {
    id: 'prop-7',
    title: 'Ganges Enclave – Residential Plot',
    propertyType: 'Plot',
    city: 'Kanpur',
    locality: 'Bithoor Road',
    fullAddress: 'Phase-1, Ganges Enclave Township, Bithoor Road, Kanpur - 209217',
    builderName: 'Hasrat Infra Developers',
    reraId: 'UPRERAPRJ339105',
    priceLabel: '₹36 Lakh',
    priceNumeric: 3600000,
    areaLabel: '1,200 sq.ft',
    pricePerSqFt: '₹3,000 / sq.ft',
    possessionStatus: 'Immediate Registry',
    facing: 'East Facing',
    highlights: ['KDA Approved', '30ft Paved Road', 'Bank Loan Available'],
    amenities: ['Boundary Wall', 'Street Lights', 'Temple & Park', '24×7 Guard'],
    imageUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=700&q=80',
    description:
      'Affordable KDA-approved residential plot with immediate registry and 80% bank loan facility.',
  },
  {
    id: 'prop-8',
    title: 'Kashi Heritage Towers – 3 BHK River-View Flat',
    propertyType: 'Apartment',
    city: 'Varanasi',
    locality: 'Lanka, BHU Road',
    fullAddress: 'Block C, Kashi Heritage Towers, Lanka, Varanasi - 221005',
    builderName: 'Varanasi Urban Homes',
    reraId: 'UPRERAPRJ912044',
    priceLabel: '₹92 Lakh',
    priceNumeric: 9200000,
    areaLabel: '3 BHK • 1,590 sq.ft',
    pricePerSqFt: '₹5,786 / sq.ft',
    possessionStatus: 'Ready to Move',
    facing: 'North-East',
    highlights: ['5 mins to BHU', 'Vastu Compliant', 'VDA Approved'],
    amenities: ['Lift & Power Backup', 'Covered Parking', 'Community Hall', 'CCTV'],
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=700&q=80',
    description:
      'Vastu-compliant 3 BHK family apartment near Banaras Hindu University with modern amenities and peaceful surroundings.',
  },
];
