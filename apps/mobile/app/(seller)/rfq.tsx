import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, Package, Send, X, XCircle } from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { HasratHeader, StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function SellerRfqScreen() {
  const rfqs = useDemoStore((s) => s.rfqs);
  const submitQuotationForRfq = useDemoStore((s) => s.submitQuotationForRfq);
  const rejectQuotation = useDemoStore((s) => s.rejectQuotation);

  const [filter, setFilter] = useState<'all' | 'submitted' | 'quoted' | 'accepted'>('all');
  const [activeRfqId, setActiveRfqId] = useState<string | null>(null);
  const [unitPrice, setUnitPrice] = useState('215');
  const [deliveryDays, setDeliveryDays] = useState('5');
  const [transport, setTransport] = useState('4500');

  const activeRfq = rfqs.find((r) => r.id === activeRfqId) ?? null;
  const filtered = rfqs.filter((r) => filter === 'all' || r.status === filter);

  const parsedUnit = parseFloat(unitPrice) || 0;
  const parsedTransport = parseFloat(transport) || 0;
  const liveSubtotal = parsedUnit * (activeRfq?.requestedQty ?? 0);
  const liveGst = Math.round(liveSubtotal * 0.18);
  const liveTotal = liveSubtotal + liveGst + 1500 + parsedTransport;

  const handleSendQuote = () => {
    if (!activeRfqId) return;
    submitQuotationForRfq(
      activeRfqId,
      parsedUnit || 215,
      parseInt(deliveryDays, 10) || 5,
      parsedTransport,
    );
    setActiveRfqId(null);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader showCart={false} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Incoming Buyer RFQs</Text>
        <Text style={styles.sub}>Review bulk enquiries and submit formal GST + transport quotations.</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {(
            [
              ['all', `All (${rfqs.length})`],
              ['submitted', 'Needs Quote'],
              ['quoted', 'Quoted'],
              ['accepted', 'Accepted'],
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

        {filtered.map((rfq) => (
          <View key={rfq.id} style={styles.card}>
            <View style={styles.rowBetween}>
              <Text style={styles.rfqNum}>{rfq.rfqNumber}</Text>
              <StatusBadge
                label={rfq.status.toUpperCase()}
                tone={
                  rfq.status === 'accepted'
                    ? 'green'
                    : rfq.status === 'quoted'
                    ? 'blue'
                    : rfq.status === 'rejected'
                    ? 'red'
                    : 'amber'
                }
              />
            </View>
            <Text style={styles.title}>{rfq.productTitle}</Text>
            <Text style={styles.buyerName}>Buyer: {rfq.buyerName}</Text>

            <View style={styles.metaChips}>
              <View style={styles.metaChip}>
                <Package size={12} color={COLORS.primary} />
                <Text style={styles.metaChipText}>{rfq.requestedQty} {rfq.unit}</Text>
              </View>
              <View style={styles.metaChip}>
                <MapPin size={12} color={COLORS.primary} />
                <Text style={styles.metaChipText}>{rfq.deliveryCity}</Text>
              </View>
            </View>

            <Text style={styles.variant}>{rfq.variantSummary}</Text>

            {rfq.targetPrice && (
              <Text style={styles.target}>
                Buyer Target Rate: {formatINR(rfq.targetPrice)} / {rfq.unit}
              </Text>
            )}

            {rfq.status === 'submitted' ? (
              <View style={styles.btnRow}>
                <Pressable style={styles.declineBtn} onPress={() => rejectQuotation(rfq.id)}>
                  <XCircle size={15} color={COLORS.primary} />
                  <Text style={styles.declineText}>Decline</Text>
                </Pressable>
                <Pressable
                  style={styles.quoteBtn}
                  onPress={() => {
                    setUnitPrice(String(rfq.targetPrice ?? 215));
                    setActiveRfqId(rfq.id);
                  }}
                >
                  <Send size={14} color={COLORS.white} />
                  <Text style={styles.quoteBtnText}>Submit Quotation</Text>
                </Pressable>
              </View>
            ) : rfq.quotation ? (
              <View style={styles.quotedBox}>
                <Text style={styles.quotedInfo}>
                  Sent {rfq.quotation.quotationNumber}: {formatINR(rfq.quotation.totalAmount)} ({rfq.quotation.deliveryDays} days)
                </Text>
              </View>
            ) : null}
          </View>
        ))}
      </ScrollView>

      <Modal visible={Boolean(activeRfqId)} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Submit Formal Quotation</Text>
              <Pressable onPress={() => setActiveRfqId(null)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <Text style={styles.modalSub}>
              {activeRfq?.productTitle} • {activeRfq?.requestedQty} {activeRfq?.unit}
            </Text>

            <Text style={styles.label}>Unit Price (INR)</Text>
            <TextInput value={unitPrice} onChangeText={setUnitPrice} keyboardType="numeric" style={styles.input} />
            <Text style={styles.label}>Delivery Timeline (Days)</Text>
            <TextInput value={deliveryDays} onChangeText={setDeliveryDays} keyboardType="number-pad" style={styles.input} />
            <Text style={styles.label}>Transportation Charges (INR)</Text>
            <TextInput value={transport} onChangeText={setTransport} keyboardType="numeric" style={styles.input} />

            <View style={styles.calcBox}>
              <View style={styles.rowBetween}><Text style={styles.calcLine}>Subtotal</Text><Text style={styles.calcLine}>{formatINR(liveSubtotal)}</Text></View>
              <View style={styles.rowBetween}><Text style={styles.calcLine}>GST (18%) + Packaging (₹1,500)</Text><Text style={styles.calcLine}>{formatINR(liveGst + 1500)}</Text></View>
              <View style={styles.rowBetween}><Text style={styles.calcTotal}>Total Quotation Value</Text><Text style={styles.calcTotal}>{formatINR(liveTotal)}</Text></View>
            </View>

            <Pressable style={styles.sendBtn} onPress={handleSendQuote}>
              <Text style={styles.sendText}>Send Quote to Buyer</Text>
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
  filterRow: { gap: 8, paddingVertical: 2 },
  fPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADII.full, backgroundColor: COLORS.surfaceMuted },
  fPillActive: { backgroundColor: COLORS.primary },
  fText: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary },
  fTextActive: { color: COLORS.white },
  card: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, padding: SPACING.md, gap: 6 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rfqNum: { fontSize: 12, fontWeight: '800', color: COLORS.primary },
  title: { fontSize: 14.5, fontWeight: '800', color: COLORS.text },
  buyerName: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary },
  metaChips: { flexDirection: 'row', gap: 8, marginTop: 2 },
  metaChip: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.blush, paddingHorizontal: 8, paddingVertical: 3, borderRadius: RADII.full },
  metaChipText: { fontSize: 11, fontWeight: '700', color: COLORS.primary },
  variant: { fontSize: 11.5, color: COLORS.textMuted },
  target: { fontSize: 12, fontWeight: '700', color: COLORS.warning },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 6 },
  declineBtn: { flex: 0.7, borderWidth: 1, borderColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  declineText: { color: COLORS.primary, fontWeight: '800', fontSize: 12.5 },
  quoteBtn: { flex: 1.3, backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
  quoteBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 12.5 },
  quotedBox: { backgroundColor: COLORS.infoBg, padding: 8, borderRadius: RADII.sm, marginTop: 4 },
  quotedInfo: { fontSize: 12, fontWeight: '700', color: COLORS.info },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: COLORS.white, borderTopLeftRadius: RADII.xl, borderTopRightRadius: RADII.xl, padding: SPACING.xl, gap: 8 },
  modalTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  modalSub: { fontSize: 12.5, fontWeight: '700', color: COLORS.primary },
  label: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md, padding: 10, fontSize: 14 },
  calcBox: { backgroundColor: COLORS.blush, borderRadius: RADII.md, padding: 10, gap: 4, marginTop: 4 },
  calcLine: { fontSize: 12, color: COLORS.textSecondary },
  calcTotal: { fontSize: 14, fontWeight: '900', color: COLORS.primary, marginTop: 2 },
  sendBtn: { paddingVertical: 13, borderRadius: RADII.md, backgroundColor: COLORS.primary, alignItems: 'center', marginTop: 4 },
  sendText: { fontWeight: '800', color: COLORS.white, fontSize: 14 },
});
