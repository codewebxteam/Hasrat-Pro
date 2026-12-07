import { useState } from 'react';
import { Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, FileText, Heart, ShoppingCart, Store } from 'lucide-react-native';
import { classifyOrderAmount, formatINR } from '@marketplace/shared';
import { StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const products = useDemoStore((s) => s.products);
  const wishlistIds = useDemoStore((s) => s.wishlistIds);
  const toggleWishlist = useDemoStore((s) => s.toggleWishlist);
  const addToCart = useDemoStore((s) => s.addToCart);
  const submitRfq = useDemoStore((s) => s.submitRfq);
  const selectedLocation = useDemoStore((s) => s.selectedLocation);

  const product = products.find((p) => p.id === id) ?? products[0]!;
  const [qtyText, setQtyText] = useState(String(product.moq));
  const [selectedColor, setSelectedColor] = useState(product.attributes.colors?.[0] ?? 'Standard');
  const [selectedSize, setSelectedSize] = useState(product.attributes.sizes?.[0] ?? '');
  const [rfqVisible, setRfqVisible] = useState(false);
  const [rfqCity, setRfqCity] = useState(selectedLocation);
  const [rfqTargetPrice, setRfqTargetPrice] = useState(String(Math.round(product.price * 0.92)));

  const qty = Math.max(1, parseInt(qtyText, 10) || product.moq);
  const lineTotal = qty * product.price;
  const classification = classifyOrderAmount(lineTotal);
  const isWishlisted = wishlistIds.includes(product.id);

  const handleAddToCart = () => {
    const variant = [selectedSize, selectedColor].filter(Boolean).join(' • ') || 'Standard';
    addToCart(product, qty, variant);
    Alert.alert('Added to Cart', `${qty} ${product.unit} added. Go to Cart?`, [
      { text: 'Continue', style: 'cancel' },
      { text: 'View Cart', onPress: () => router.push('/cart') },
    ]);
  };

  const handleSendRfq = () => {
    submitRfq({
      product,
      qty,
      variantSummary: [selectedSize, selectedColor, product.attributes.specs].filter(Boolean).join(' • '),
      deliveryCity: rfqCity,
      targetPrice: parseFloat(rfqTargetPrice) || undefined,
    });
    setRfqVisible(false);
    Alert.alert('RFQ Sent', 'Seller has been notified. Track quotations in Chat / RFQ tab.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.iconBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <Text style={styles.topTitle} numberOfLines={1}>Product Details</Text>
        <Pressable onPress={() => toggleWishlist(product.id)} style={styles.iconBtn}>
          <Heart size={20} color={COLORS.primary} fill={isWishlisted ? COLORS.primary : 'none'} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Image source={{ uri: product.imageUrl }} style={styles.heroImg} resizeMode="cover" />

        <View style={styles.body}>
          <Pressable onPress={() => router.push(`/store/${product.storeId}`)} style={styles.storeRow}>
            <Store size={15} color={COLORS.primary} />
            <Text style={styles.storeLink}>{product.storeName}</Text>
            <StatusBadge label="Verified" tone="green" />
          </Pressable>

          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>
            {formatINR(product.price)} <Text style={styles.unit}>/ {product.unit} (+{product.gstPercent}% GST)</Text>
          </Text>

          <View style={styles.metaRow}>
            <StatusBadge label={`MOQ: ${product.moq} ${product.unit}`} tone="red" />
            <StatusBadge label={classification.replace(/_/g, ' ').toUpperCase()} tone="blue" />
          </View>

          <Text style={styles.desc}>{product.description}</Text>

          {product.attributes.sizes && (
            <View style={styles.attrSection}>
              <Text style={styles.attrLabel}>Select Size</Text>
              <View style={styles.chipRow}>
                {product.attributes.sizes.map((s) => (
                  <Pressable
                    key={s}
                    onPress={() => setSelectedSize(s)}
                    style={[styles.chip, selectedSize === s && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, selectedSize === s && styles.chipTextActive]}>{s}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {product.attributes.colors && (
            <View style={styles.attrSection}>
              <Text style={styles.attrLabel}>Select Colour / Finish</Text>
              <View style={styles.chipRow}>
                {product.attributes.colors.map((c) => (
                  <Pressable
                    key={c}
                    onPress={() => setSelectedColor(c)}
                    style={[styles.chip, selectedColor === c && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, selectedColor === c && styles.chipTextActive]}>{c}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {/* Bulk Pricing Tiers */}
          <View style={styles.tierCard}>
            <Text style={styles.tierTitle}>Wholesale Bulk Pricing Tiers</Text>
            {product.bulkTiers.map((t) => (
              <View key={t.minQty} style={styles.tierRow}>
                <Text style={styles.tierQty}>{t.minQty}+ {product.unit}</Text>
                <Text style={styles.tierPrice}>{formatINR(t.price)} / {product.unit}</Text>
              </View>
            ))}
          </View>

          {/* Quantity & Live Total */}
          <View style={styles.qtyCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.attrLabel}>Order Quantity ({product.unit})</Text>
              <TextInput
                value={qtyText}
                onChangeText={setQtyText}
                keyboardType="number-pad"
                style={styles.qtyInput}
              />
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.totalLabel}>Estimated Subtotal</Text>
              <Text style={styles.totalVal}>{formatINR(lineTotal)}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.rfqBtn} onPress={() => setRfqVisible(true)}>
          <FileText size={18} color={COLORS.primary} />
          <Text style={styles.rfqBtnText}>Request Quote</Text>
        </Pressable>
        <Pressable style={styles.cartBtn} onPress={handleAddToCart}>
          <ShoppingCart size={18} color={COLORS.white} />
          <Text style={styles.cartBtnText}>Add to Cart</Text>
        </Pressable>
      </View>

      <Modal visible={rfqVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Request for Quotation (RFQ)</Text>
            <Text style={styles.modalSub}>{product.title} • {qty} {product.unit}</Text>

            <Text style={styles.attrLabel}>Delivery City / Location</Text>
            <TextInput value={rfqCity} onChangeText={setRfqCity} style={styles.modalInput} />

            <Text style={styles.attrLabel}>Target Unit Price (INR)</Text>
            <TextInput value={rfqTargetPrice} onChangeText={setRfqTargetPrice} keyboardType="numeric" style={styles.modalInput} />

            <View style={styles.modalActions}>
              <Pressable style={styles.cancelBtn} onPress={() => setRfqVisible(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.submitBtn} onPress={handleSendRfq}>
                <Text style={styles.submitText}>Submit RFQ</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.md, borderBottomWidth: 1, borderColor: COLORS.border },
  iconBtn: { padding: 4 },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  scroll: { paddingBottom: 24 },
  heroImg: { width: '100%', height: 230 },
  body: { padding: SPACING.lg, gap: 12 },
  storeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  storeLink: { fontSize: 13, fontWeight: '700', color: COLORS.primary, flex: 1 },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.text },
  price: { fontSize: 20, fontWeight: '900', color: COLORS.primary },
  unit: { fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  metaRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  desc: { fontSize: 13.5, color: COLORS.textSecondary, lineHeight: 20 },
  attrSection: { gap: 6 },
  attrLabel: { fontSize: 13, fontWeight: '700', color: COLORS.text },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.border },
  chipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.blush },
  chipText: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary },
  chipTextActive: { color: COLORS.primary },
  tierCard: { backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder, borderRadius: RADII.lg, padding: SPACING.md, gap: 6 },
  tierTitle: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  tierRow: { flexDirection: 'row', justifyContent: 'space-between' },
  tierQty: { fontSize: 12.5, color: COLORS.textSecondary },
  tierPrice: { fontSize: 13, fontWeight: '800', color: COLORS.primary },
  qtyCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: SPACING.md, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg },
  qtyInput: { marginTop: 4, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.sm, paddingHorizontal: 10, paddingVertical: 6, fontSize: 15, fontWeight: '700', width: 110 },
  totalLabel: { fontSize: 11, color: COLORS.textMuted },
  totalVal: { fontSize: 17, fontWeight: '900', color: COLORS.text, marginTop: 2 },
  footer: { flexDirection: 'row', padding: SPACING.md, gap: 10, borderTopWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.white },
  rfqBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, borderWidth: 1.5, borderColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 13 },
  rfqBtnText: { color: COLORS.primary, fontWeight: '800', fontSize: 14 },
  cartBtn: { flex: 1.2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 13 },
  cartBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 14 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: COLORS.white, borderTopLeftRadius: RADII.xl, borderTopRightRadius: RADII.xl, padding: SPACING.xl, gap: 10 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  modalSub: { fontSize: 13, color: COLORS.primary, fontWeight: '700', marginBottom: 4 },
  modalInput: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md, padding: 11, fontSize: 14 },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  cancelBtn: { flex: 1, paddingVertical: 13, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center' },
  cancelText: { fontWeight: '700', color: COLORS.textSecondary },
  submitBtn: { flex: 1, paddingVertical: 13, borderRadius: RADII.md, backgroundColor: COLORS.primary, alignItems: 'center' },
  submitText: { fontWeight: '800', color: COLORS.white },
});
