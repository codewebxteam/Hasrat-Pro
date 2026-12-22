import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  CheckCircle2,
  ChevronRight,
  FileText,
  Package,
  ShoppingBag,
  Store,
  XCircle,
} from 'lucide-react-native';
import { formatINR } from '@/shared';
import { HasratHeader, StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function OrdersAndQuotationsScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<'orders' | 'quotations'>('orders');

  const orders = useDemoStore((s) => s.orders);
  const rfqs = useDemoStore((s) => s.rfqs);
  const acceptQuotation = useDemoStore((s) => s.acceptQuotation);
  const rejectQuotation = useDemoStore((s) => s.rejectQuotation);

  const handleAccept = (rfqId: string) => {
    const order = acceptQuotation(rfqId);
    if (order) {
      Alert.alert('Order Created', `Order ${order.orderNumber} created from quotation.`);
      setTab('orders');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader />
      <View style={styles.headerBox}>
        <Text style={styles.heading}>Orders & Quotations</Text>
        <Text style={styles.sub}>
          Track your wholesale purchases and dealer quotation requests
        </Text>
      </View>

      {/* 2-Tab Switcher: Orders | Quotations */}
      <View style={styles.tabBar}>
        <Pressable
          onPress={() => setTab('orders')}
          style={[styles.tabBtn, tab === 'orders' && styles.tabBtnActive]}
        >
          <Package size={15} color={tab === 'orders' ? COLORS.white : COLORS.textSecondary} />
          <Text style={[styles.tabText, tab === 'orders' && styles.tabTextActive]}>
            Orders ({orders.length})
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setTab('quotations')}
          style={[styles.tabBtn, tab === 'quotations' && styles.tabBtnActive]}
        >
          <FileText size={15} color={tab === 'quotations' ? COLORS.white : COLORS.textSecondary} />
          <Text style={[styles.tabText, tab === 'quotations' && styles.tabTextActive]}>
            Quotations ({rfqs.length})
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {tab === 'orders' ? (
          orders.length === 0 ? (
            <View style={styles.emptyBox}>
              <View style={styles.emptyIcon}>
                <ShoppingBag size={32} color={COLORS.primary} />
              </View>
              <Text style={styles.emptyTitle}>No Orders Yet</Text>
              <Text style={styles.emptyText}>
                Purchase from Shops & Manufacturers to see your wholesale orders here immediately.
              </Text>
              <Pressable style={styles.browseBtn} onPress={() => router.push('/shops')}>
                <Store size={15} color={COLORS.white} />
                <Text style={styles.browseBtnText}>Browse Shops & Manufacturers</Text>
              </Pressable>
            </View>
          ) : (
            orders.map((po) => (
              <Pressable
                key={po.id}
                onPress={() => router.push(`/orders/${po.id}`)}
                style={styles.orderCard}
              >
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={styles.orderNum}>{po.orderNumber}</Text>
                    <Text style={styles.orderDate}>{po.createdAt}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end', gap: 4 }}>
                    <StatusBadge
                      label={po.classification.replace(/_/g, ' ').toUpperCase()}
                      tone="blue"
                    />
                    <Text style={styles.orderTotal}>{formatINR(po.grandTotal)}</Text>
                  </View>
                </View>

                {po.vendorOrders.map((vo) => (
                  <View key={vo.id} style={styles.vendorRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.vendorName}>
                        {vo.vendorOrderNumber} • {vo.storeName}
                      </Text>
                      <Text style={styles.vendorItems}>{vo.itemsSummary}</Text>
                    </View>
                    <StatusBadge label={vo.status.toUpperCase()} tone="green" />
                  </View>
                ))}

                <View style={styles.detailsRow}>
                  <Text style={styles.detailsText}>View Invoice & Tracking</Text>
                  <ChevronRight size={15} color={COLORS.primary} />
                </View>
              </Pressable>
            ))
          )
        ) : rfqs.length === 0 ? (
          <View style={styles.emptyBox}>
            <View style={styles.emptyIcon}>
              <FileText size={32} color={COLORS.primary} />
            </View>
            <Text style={styles.emptyTitle}>No Quotations Requested Yet</Text>
            <Text style={styles.emptyText}>
              Tap "Get Quote" on any Manufacturer or Shop item to see your quotation requests here.
            </Text>
            <Pressable style={styles.browseBtn} onPress={() => router.push('/shops')}>
              <Store size={15} color={COLORS.white} />
              <Text style={styles.browseBtnText}>Explore Wholesale Dealers</Text>
            </Pressable>
          </View>
        ) : (
          rfqs.map((rfq) => (
            <View key={rfq.id} style={styles.orderCard}>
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
              <Text style={styles.rfqTitle}>{rfq.productTitle}</Text>
              <Text style={styles.rfqMeta}>
                {rfq.storeName} • {rfq.requestedQty} {rfq.unit}
              </Text>
              <Text style={styles.rfqVariant}>{rfq.variantSummary}</Text>

              {rfq.quotation ? (
                <View style={styles.quoteBox}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.quoteNum}>{rfq.quotation.quotationNumber}</Text>
                    <Text style={styles.quoteTotal}>{formatINR(rfq.quotation.totalAmount)}</Text>
                  </View>
                  <Text style={styles.quoteDetail}>
                    Rate: {formatINR(rfq.quotation.unitPrice)}/{rfq.unit} • Delivery: {rfq.quotation.deliveryDays} days
                  </Text>
                  {rfq.status === 'quoted' && (
                    <View style={styles.quoteActions}>
                      <Pressable style={styles.rejectBtn} onPress={() => rejectQuotation(rfq.id)}>
                        <XCircle size={14} color={COLORS.primary} />
                        <Text style={styles.rejectText}>Reject</Text>
                      </Pressable>
                      <Pressable style={styles.acceptBtn} onPress={() => handleAccept(rfq.id)}>
                        <CheckCircle2 size={14} color={COLORS.white} />
                        <Text style={styles.acceptText}>Accept & Order</Text>
                      </Pressable>
                    </View>
                  )}
                </View>
              ) : (
                <Text style={styles.waiting}>Awaiting dealer quotation...</Text>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  headerBox: { paddingHorizontal: SPACING.md, paddingTop: 10 },
  heading: { fontSize: 20, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  tabBar: {
    flexDirection: 'row',
    marginHorizontal: SPACING.md,
    marginTop: 12,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 4,
    gap: 6,
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: RADII.md,
  },
  tabBtnActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.white },
  scroll: { padding: SPACING.md, gap: 12 },
  emptyBox: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xxl,
    marginTop: 10,
    gap: 10,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.blush,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  emptyText: { fontSize: 13, color: COLORS.textMuted, textAlign: 'center', lineHeight: 19 },
  browseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: RADII.md,
    marginTop: 4,
  },
  browseBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 13 },
  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: 10,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    paddingBottom: 10,
  },
  orderNum: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  orderDate: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 2 },
  orderTotal: { fontSize: 16, fontWeight: '900', color: COLORS.primary },
  vendorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.blush,
    borderRadius: RADII.md,
    padding: 10,
  },
  vendorName: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  vendorItems: { fontSize: 11.5, color: COLORS.textSecondary, marginTop: 2 },
  detailsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 4 },
  detailsText: { fontSize: 12.5, fontWeight: '700', color: COLORS.primary },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rfqNum: { fontSize: 12, fontWeight: '800', color: COLORS.primary },
  rfqTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  rfqMeta: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  rfqVariant: { fontSize: 11.5, color: COLORS.textMuted },
  quoteBox: {
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.md,
    padding: 10,
    gap: 5,
  },
  quoteNum: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  quoteTotal: { fontSize: 15, fontWeight: '900', color: COLORS.primary },
  quoteDetail: { fontSize: 12, color: COLORS.textSecondary },
  quoteActions: { flexDirection: 'row', gap: 8, marginTop: 6 },
  rejectBtn: {
    flex: 0.7,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  rejectText: { color: COLORS.primary, fontWeight: '800', fontSize: 12.5 },
  acceptBtn: {
    flex: 1.3,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  acceptText: { color: COLORS.white, fontWeight: '800', fontSize: 12.5 },
  waiting: { fontSize: 12, fontStyle: 'italic', color: COLORS.textMuted },
});
