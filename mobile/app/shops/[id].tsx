import { useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react-native';
import { StatusBadge } from '@/components/common';
import { DEMO_WHOLESALE_DEALERS, type WholesaleProduct } from '@/constants/wholesaleData';
import { formatINR } from '@/shared';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function WholesaleDealerDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const dealer = DEMO_WHOLESALE_DEALERS.find((d) => d.id === id) ?? DEMO_WHOLESALE_DEALERS[0]!;

  const userName = useDemoStore((s) => s.userName);
  const addresses = useDemoStore((s) => s.addresses);
  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];
  const createWholesaleOrder = useDemoStore((s) => s.createWholesaleOrder);
  const submitRfq = useDemoStore((s) => s.submitRfq);

  const [buyProduct, setBuyProduct] = useState<WholesaleProduct | null>(null);
  const [buyQty, setBuyQty] = useState(50);
  const [buyerName, setBuyerName] = useState(userName);
  const [buyerPhone, setBuyerPhone] = useState('+91 98765 43210');
  const [deliveryAddr, setDeliveryAddr] = useState(
    defaultAddr ? `${defaultAddr.line}, ${defaultAddr.city}` : 'Gomti Nagar, Lucknow',
  );
  const [confirmedOrderNum, setConfirmedOrderNum] = useState<string | null>(null);

  const [quoteProduct, setQuoteProduct] = useState<WholesaleProduct | null>(null);
  const [quoteQty, setQuoteQty] = useState('100');
  const [quoteNote, setQuoteNote] = useState('');

  const openBuyModal = (p: WholesaleProduct) => {
    setBuyProduct(p);
    setBuyQty(p.moq);
  };

  const handleConfirmPurchase = () => {
    if (!buyProduct) return;
    const order = createWholesaleOrder({
      dealer,
      product: buyProduct,
      quantity: Math.max(buyQty, buyProduct.moq),
      buyerName: buyerName.trim() || userName,
      buyerPhone: buyerPhone.trim() || '+91 98765 43210',
      deliveryAddress: deliveryAddr.trim() || dealer.city,
    });
    setBuyProduct(null);
    setConfirmedOrderNum(order.orderNumber);
  };

  const handleSendQuote = () => {
    if (!quoteProduct) return;
    submitRfq({
      product: {
        id: quoteProduct.id,
        sellerId: dealer.id,
        storeId: dealer.id,
        storeName: dealer.shopName,
        storeCity: dealer.city,
        categoryId: 'cat-9',
        title: quoteProduct.title,
        unit: quoteProduct.unit,
        price: quoteProduct.pricePerUnit,
        moq: quoteProduct.moq,
        gstPercent: quoteProduct.gstPercent,
        imageUrl: quoteProduct.imageUrl,
        rating: dealer.rating,
        attributes: { specs: quoteProduct.specs },
        bulkTiers: [{ minQty: quoteProduct.moq, price: quoteProduct.pricePerUnit }],
        description: quoteProduct.specs,
      },
      qty: parseInt(quoteQty, 10) || quoteProduct.moq,
      variantSummary: `${buyerName} • ${buyerPhone} • ${quoteNote.trim() || 'Wholesale Quotation Request'}`,
      deliveryCity: dealer.city,
    });
    setQuoteProduct(null);
    setQuoteNote('');
    Alert.alert('Quotation Requested', 'Dealer will send your wholesale rate shortly in the Offers tab.');
  };

  const buySubtotal = buyProduct ? buyProduct.pricePerUnit * buyQty : 0;
  const buyGst = buyProduct ? Math.round((buySubtotal * buyProduct.gstPercent) / 100) : 0;
  const buyTotal = buySubtotal + buyGst;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.topTitle}>{dealer.shopName}</Text>
          <Text style={styles.topSub}>{dealer.dealerType} • {dealer.city}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Dealer Contact & Address Card */}
        <View style={styles.dealerCard}>
          <View style={styles.rowBetween}>
            <View style={{ flex: 1 }}>
              <Text style={styles.dealerName}>{dealer.shopName}</Text>
              <Text style={styles.ownerName}>Owner: {dealer.ownerName}</Text>
            </View>
            <StatusBadge label={dealer.category} tone="blue" />
          </View>

          <View style={styles.addrRow}>
            <MapPin size={14} color={COLORS.primary} style={{ marginTop: 2 }} />
            <Text style={styles.addrText}>{dealer.marketAddress}</Text>
          </View>

          <Pressable
            onPress={() => Linking.openURL(`tel:${dealer.phone.replace(/\s+/g, '')}`)}
            style={styles.callBtn}
          >
            <Phone size={15} color={COLORS.white} />
            <Text style={styles.callBtnText}>Call Dealer: {dealer.phone}</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>
          Wholesale Catalogue ({dealer.products.length})
        </Text>

        {dealer.products.map((prod) => (
          <View key={prod.id} style={styles.prodCard}>
            <Image source={{ uri: prod.imageUrl }} style={styles.prodImg} resizeMode="cover" />
            <View style={styles.prodBody}>
              <Text style={styles.prodTitle}>{prod.title}</Text>
              <Text style={styles.prodSpecs}>{prod.specs}</Text>

              <View style={styles.priceMoqRow}>
                <Text style={styles.prodPrice}>
                  {formatINR(prod.pricePerUnit)} / {prod.unit}
                </Text>
                <StatusBadge label={`MOQ: ${prod.moq} ${prod.unit}s`} tone="amber" />
              </View>

              <View style={styles.prodActions}>
                <Pressable
                  style={styles.quoteBtn}
                  onPress={() => {
                    setQuoteQty(String(prod.moq));
                    setQuoteProduct(prod);
                  }}
                >
                  <FileText size={14} color={COLORS.primary} />
                  <Text style={styles.quoteBtnText}>Get Quote</Text>
                </Pressable>
                <Pressable style={styles.buyBtn} onPress={() => openBuyModal(prod)}>
                  <ShoppingBag size={14} color={COLORS.white} />
                  <Text style={styles.buyBtnText}>Buy Now (MOQ)</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Easy Buy (MOQ) Modal */}
      <Modal
        visible={Boolean(buyProduct)}
        transparent
        animationType="slide"
        onRequestClose={() => setBuyProduct(null)}
      >
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Quick Wholesale Purchase</Text>
              <Pressable onPress={() => setBuyProduct(null)}>
                <X size={20} color={COLORS.textMuted} />
              </Pressable>
            </View>
            <Text style={styles.modalSub}>{buyProduct?.title}</Text>

            <View style={styles.qtyBox}>
              <View>
                <Text style={styles.qtyTitle}>Select Quantity ({buyProduct?.unit}s)</Text>
                <Text style={styles.qtyHint}>Minimum Order (MOQ): {buyProduct?.moq}</Text>
              </View>
              <View style={styles.qtyControls}>
                <Pressable
                  onPress={() =>
                    setBuyQty((q) => Math.max(buyProduct?.moq ?? 1, q - 10))
                  }
                  style={styles.qtyBtn}
                >
                  <Minus size={16} color={COLORS.text} />
                </Pressable>
                <Text style={styles.qtyVal}>{buyQty}</Text>
                <Pressable onPress={() => setBuyQty((q) => q + 10)} style={styles.qtyBtn}>
                  <Plus size={16} color={COLORS.text} />
                </Pressable>
              </View>
            </View>

            <Text style={styles.label}>Your Name</Text>
            <TextInput value={buyerName} onChangeText={setBuyerName} style={styles.input} />

            <Text style={styles.label}>Mobile Number</Text>
            <TextInput value={buyerPhone} onChangeText={setBuyerPhone} keyboardType="phone-pad" style={styles.input} />

            <Text style={styles.label}>Delivery Address</Text>
            <TextInput value={deliveryAddr} onChangeText={setDeliveryAddr} style={styles.input} multiline />

            <View style={styles.totalBox}>
              <View style={styles.rowBetween}>
                <Text style={styles.totalLine}>Subtotal</Text>
                <Text style={styles.totalLine}>{formatINR(buySubtotal)}</Text>
              </View>
              <View style={styles.rowBetween}>
                <Text style={styles.totalLine}>GST ({buyProduct?.gstPercent}%)</Text>
                <Text style={styles.totalLine}>{formatINR(buyGst)}</Text>
              </View>
              <View style={styles.rowBetween}>
                <Text style={styles.grandTotalLabel}>Total Payable</Text>
                <Text style={styles.grandTotalVal}>{formatINR(buyTotal)}</Text>
              </View>
            </View>

            <Pressable style={styles.confirmBtn} onPress={handleConfirmPurchase}>
              <Text style={styles.confirmText}>Confirm Purchase ({formatINR(buyTotal)})</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Get Quote Modal */}
      <Modal
        visible={Boolean(quoteProduct)}
        transparent
        animationType="slide"
        onRequestClose={() => setQuoteProduct(null)}
      >
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Get Wholesale Quote</Text>
              <Pressable onPress={() => setQuoteProduct(null)}>
                <X size={20} color={COLORS.textMuted} />
              </Pressable>
            </View>
            <Text style={styles.modalSub}>{quoteProduct?.title}</Text>

            <Text style={styles.label}>Your Name</Text>
            <TextInput value={buyerName} onChangeText={setBuyerName} style={styles.input} />

            <Text style={styles.label}>Mobile Number</Text>
            <TextInput value={buyerPhone} onChangeText={setBuyerPhone} keyboardType="phone-pad" style={styles.input} />

            <Text style={styles.label}>Required Quantity ({quoteProduct?.unit}s)</Text>
            <TextInput value={quoteQty} onChangeText={setQuoteQty} keyboardType="number-pad" style={styles.input} />

            <Text style={styles.label}>Short Note (Optional)</Text>
            <TextInput
              value={quoteNote}
              onChangeText={setQuoteNote}
              placeholder="Colours, sizes, or delivery city..."
              style={styles.input}
              multiline
            />

            <Pressable style={styles.confirmBtn} onPress={handleSendQuote}>
              <Text style={styles.confirmText}>Send Quote Request</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Order Confirmed Modal */}
      <Modal
        visible={Boolean(confirmedOrderNum)}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmedOrderNum(null)}
      >
        <View style={styles.successOverlay}>
          <View style={styles.successCard}>
            <View style={styles.successIcon}>
              <CheckCircle2 size={44} color={COLORS.success} />
            </View>
            <Text style={styles.successTitle}>Order Confirmed!</Text>
            <Text style={styles.successMsg}>
              Your wholesale order {confirmedOrderNum} with {dealer.shopName} has been placed successfully.
            </Text>
            <View style={styles.successActions}>
              <Pressable
                style={styles.secondaryBtn}
                onPress={() => {
                  setConfirmedOrderNum(null);
                  router.replace('/(buyer)/orders');
                }}
              >
                <Text style={styles.secondaryText}>View Bookings</Text>
              </Pressable>
              <Pressable
                style={styles.doneBtn}
                onPress={() => {
                  setConfirmedOrderNum(null);
                  router.replace('/(buyer)');
                }}
              >
                <Text style={styles.doneText}>Back to Home</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  backBtn: { padding: 4 },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  topSub: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 1 },
  scroll: { padding: SPACING.md, gap: 12 },
  dealerCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 10,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  dealerName: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  ownerName: { fontSize: 12.5, fontWeight: '600', color: COLORS.textMuted, marginTop: 2 },
  addrRow: { flexDirection: 'row', gap: 6, alignItems: 'flex-start' },
  addrText: { flex: 1, fontSize: 12.5, color: COLORS.textSecondary, lineHeight: 17 },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.secondary,
    borderRadius: RADII.md,
    paddingVertical: 11,
  },
  callBtnText: { color: COLORS.white, fontSize: 13.5, fontWeight: '800' },
  sectionTitle: { fontSize: 15.5, fontWeight: '800', color: COLORS.text },
  prodCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    overflow: 'hidden',
  },
  prodImg: { width: '100%', height: 150 },
  prodBody: { padding: SPACING.md, gap: 8 },
  prodTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  prodSpecs: { fontSize: 12, color: COLORS.textMuted },
  priceMoqRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  prodPrice: { fontSize: 16, fontWeight: '900', color: COLORS.primary },
  prodActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  quoteBtn: {
    flex: 0.9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 11,
  },
  quoteBtnText: { color: COLORS.primary, fontSize: 13, fontWeight: '800' },
  buyBtn: {
    flex: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 11,
  },
  buyBtnText: { color: COLORS.white, fontSize: 13, fontWeight: '800' },
  modalBg: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    padding: SPACING.xl,
    gap: 10,
  },
  modalTitle: { fontSize: 17.5, fontWeight: '800', color: COLORS.text },
  modalSub: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  qtyBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.md,
    padding: 12,
  },
  qtyTitle: { fontSize: 13.5, fontWeight: '800', color: COLORS.text },
  qtyHint: { fontSize: 11, fontWeight: '700', color: COLORS.warning, marginTop: 2 },
  qtyControls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyVal: { fontSize: 16, fontWeight: '900', color: COLORS.text, minWidth: 32, textAlign: 'center' },
  label: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: COLORS.text,
  },
  totalBox: {
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.md,
    padding: 12,
    gap: 4,
  },
  totalLine: { fontSize: 12, color: COLORS.textSecondary },
  grandTotalLabel: { fontSize: 14, fontWeight: '800', color: COLORS.text, marginTop: 2 },
  grandTotalVal: { fontSize: 16, fontWeight: '900', color: COLORS.primary, marginTop: 2 },
  confirmBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  confirmText: { color: COLORS.white, fontSize: 15, fontWeight: '800' },
  successOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  successCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: 12,
  },
  successIcon: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.successBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: { fontSize: 20, fontWeight: '900', color: COLORS.text },
  successMsg: { fontSize: 13, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 19 },
  successActions: { flexDirection: 'row', gap: 10, width: '100%', marginTop: 4 },
  secondaryBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryText: { color: COLORS.primary, fontWeight: '800', fontSize: 13 },
  doneBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  doneText: { color: COLORS.white, fontWeight: '800', fontSize: 13 },
});
