import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle2, FileText, Headphones, Truck, X } from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import type { DemoVendorOrder } from '@/constants/mockData';
import { COLORS, RADII, SPACING } from '@/theme';

const STEPS: DemoVendorOrder['status'][] = ['confirmed', 'processing', 'packed', 'dispatched', 'delivered'];

export default function OrderDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const orders = useDemoStore((s) => s.orders);
  const order = orders.find((o) => o.id === id) ?? orders[0]!;

  const [invoiceVo, setInvoiceVo] = useState<DemoVendorOrder | null>(null);
  const [trackingVo, setTrackingVo] = useState<DemoVendorOrder | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={{ padding: 4 }}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <Text style={styles.topTitle}>Order {order.orderNumber}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Parent Checkout Total</Text>
          <Text style={styles.summaryTotal}>{formatINR(order.grandTotal)}</Text>
          <StatusBadge label={`${order.vendorOrders.length} Independent Vendor Orders`} tone="red" />
        </View>

        {order.vendorOrders.map((vo) => {
          const stepIndex = Math.max(0, STEPS.indexOf(vo.status));
          return (
            <View key={vo.id} style={styles.vendorCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.voTitle}>{vo.vendorOrderNumber} • {vo.storeName}</Text>
                <StatusBadge label={vo.status.toUpperCase()} tone="blue" />
              </View>
              <Text style={styles.voItems}>{vo.itemsSummary}</Text>

              {/* Step Progress Bar */}
              <View style={styles.stepRow}>
                {STEPS.map((st, idx) => {
                  const done = idx <= stepIndex;
                  return (
                    <View key={st} style={styles.stepItem}>
                      <View style={[styles.stepDot, done && styles.stepDotDone]} />
                      <Text style={[styles.stepLabel, done && styles.stepLabelDone]} numberOfLines={1}>
                        {st}
                      </Text>
                    </View>
                  );
                })}
              </View>

              <View style={styles.breakdown}>
                <Text style={styles.bLine}>Subtotal: {formatINR(vo.subtotal)}</Text>
                <Text style={styles.bLine}>GST: {formatINR(vo.gstAmount)}</Text>
                <Text style={styles.bTotal}>Vendor Total: {formatINR(vo.total)}</Text>
              </View>

              <View style={styles.actions}>
                <Pressable style={styles.actionBtn} onPress={() => setInvoiceVo(vo)}>
                  <FileText size={15} color={COLORS.primary} />
                  <Text style={styles.actionText}>{vo.invoiceNumber}</Text>
                </Pressable>
                <Pressable style={styles.actionBtn} onPress={() => setTrackingVo(vo)}>
                  <Truck size={15} color={COLORS.primary} />
                  <Text style={styles.actionText}>{vo.trackingId ?? 'Track Shipment'}</Text>
                </Pressable>
              </View>
            </View>
          );
        })}

        <Pressable
          style={styles.supportBtn}
          onPress={() => router.push('/(buyer)/chat')}
        >
          <Headphones size={17} color={COLORS.primary} />
          <Text style={styles.supportText}>Need Help? Contact Hasrat Support</Text>
        </Pressable>
      </ScrollView>

      {/* Invoice Modal */}
      <Modal visible={Boolean(invoiceVo)} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Tax Invoice {invoiceVo?.invoiceNumber}</Text>
              <Pressable onPress={() => setInvoiceVo(null)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <Text style={styles.modalMeta}>Seller: {invoiceVo?.storeName}</Text>
            <Text style={styles.modalMeta}>Order Ref: {invoiceVo?.vendorOrderNumber}</Text>
            <View style={styles.invoiceBox}>
              <View style={styles.rowBetween}><Text style={styles.bLine}>Taxable Subtotal</Text><Text style={styles.bLine}>{formatINR(invoiceVo?.subtotal ?? 0)}</Text></View>
              <View style={styles.rowBetween}><Text style={styles.bLine}>GST Breakdown</Text><Text style={styles.bLine}>{formatINR(invoiceVo?.gstAmount ?? 0)}</Text></View>
              <View style={styles.rowBetween}><Text style={styles.bTotal}>Invoice Total</Text><Text style={styles.bTotal}>{formatINR(invoiceVo?.total ?? 0)}</Text></View>
            </View>
            <Pressable
              style={styles.primaryBtn}
              onPress={() => {
                Alert.alert('PDF Ready', `${invoiceVo?.invoiceNumber}.pdf downloaded (Demo).`);
                setInvoiceVo(null);
              }}
            >
              <Text style={styles.primaryBtnText}>Download PDF Invoice</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Shipment Tracking Modal */}
      <Modal visible={Boolean(trackingVo)} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Shipment Tracking</Text>
              <Pressable onPress={() => setTrackingVo(null)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <Text style={styles.modalMeta}>Carrier: {trackingVo?.carrier ?? 'Assigned on Dispatch'}</Text>
            <Text style={styles.modalMeta}>Tracking ID: {trackingVo?.trackingId ?? 'Pending Pickup'}</Text>
            <View style={styles.timeline}>
              {['Order Confirmed by Seller', 'Packed & QC Checked', 'In Transit to Delivery Hub'].map((ev, i) => (
                <View key={ev} style={styles.tlRow}>
                  <CheckCircle2 size={16} color={i < 2 || trackingVo?.status === 'dispatched' ? COLORS.success : COLORS.textMuted} />
                  <Text style={styles.tlText}>{ev}</Text>
                </View>
              ))}
            </View>
            <Pressable style={styles.primaryBtn} onPress={() => setTrackingVo(null)}>
              <Text style={styles.primaryBtnText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  topBar: { flexDirection: 'row', alignItems: 'center', padding: SPACING.md, gap: 10, borderBottomWidth: 1, borderColor: COLORS.border },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  scroll: { padding: SPACING.md, gap: 12 },
  summaryCard: { backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder, borderRadius: RADII.lg, padding: SPACING.lg, gap: 6 },
  summaryLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },
  summaryTotal: { fontSize: 22, fontWeight: '900', color: COLORS.primary },
  vendorCard: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, padding: SPACING.md, gap: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  voTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text, flex: 1 },
  voItems: { fontSize: 12.5, color: COLORS.textSecondary },
  stepRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 },
  stepItem: { alignItems: 'center', flex: 1, gap: 3 },
  stepDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.border },
  stepDotDone: { backgroundColor: COLORS.primary },
  stepLabel: { fontSize: 9, color: COLORS.textMuted, textTransform: 'capitalize' },
  stepLabelDone: { color: COLORS.primary, fontWeight: '800' },
  breakdown: { backgroundColor: COLORS.surface, borderRadius: RADII.md, padding: 10, gap: 3 },
  bLine: { fontSize: 12, color: COLORS.textMuted },
  bTotal: { fontSize: 13.5, fontWeight: '800', color: COLORS.text, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 4 },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, borderWidth: 1, borderColor: COLORS.blushBorder, backgroundColor: COLORS.blush, borderRadius: RADII.md, paddingVertical: 9 },
  actionText: { fontSize: 11.5, fontWeight: '700', color: COLORS.primary },
  supportBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 13, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.blushBorder, backgroundColor: COLORS.blush },
  supportText: { color: COLORS.primary, fontWeight: '800', fontSize: 13 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: COLORS.white, borderTopLeftRadius: RADII.xl, borderTopRightRadius: RADII.xl, padding: SPACING.xl, gap: 10 },
  modalTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  modalMeta: { fontSize: 13, color: COLORS.textSecondary },
  invoiceBox: { backgroundColor: COLORS.blush, borderRadius: RADII.md, padding: 12, gap: 6 },
  timeline: { gap: 10, paddingVertical: 8 },
  tlRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tlText: { fontSize: 13, fontWeight: '600', color: COLORS.text },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 13, alignItems: 'center', marginTop: 6 },
  primaryBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 14 },
});
