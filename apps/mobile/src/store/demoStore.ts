import { create } from 'zustand';
import { classifyOrderAmount, type OrderClassification, type PlatformRole } from '@marketplace/shared';
import {
  DEMO_PRODUCTS,
  INITIAL_ADDRESSES,
  INITIAL_CHATS,
  INITIAL_PARENT_ORDERS,
  INITIAL_RFQS,
  type DemoAddress,
  type DemoChatThread,
  type DemoParentOrder,
  type DemoProduct,
  type DemoRfq,
  type DemoVendorOrder,
} from '@/constants/mockData';

export interface DemoCartItem {
  product: DemoProduct;
  quantity: number;
  selectedVariant: string;
}

interface DemoState {
  isAuthenticated: boolean;
  activeRole: PlatformRole;
  selectedLocation: string;
  userName: string;
  sellerVerified: boolean;
  sellerStoreName: string;
  cart: DemoCartItem[];
  wishlistIds: string[];
  orders: DemoParentOrder[];
  rfqs: DemoRfq[];
  products: DemoProduct[];
  chats: DemoChatThread[];
  addresses: DemoAddress[];

  loginDemo: (role: PlatformRole, name?: string) => void;
  logoutDemo: () => void;
  switchRole: (role: PlatformRole) => void;
  setLocation: (city: string) => void;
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
  submitQuotationForRfq: (rfqId: string, unitPrice: number, deliveryDays: number, transportCharges: number) => void;
  acceptQuotation: (rfqId: string) => DemoParentOrder | null;
  rejectQuotation: (rfqId: string) => void;
  sendChatMessage: (chatId: string, text: string) => void;
  addAddress: (addr: Omit<DemoAddress, 'id' | 'isDefault'>) => void;
  setDefaultAddress: (addrId: string) => void;
  advanceVendorOrderStatus: (parentOrderId: string, vendorOrderId: string, nextStatus: DemoVendorOrder['status']) => void;
  addDemoProduct: (title: string, price: number, moq: number, unit: string, categoryId: string, isService?: boolean) => void;
  updateDemoProduct: (id: string, price: number, moq: number) => void;
  deleteDemoProduct: (id: string) => void;
  updateSellerStoreName: (name: string) => void;
}

export const useDemoStore = create<DemoState>((set, get) => ({
  isAuthenticated: false,
  activeRole: 'buyer',
  selectedLocation: 'Lucknow',
  userName: 'Aditya Sharma',
  sellerVerified: true,
  sellerStoreName: 'Merchant A – Hasrat Infra & Materials',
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
  orders: INITIAL_PARENT_ORDERS,
  rfqs: INITIAL_RFQS,
  products: DEMO_PRODUCTS,
  chats: INITIAL_CHATS,
  addresses: INITIAL_ADDRESSES,

  loginDemo: (role, name) =>
    set((s) => ({
      isAuthenticated: true,
      activeRole: role,
      userName: name ?? s.userName,
    })),

  logoutDemo: () => set({ isAuthenticated: false }),

  switchRole: (activeRole) => set({ activeRole }),

  setLocation: (selectedLocation) => set({ selectedLocation }),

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

  submitQuotationForRfq: (rfqId, unitPrice, deliveryDays, transportCharges) =>
    set((s) => ({
      rfqs: s.rfqs.map((rfq) => {
        if (rfq.id !== rfqId) return rfq;
        const subtotal = unitPrice * rfq.requestedQty;
        const gstAmount = Math.round(subtotal * 0.18);
        const packagingCharges = 1500;
        const totalAmount = subtotal + gstAmount + packagingCharges + transportCharges;
        return {
          ...rfq,
          status: 'quoted',
          quotation: {
            quotationNumber: `QT-2026-${900 + s.rfqs.length}`,
            unitPrice,
            discount: 0,
            gstAmount,
            packagingCharges,
            transportCharges,
            totalAmount,
            deliveryDays,
            paymentTerms: '30% Advance, 70% on Dispatch',
            validUntil: '14 Dec 2026',
          },
        };
      }),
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

  advanceVendorOrderStatus: (parentOrderId, vendorOrderId, nextStatus) =>
    set((s) => ({
      orders: s.orders.map((po) =>
        po.id !== parentOrderId
          ? po
          : {
              ...po,
              vendorOrders: po.vendorOrders.map((vo) =>
                vo.id === vendorOrderId
                  ? {
                      ...vo,
                      status: nextStatus,
                      trackingId:
                        nextStatus === 'dispatched' && !vo.trackingId
                          ? `TRK-HDG-${Math.floor(10000 + Math.random() * 89999)}`
                          : vo.trackingId,
                      carrier: nextStatus === 'dispatched' && !vo.carrier ? 'Hasrat Logistics Express' : vo.carrier,
                    }
                  : vo,
              ),
            },
      ),
    })),

  addDemoProduct: (title, price, moq, unit, categoryId, isService = false) =>
    set((s) => ({
      products: [
        {
          id: `prod-${Date.now()}`,
          sellerId: 'SELLER_001',
          storeId: 'store-a',
          storeName: s.sellerStoreName,
          storeCity: s.selectedLocation,
          categoryId,
          title,
          unit,
          price,
          moq,
          minOrderAmount: price * moq,
          gstPercent: 18,
          imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
          isService,
          isFeatured: true,
          rating: 5.0,
          attributes: { specs: 'Newly Listed • Verified Seller' },
          bulkTiers: [{ minQty: moq, price }],
          description: 'Added via Seller Catalogue Dashboard.',
        },
        ...s.products,
      ],
    })),

  updateDemoProduct: (id, price, moq) =>
    set((s) => ({
      products: s.products.map((p) =>
        p.id === id ? { ...p, price, moq, minOrderAmount: price * moq } : p,
      ),
    })),

  deleteDemoProduct: (id) =>
    set((s) => ({
      products: s.products.filter((p) => p.id !== id),
    })),

  updateSellerStoreName: (sellerStoreName) => set({ sellerStoreName }),
}));
