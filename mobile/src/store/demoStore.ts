import { create } from 'zustand';
import { classifyOrderAmount, type OrderClassification, type PlatformRole } from '@/shared';
import {
  DEMO_PRODUCTS,
  INITIAL_ADDRESSES,
  INITIAL_CHATS,
  INITIAL_RFQS,
  type DemoAddress,
  type DemoChatThread,
  type DemoParentOrder,
  type DemoProduct,
  type DemoRfq,
  type DemoVendorOrder,
} from '@/constants/mockData';
import type { DoctorBooking } from '@/constants/doctorData';
import type { SiteVisitBooking } from '@/constants/propertyData';
import type { ContractorBooking } from '@/constants/contractorData';
import type { WholesaleDealer, WholesaleProduct } from '@/constants/wholesaleData';

export interface DemoCartItem {
  product: DemoProduct;
  quantity: number;
  selectedVariant: string;
}

interface DemoState {
  isAuthenticated: boolean;
  selectedLocation: string;
  userName: string;
  cart: DemoCartItem[];
  wishlistIds: string[];
  orders: DemoParentOrder[];
  rfqs: DemoRfq[];
  products: DemoProduct[];
  chats: DemoChatThread[];
  addresses: DemoAddress[];
  doctorBookings: DoctorBooking[];
  siteVisitBookings: SiteVisitBooking[];
  contractorBookings: ContractorBooking[];

  loginDemo: (role?: PlatformRole, name?: string) => void;
  logoutDemo: () => void;
  setLocation: (city: string) => void;
  updateProfile: (name: string, city: string) => void;
  addToCart: (product: DemoProduct, quantity: number, selectedVariant?: string) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  checkoutCart: () => DemoParentOrder | null;
  submitRfq: (input: {
    product: DemoProduct;
    qty: number;
    variantSummary: string;
    deliveryCity: string;
    targetPrice?: number;
  }) => void;
  acceptQuotation: (rfqId: string) => DemoParentOrder | null;
  rejectQuotation: (rfqId: string) => void;
  sendChatMessage: (chatId: string, text: string) => void;
  addAddress: (addr: Omit<DemoAddress, 'id' | 'isDefault'>) => void;
  setDefaultAddress: (addrId: string) => void;
  createDoctorBooking: (input: Omit<DoctorBooking, 'id' | 'bookingRef' | 'status' | 'createdAt'>) => DoctorBooking;
  createSiteVisitBooking: (input: Omit<SiteVisitBooking, 'id' | 'bookingRef' | 'status' | 'createdAt'>) => SiteVisitBooking;
  createContractorBooking: (input: Omit<ContractorBooking, 'id' | 'bookingRef' | 'status' | 'createdAt'>) => ContractorBooking;
  createWholesaleOrder: (input: {
    dealer: WholesaleDealer;
    product: WholesaleProduct;
    quantity: number;
    buyerName: string;
    buyerPhone: string;
    deliveryAddress: string;
  }) => DemoParentOrder;
}

export const useDemoStore = create<DemoState>((set, get) => ({
  isAuthenticated: false,
  selectedLocation: 'Lucknow',
  userName: 'Aditya Sharma',
  cart: [
    {
      product: DEMO_PRODUCTS[0]!,
      quantity: 200,
      selectedVariant: '53 Grade OPC',
    },
    {
      product: DEMO_PRODUCTS[3]!,
      quantity: 200,
      selectedVariant: 'S-XL Assorted • 5 Colours',
    },
  ],
  wishlistIds: ['prod-2', 'prod-4'],
  orders: [],
  rfqs: [],
  products: DEMO_PRODUCTS,
  chats: INITIAL_CHATS,
  addresses: INITIAL_ADDRESSES,
  doctorBookings: [],
  siteVisitBookings: [],
  contractorBookings: [],

  loginDemo: (_role, name) =>
    set((s) => ({
      isAuthenticated: true,
      userName: name ?? s.userName,
    })),

  logoutDemo: () => set({ isAuthenticated: false }),

  setLocation: (selectedLocation) => set({ selectedLocation }),

  updateProfile: (userName, selectedLocation) => set({ userName, selectedLocation }),

  addToCart: (product, quantity, selectedVariant = 'Standard') =>
    set((s) => {
      const existing = s.cart.find((c) => c.product.id === product.id);
      if (existing) {
        return {
          cart: s.cart.map((c) =>
            c.product.id === product.id ? { ...c, quantity: c.quantity + quantity, selectedVariant } : c,
          ),
        };
      }
      return { cart: [...s.cart, { product, quantity, selectedVariant }] };
    }),

  updateCartQty: (productId, quantity) =>
    set((s) => ({
      cart:
        quantity <= 0
          ? s.cart.filter((c) => c.product.id !== productId)
          : s.cart.map((c) => (c.product.id === productId ? { ...c, quantity } : c)),
    })),

  removeFromCart: (productId) =>
    set((s) => ({
      cart: s.cart.filter((c) => c.product.id !== productId),
    })),

  toggleWishlist: (productId) =>
    set((s) => ({
      wishlistIds: s.wishlistIds.includes(productId)
        ? s.wishlistIds.filter((id) => id !== productId)
        : [...s.wishlistIds, productId],
    })),

  checkoutCart: () => {
    const { cart, orders } = get();
    if (cart.length === 0) return null;

    const bySeller = new Map<string, DemoCartItem[]>();
    for (const item of cart) {
      const list = bySeller.get(item.product.sellerId) ?? [];
      list.push(item);
      bySeller.set(item.product.sellerId, list);
    }

    const vendorOrders: DemoVendorOrder[] = [];
    let grandTotal = 0;
    let idx = 1;

    for (const [sellerId, items] of bySeller.entries()) {
      const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
      const gstAmount = Math.round(
        items.reduce((sum, i) => sum + (i.product.price * i.quantity * i.product.gstPercent) / 100, 0),
      );
      const total = subtotal + gstAmount;
      grandTotal += total;

      vendorOrders.push({
        id: `vo-${Date.now()}-${idx}`,
        vendorOrderNumber: `#V${100 + idx}`,
        sellerId,
        storeName: items[0]!.product.storeName,
        storeCity: items[0]!.product.storeCity,
        itemsSummary: items.map((i) => `${i.product.title} (${i.quantity} ${i.product.unit})`).join(', '),
        itemCount: items.length,
        subtotal,
        gstAmount,
        total,
        status: 'confirmed',
        invoiceNumber: `INV-${Date.now().toString().slice(-4)}-${idx}`,
      });
      idx += 1;
    }

    const classification: OrderClassification = classifyOrderAmount(grandTotal);
    const newOrder: DemoParentOrder = {
      id: `po-${Date.now()}`,
      orderNumber: `HDG-2026-${1002 + orders.length}`,
      createdAt: 'Just now',
      grandTotal,
      classification,
      vendorOrders,
    };

    set({ orders: [newOrder, ...orders], cart: [] });
    return newOrder;
  },

  submitRfq: ({ product, qty, variantSummary, deliveryCity, targetPrice }) =>
    set((s) => ({
      rfqs: [
        {
          id: `rfq-${Date.now()}`,
          rfqNumber: `RFQ-2026-${420 + s.rfqs.length}`,
          productTitle: product.title,
          storeName: product.storeName,
          buyerName: s.userName,
          requestedQty: qty,
          unit: product.unit,
          variantSummary,
          deliveryCity,
          targetPrice,
          status: 'submitted',
          createdAt: 'Just now',
        },
        ...s.rfqs,
      ],
    })),

  acceptQuotation: (rfqId) => {
    const { rfqs, orders } = get();
    const target = rfqs.find((r) => r.id === rfqId);
    if (!target || !target.quotation) return null;

    const total = target.quotation.totalAmount;
    const newOrder: DemoParentOrder = {
      id: `po-${Date.now()}`,
      orderNumber: `HDG-RFQ-${1002 + orders.length}`,
      createdAt: 'Just now (From Quotation)',
      grandTotal: total,
      classification: classifyOrderAmount(total),
      vendorOrders: [
        {
          id: `vo-rfq-${Date.now()}`,
          vendorOrderNumber: `#Q${orders.length + 1}`,
          sellerId: 'SELLER_001',
          storeName: target.storeName,
          storeCity: target.deliveryCity,
          itemsSummary: `${target.productTitle} (${target.requestedQty} ${target.unit})`,
          itemCount: 1,
          subtotal: total - target.quotation.gstAmount,
          gstAmount: target.quotation.gstAmount,
          total,
          status: 'confirmed',
          invoiceNumber: `INV-QT-${Date.now().toString().slice(-4)}`,
        },
      ],
    };

    set({
      rfqs: rfqs.map((r) => (r.id === rfqId ? { ...r, status: 'accepted' } : r)),
      orders: [newOrder, ...orders],
    });
    return newOrder;
  },

  rejectQuotation: (rfqId) =>
    set((s) => ({
      rfqs: s.rfqs.map((r) => (r.id === rfqId ? { ...r, status: 'rejected' } : r)),
    })),

  sendChatMessage: (chatId, text) =>
    set((s) => ({
      chats: s.chats.map((c) => {
        if (c.id !== chatId) return c;
        return {
          ...c,
          unread: 0,
          lastMessage: text,
          time: 'Just now',
          messages: [
            ...c.messages,
            { id: `m-${Date.now()}`, sender: 'me', text, time: 'Just now' },
            {
              id: `m-${Date.now()}-reply`,
              sender: 'them',
              text: 'Thanks for your message! Our team will respond shortly.',
              time: 'Just now',
            },
          ],
        };
      }),
    })),

  addAddress: (addr) =>
    set((s) => ({
      addresses: [
        ...s.addresses,
        { ...addr, id: `addr-${Date.now()}`, isDefault: false },
      ],
    })),

  setDefaultAddress: (addrId) =>
    set((s) => ({
      addresses: s.addresses.map((a) => ({ ...a, isDefault: a.id === addrId })),
    })),

  createDoctorBooking: (input) => {
    const booking: DoctorBooking = {
      ...input,
      id: `db-${Date.now()}`,
      bookingRef: `DOC-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      status: 'Confirmed • Token Pending',
      createdAt: 'Just now',
    };
    set((s) => ({ doctorBookings: [booking, ...s.doctorBookings] }));
    return booking;
  },

  createSiteVisitBooking: (input) => {
    const booking: SiteVisitBooking = {
      ...input,
      id: `sv-${Date.now()}`,
      bookingRef: `SV-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      status: 'Confirmed • RM Assigned',
      createdAt: 'Just now',
    };
    set((s) => ({ siteVisitBookings: [booking, ...s.siteVisitBookings] }));
    return booking;
  },

  createContractorBooking: (input) => {
    const booking: ContractorBooking = {
      ...input,
      id: `cb-${Date.now()}`,
      bookingRef: `CON-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      status: 'Confirmed • Site Visit Scheduled',
      createdAt: 'Just now',
    };
    set((s) => ({ contractorBookings: [booking, ...s.contractorBookings] }));
    return booking;
  },

  createWholesaleOrder: ({ dealer, product, quantity }) => {
    const subtotal = product.pricePerUnit * quantity;
    const gstAmount = Math.round((subtotal * product.gstPercent) / 100);
    const total = subtotal + gstAmount;
    const orderNum = `HDG-THOK-${1001 + get().orders.length}`;
    const newOrder: DemoParentOrder = {
      id: `po-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: 'Just now',
      grandTotal: total,
      classification: classifyOrderAmount(total),
      vendorOrders: [
        {
          id: `vo-${Date.now()}`,
          vendorOrderNumber: `#T${101 + get().orders.length}`,
          sellerId: dealer.id,
          storeName: dealer.shopName,
          storeCity: dealer.city,
          itemsSummary: `${product.title} (${quantity} ${product.unit})`,
          itemCount: 1,
          subtotal,
          gstAmount,
          total,
          status: 'confirmed',
          invoiceNumber: `INV-${Date.now().toString().slice(-4)}`,
        },
      ],
    };
    set((s) => ({ orders: [newOrder, ...s.orders] }));
    return newOrder;
  },
}));
