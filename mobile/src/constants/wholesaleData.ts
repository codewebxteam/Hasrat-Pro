export type WholesaleCategory = 'Saree' | 'Mens Wear' | 'Womens Wear' | 'Shoes';

export interface WholesaleProduct {
  id: string;
  title: string;
  unit: string;
  pricePerUnit: number;
  moq: number;
  gstPercent: number;
  specs: string;
  imageUrl: string;
}

export interface WholesaleDealer {
  id: string;
  shopName: string;
  ownerName: string;
  phone: string;
  dealerType: 'Manufacturer' | 'Wholesale Dealer';
  category: WholesaleCategory;
  city: string;
  marketAddress: string;
  minOrderLabel: string;
  startingPriceLabel: string;
  rating: number;
  products: WholesaleProduct[];
}

export const DEMO_WHOLESALE_DEALERS: WholesaleDealer[] = [
  {
    id: 'shop-1',
    shopName: 'Shree Laxmi Saree Mills',
    ownerName: 'Ramesh Agarwal',
    phone: '+91 98251 44120',
    dealerType: 'Manufacturer',
    category: 'Saree',
    city: 'Surat',
    marketAddress: 'Shop 204, Ring Road Textile Market, Surat, Gujarat - 395002',
    minOrderLabel: 'MOQ: 25 Sarees',
    startingPriceLabel: 'From ₹280 / saree',
    rating: 4.9,
    products: [
      {
        id: 'wp-1',
        title: 'Banarasi Zari Silk Saree Wholesale Lot',
        unit: 'saree',
        pricePerUnit: 550,
        moq: 25,
        gstPercent: 5,
        specs: '6 Colours Set • With Blouse Piece • Box Packing',
        imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
      },
      {
        id: 'wp-2',
        title: 'Daily Wear Georgette Printed Saree Bundle',
        unit: 'saree',
        pricePerUnit: 280,
        moq: 50,
        gstPercent: 5,
        specs: '10 Designs Assorted • Fast Colour Guarantee',
        imageUrl: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80',
      },
    ],
  },
  {
    id: 'shop-2',
    shopName: 'Royal Mens Wear & Denim Factory',
    ownerName: 'Imran Qureshi',
    phone: '+91 98112 77340',
    dealerType: 'Manufacturer',
    category: 'Mens Wear',
    city: 'Delhi',
    marketAddress: 'Block C-18, Tank Road Wholesale Market, Karol Bagh, New Delhi - 110005',
    minOrderLabel: 'MOQ: 50 Pieces',
    startingPriceLabel: 'From ₹260 / piece',
    rating: 4.8,
    products: [
      {
        id: 'wp-3',
        title: 'Mens Cotton Formal & Casual Shirt Lot',
        unit: 'piece',
        pricePerUnit: 260,
        moq: 50,
        gstPercent: 5,
        specs: 'Sizes: M, L, XL, XXL • 6 Colours • 100% Cotton',
        imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
      },
      {
        id: 'wp-4',
        title: 'Stretchable Mens Denim Jeans (Thok Lot)',
        unit: 'piece',
        pricePerUnit: 420,
        moq: 40,
        gstPercent: 12,
        specs: 'Waist 28 to 36 • 4 Shades • Heavy Lycra',
        imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
      },
    ],
  },
  {
    id: 'shop-3',
    shopName: 'Tiruppur Womens Kurti & Suit House',
    ownerName: 'Suresh Nair',
    phone: '+91 98422 33910',
    dealerType: 'Manufacturer',
    category: 'Womens Wear',
    city: 'Tiruppur',
    marketAddress: 'Plot 12, Apparel Park, Avinashi Road, Tiruppur, Tamil Nadu - 641603',
    minOrderLabel: 'MOQ: 100 Pieces',
    startingPriceLabel: 'From ₹250 / piece',
    rating: 4.9,
    products: [
      {
        id: 'wp-5',
        title: 'Design A-101 – Cotton Kurti Wholesale Lot',
        unit: 'piece',
        pricePerUnit: 250,
        moq: 100,
        gstPercent: 5,
        specs: 'Sizes: S, M, L, XL • 5 Colours • Direct Factory Rate',
        imageUrl: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80',
      },
      {
        id: 'wp-6',
        title: '3-Piece Embroidered Suit & Dupatta Set',
        unit: 'set',
        pricePerUnit: 490,
        moq: 40,
        gstPercent: 5,
        specs: 'Sizes: M, L, XL, XXL • 4 Festive Shades',
        imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
      },
    ],
  },
  {
    id: 'shop-4',
    shopName: 'Agra Footwear & Shoes Wholesale',
    ownerName: 'Deepak Bansal',
    phone: '+91 97190 55280',
    dealerType: 'Wholesale Dealer',
    category: 'Shoes',
    city: 'Agra',
    marketAddress: 'Shop 45, Hing Ki Mandi Footwear Market, Agra, UP - 282003',
    minOrderLabel: 'MOQ: 24 Pairs',
    startingPriceLabel: 'From ₹290 / pair',
    rating: 4.7,
    products: [
      {
        id: 'wp-7',
        title: 'Mens Running & Sports Shoes (24-Pair Carton)',
        unit: 'pair',
        pricePerUnit: 340,
        moq: 24,
        gstPercent: 12,
        specs: 'Sizes: 6 to 10 • Lightweight EVA Sole • Box Packed',
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      },
      {
        id: 'wp-8',
        title: 'Mens Leather Formal & Loafer Lot',
        unit: 'pair',
        pricePerUnit: 480,
        moq: 20,
        gstPercent: 12,
        specs: 'Black & Tan • Sizes 6 to 10 • Cushioned Insole',
        imageUrl: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80',
      },
    ],
  },
  {
    id: 'shop-5',
    shopName: 'Awadh Thok Kapda & Uniforms',
    ownerName: 'Farhan Siddiqui',
    phone: '+91 94150 66812',
    dealerType: 'Wholesale Dealer',
    category: 'Mens Wear',
    city: 'Lucknow',
    marketAddress: '14, Aminabad Wholesale Cloth Market, Lucknow, UP - 226018',
    minOrderLabel: 'MOQ: 50 Pieces',
    startingPriceLabel: 'From ₹180 / piece',
    rating: 4.8,
    products: [
      {
        id: 'wp-9',
        title: '180 GSM Polo & Round-Neck T-Shirts (Bulk)',
        unit: 'piece',
        pricePerUnit: 180,
        moq: 50,
        gstPercent: 5,
        specs: 'Sizes: S to XXL • 8 Colours • Bio-Wash Cotton',
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      },
    ],
  },
];
