import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Minus, Plus, Store, Trash2 } from 'lucide-react-native';
import { classifyOrderAmount, formatINR } from '@marketplace/shared';
import { StatusBadge } from '@/components/common';
import { useDemoStore, type DemoCartItem } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function CartScreen() {
  const router = useRouter();
  const cart = useDemoStore((s) => s.cart);
  const updateCartQty = useDemoStore((s) => s.updateCartQty);
  const removeFromCart = useDemoStore((s) => s.removeFromCart);
  const checkoutCart = useDemoStore((s) => s.checkoutCart);

  const grouped = new Map<string, DemoCartItem[]>();
  for (const item of cart) {
    const list = grouped.get(item.product.storeName) ?? [];
    list.push(item);
    grouped.set(item.product.storeName, list);
  }

  const grandTotal = cart.reduce(
    (sum, i) => sum + i.product.price * i.quantity * (1 + i.product.gstPercent / 100),
    0,
  );
  const classification = classifyOrderAmount(grandTotal);

  const handleCheckout = () => {
    const order = checkoutCart();
    if (!order) return;
    Alert.alert(
      'Multi-Vendor Order Placed',
      `Parent Order ${order.orderNumber} created with ${order.vendorOrders.length} independent vendor orders, invoices & shipments.`,
      [{ text: 'View Orders', onPress: () => router.replace('/(buyer)/orders') }],
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={{ padding: 4 }}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <Text style={styles.topTitle}>Multi-Vendor Cart ({cart.length})</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {cart.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Pressable style={styles.browseBtn} onPress={() => router.replace('/(buyer)/categories')}>
              <Text style={styles.browseBtnText}>Browse Products</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={styles.infoBanner}>
              <Text style={styles.infoText}>
                Each seller generates a separate Vendor Order, Invoice & Shipment ID automatically.
              </Text>
            </View>

            {Array.from(grouped.entries()).map(([storeName, items]) => {
              const vendorSubtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
              return (
                <View key={storeName} style={styles.vendorCard}>
                  <View style={styles.vendorHeader}>
                    <Store size={16} color={COLORS.primary} />
                    <Text style={styles.vendorName}>{storeName}</Text>
                    <StatusBadge label="Separate Order" tone="red" />
                  </View>

                  {items.map((item) => (
                    <View key={item.product.id} style={styles.itemRow}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.itemTitle}>{item.product.title}</Text>
                        <Text style={styles.itemVariant}>{item.selectedVariant}</Text>
                        <Text style={styles.itemPrice}>
                          {formatINR(item.product.price)} / {item.product.unit}
                        </Text>
                      </View>
                      <View style={styles.qtyControls}>
                        <Pressable
                          onPress={() => updateCartQty(item.product.id, item.quantity - 10)}
                          style={styles.qtyBtn}
                        >
                          <Minus size={14} color={COLORS.text} />
                        </Pressable>
                        <Text style={styles.qtyVal}>{item.quantity}</Text>
                        <Pressable
                          onPress={() => updateCartQty(item.product.id, item.quantity + 10)}
                          style={styles.qtyBtn}
                        >
                          <Plus size={14} color={COLORS.text} />
                        </Pressable>
                        <Pressable onPress={() => removeFromCart(item.product.id)} style={{ marginLeft: 4 }}>
                          <Trash2 size={16} color={COLORS.textMuted} />
                        </Pressable>
                      </View>
                    </View>
                  ))}

                  <View style={styles.vendorFooter}>
                    <Text style={styles.vendorSubLabel}>Vendor Subtotal (excl. GST)</Text>
                    <Text style={styles.vendorSubVal}>{formatINR(vendorSubtotal)}</Text>
                  </View>
                </View>
              );
            })}
          </>
        )}
      </ScrollView>

      {cart.length > 0 && (
        <View style={styles.checkoutBar}>
          <View>
            <StatusBadge label={classification.replace(/_/g, ' ').toUpperCase()} tone="blue" />
            <Text style={styles.grandTotal}>{formatINR(grandTotal)} <Text style={styles.incl}>(incl. GST)</Text></Text>
          </View>
          <Pressable style={styles.checkoutBtn} onPress={handleCheckout}>
            <Text style={styles.checkoutText}>Place Order</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  topBar: { flexDirection: 'row', alignItems: 'center', padding: SPACING.md, gap: 10, borderBottomWidth: 1, borderColor: COLORS.border },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  scroll: { padding: SPACING.md, gap: 12 },
  infoBanner: { backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder, borderRadius: RADII.md, padding: 10 },
  infoText: { fontSize: 12, color: COLORS.primary, fontWeight: '700' },
  vendorCard: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, padding: SPACING.md, gap: 10 },
  vendorHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, borderBottomWidth: 1, borderColor: COLORS.border, paddingBottom: 8 },
  vendorName: { flex: 1, fontSize: 13, fontWeight: '800', color: COLORS.text },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  itemTitle: { fontSize: 13.5, fontWeight: '700', color: COLORS.text },
  itemVariant: { fontSize: 11.5, color: COLORS.textMuted },
  itemPrice: { fontSize: 12.5, fontWeight: '700', color: COLORS.primary, marginTop: 2 },
  qtyControls: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  qtyBtn: { width: 26, height: 26, borderRadius: 6, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  qtyVal: { fontSize: 13, fontWeight: '800', minWidth: 28, textAlign: 'center' },
  vendorFooter: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderColor: COLORS.border, paddingTop: 8 },
  vendorSubLabel: { fontSize: 12, color: COLORS.textMuted },
  vendorSubVal: { fontSize: 13.5, fontWeight: '800', color: COLORS.text },
  checkoutBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.md, borderTopWidth: 1, borderColor: COLORS.border },
  grandTotal: { fontSize: 18, fontWeight: '900', color: COLORS.text, marginTop: 4 },
  incl: { fontSize: 11, fontWeight: '500', color: COLORS.textMuted },
  checkoutBtn: { backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingHorizontal: 22, paddingVertical: 14 },
  checkoutText: { color: COLORS.white, fontWeight: '800', fontSize: 14 },
  emptyBox: { alignItems: 'center', paddingVertical: 60, gap: 14 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textMuted },
  browseBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 20, paddingVertical: 12, borderRadius: RADII.md },
  browseBtnText: { color: COLORS.white, fontWeight: '800' },
});
