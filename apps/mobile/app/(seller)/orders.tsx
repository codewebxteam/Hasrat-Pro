import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FileText, PackageCheck, Truck, X } from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { HasratHeader, StatusBadge } from '@/components/common';
import type { DemoVendorOrder } from '@/constants/mockData';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

const STEPS: DemoVendorOrder['status'][] = ['confirmed', 'processing', 'packed', 'dispatched', 'delivered'];

export default function SellerOrdersScreen() {
  const orders = useDemoStore((s) => s.orders);
  const advanceVendorOrderStatus = useDemoStore((s) => s.advanceVendorOrderStatus);
  const [filter, setFilter] = useState<'all' | 'to_pack' | 'dispatched' | 'delivered'>('all');
  const [invoiceVo, setInvoiceVo] = useState<DemoVendorOrder | null>(null);

  const vendorRows = orders.flatMap((po) =>
    po.vendorOrders.map((vo) => ({ parentOrderId: po.id, parentNumber: po.orderNumber, vo })),
  );

  const filtered = vendorRows.filter(({ vo }) => {
    if (filter === 'all') return true;
    if (filter === 'to_pack') return vo.status === 'confirmed' || vo.status === 'processing' || vo.status === 'packed';
    if (filter === 'dispatched') return vo.status === 'dispatched' || vo.status === 'in_transit';
    return vo.status === 'delivered';
  });

  const totalPayout = vendorRows.reduce((s, r) => s + r.vo.total, 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader showCart={false} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Seller Orders & Dispatch</Text>
        <Text style={styles.sub}>Manage packing, dispatch, tracking IDs & GST invoices independently.</Text>

        {/* Summary Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statVal}>{vendorRows.length}</Text>
            <Text style={styles.statLbl}>Total Orders</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statVal}>
              {vendorRows.filter((r) => r.vo.status !== 'delivered').length}
            </Text>
            <Text style={styles.statLbl}>Pending Action</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statVal}>{formatINR(totalPayout)}</Text>
            <Text style={styles.statLbl}>Total Payout</Text>
          </View>
        </View>

        {/* Filter Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {(
            [
              ['all', 'All Orders'],
              ['to_pack', 'Packing Queue'],
              ['dispatched', 'Dispatched'],
              ['delivered', 'Delivered'],
            ] as const
          ).map(([key, label]) => (
            <Pressable
              key={key}
              onPress={() => setFilter(key)}
              style={[styles.fPill, filter === key && styles.fPillActive]}
            >
              <Text style={[styles.fText, filter === key && styles.fTextActive]}>{label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {filtered.map(({ parentOrderId, parentNumber, vo }) => {
          const stepIndex = Math.max(0, STEPS.indexOf(vo.status));
          return (
            <View key={vo.id} style={styles.card}>
              <View style={styles.rowBetween}>
                <Text style={styles.voNum}>{vo.vendorOrderNumber} • {parentNumber}</Text>
                <StatusBadge
                  label={vo.status.toUpperCase()}
                  tone={vo.status === 'delivered' ? 'green' : vo.status === 'dispatched' ? 'blue' : 'amber'}
                />
              </View>
              <Text style={styles.items}>{vo.itemsSummary}</Text>

              {/* Step Progress */}
              <View style={styles.stepRow}>
                {STEPS.map((st, idx) => {
                  const done = idx <= stepIndex;
                  return (
                    <View key={st} style={styles.stepItem}>
                      <View style={[styles.stepDot, done && styles.stepDotDone]} />
                      <Text style={[styles.stepLabel, done && styles.stepLabelDone]} numberOfLines={1}>{st}</Text>
                    </View>
                  );
                })}
              </View>

              <View style={styles.payoutRow}>
                <Text style={styles.total}>Payout: {formatINR(vo.total)}</Text>
                <Pressable onPress={() => setInvoiceVo(vo)} style={styles.invBtn}>
                  <FileText size={13} color={COLORS.primary} />
                  <Text style={styles.invText}>{vo.invoiceNumber}</Text>
                </Pressable>
              </View>

              {vo.trackingId && (
                <View style={styles.trackPill}>
                  <Truck size={13} color={COLORS.info} />
                  <Text style={styles.tracking}>
                    {vo.carrier ?? 'Hasrat Logistics'}: {vo.trackingId}
                  </Text>
                </View>
              )}

              <View style={styles.btnRow}>
                {vo.status === 'confirmed' || vo.status === 'processing' ? (
                  <Pressable
                    style={styles.actionBtn}
                    onPress={() => advanceVendorOrderStatus(parentOrderId, vo.id, 'packed')}
                  >
                    <PackageCheck size={15} color={COLORS.white} />
                    <Text style={styles.actionText}>Mark Packed</Text>
                  </Pressable>
                ) : null}
                {vo.status === 'packed' ? (
                  <Pressable
                    style={styles.actionBtn}
                    onPress={() => advanceVendorOrderStatus(parentOrderId, vo.id, 'dispatched')}
                  >
                    <Truck size={15} color={COLORS.white} />
                    <Text style={styles.actionText}>Dispatch & Generate Tracking</Text>
                  </Pressable>
                ) : null}
                {vo.status === 'dispatched' ? (
                  <Pressable
                    style={[styles.actionBtn, { backgroundColor: COLORS.success }]}
                    onPress={() => advanceVendorOrderStatus(parentOrderId, vo.id, 'delivered')}
                  >
                    <Text style={styles.actionText}>Mark Delivered</Text>
                  </Pressable>
                ) : null}
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Invoice Modal */}
      <Modal visible={Boolean(invoiceVo)} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Seller Invoice {invoiceVo?.invoiceNumber}</Text>
              <Pressable onPress={() => setInvoiceVo(null)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <Text style={styles.modalMeta}>Vendor Order: {invoiceVo?.vendorOrderNumber}</Text>
            <View style={styles.invBox}>
              <View style={styles.rowBetween}><Text style={styles.bLine}>Taxable Subtotal</Text><Text style={styles.bLine}>{formatINR(invoiceVo?.subtotal ?? 0)}</Text></View>
              <View style={styles.rowBetween}><Text style={styles.bLine}>GST Amount</Text><Text style={styles.bLine}>{formatINR(invoiceVo?.gstAmount ?? 0)}</Text></View>
              <View style={styles.rowBetween}><Text style={styles.bTotal}>Net Vendor Total</Text><Text style={styles.bTotal}>{formatINR(invoiceVo?.total ?? 0)}</Text></View>
            </View>
            <Pressable
              style={styles.primaryBtn}
              onPress={() => {
                Alert.alert('Invoice Shared', `${invoiceVo?.invoiceNumber}.pdf ready (Demo).`);
                setInvoiceVo(null);
              }}
            >
              <Text style={styles.primaryBtnText}>Download / Share Invoice PDF</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { padding: SPACING.md, gap: 10 },
  heading: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 12, color: COLORS.textMuted },
  statsRow: { flexDirection: 'row', gap: 8 },
  statCard: { flex: 1, backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder, borderRadius: RADII.md, padding: 10, alignItems: 'center' },
  statVal: { fontSize: 13.5, fontWeight: '900', color: COLORS.primary },
  statLbl: { fontSize: 10, fontWeight: '700', color: COLORS.textMuted, marginTop: 2 },
  filterRow: { gap: 8, paddingVertical: 2 },
  fPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADII.full, backgroundColor: COLORS.surfaceMuted },
  fPillActive: { backgroundColor: COLORS.primary },
  fText: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary },
  fTextActive: { color: COLORS.white },
  card: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, padding: SPACING.md, gap: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  voNum: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  items: { fontSize: 12.5, color: COLORS.textSecondary },
  stepRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 2 },
  stepItem: { alignItems: 'center', flex: 1, gap: 3 },
  stepDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: COLORS.border },
  stepDotDone: { backgroundColor: COLORS.primary },
  stepLabel: { fontSize: 9, color: COLORS.textMuted, textTransform: 'capitalize' },
  stepLabelDone: { color: COLORS.primary, fontWeight: '800' },
  payoutRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderColor: COLORS.border, paddingTop: 8 },
  total: { fontSize: 13.5, fontWeight: '800', color: COLORS.primary },
  invBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.blush, paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADII.sm, borderWidth: 1, borderColor: COLORS.blushBorder },
  invText: { fontSize: 11, fontWeight: '700', color: COLORS.primary },
  trackPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: COLORS.infoBg, paddingHorizontal: 10, paddingVertical: 6, borderRadius: RADII.sm },
  tracking: { fontSize: 11.5, color: COLORS.info, fontWeight: '700' },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 2 },
  actionBtn: { flex: 1, backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  actionText: { color: COLORS.white, fontWeight: '800', fontSize: 12.5 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: COLORS.white, borderTopLeftRadius: RADII.xl, borderTopRightRadius: RADII.xl, padding: SPACING.xl, gap: 10 },
  modalTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  modalMeta: { fontSize: 13, color: COLORS.textSecondary },
  invBox: { backgroundColor: COLORS.blush, borderRadius: RADII.md, padding: 12, gap: 6 },
  bLine: { fontSize: 12.5, color: COLORS.textMuted },
  bTotal: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 13, alignItems: 'center' },
  primaryBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 14 },
});
