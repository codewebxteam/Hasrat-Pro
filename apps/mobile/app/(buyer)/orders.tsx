import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronRight, PackageCheck, ShoppingCart, Truck } from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { HasratHeader, StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function BuyerOrdersScreen() {
  const router = useRouter();
  const orders = useDemoStore((s) => s.orders);
  const cartCount = useDemoStore((s) => s.cart.length);
  const [filter, setFilter] = useState<'all' | 'active' | 'delivered'>('all');

  const filteredOrders = orders.filter((po) => {
    if (filter === 'all') return true;
    if (filter === 'delivered') return po.vendorOrders.every((v) => v.status === 'delivered');
    return po.vendorOrders.some((v) => v.status !== 'delivered');
  });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader showCart />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.heading}>My Bookings & Orders</Text>
            <Text style={styles.sub}>
              Each seller has an independent Vendor Order, Invoice & Tracking ID.
            </Text>
          </View>
          {cartCount > 0 && (
            <Pressable style={styles.cartPill} onPress={() => router.push('/cart')}>
              <ShoppingCart size={14} color={COLORS.white} />
              <Text style={styles.cartPillText}>Cart ({cartCount})</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statVal}>{orders.length}</Text>
            <Text style={styles.statLabel}>Parent Orders</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statVal}>{orders.reduce((s, o) => s + o.vendorOrders.length, 0)}</Text>
            <Text style={styles.statLabel}>Vendor Orders</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statVal}>{formatINR(orders.reduce((s, o) => s + o.grandTotal, 0))}</Text>
            <Text style={styles.statLabel}>Total Value</Text>
          </View>
        </View>

        <View style={styles.tabRow}>
          {(['all', 'active', 'delivered'] as const).map((t) => (
            <Pressable
              key={t}
              onPress={() => setFilter(t)}
              style={[styles.tabPill, filter === t && styles.tabPillActive]}
            >
              <Text style={[styles.tabText, filter === t && styles.tabTextActive]}>
                {t === 'all' ? `All (${orders.length})` : t === 'active' ? 'In Progress' : 'Delivered'}
              </Text>
            </Pressable>
          ))}
        </View>

        {filteredOrders.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No bookings in this status yet.</Text>
            <Pressable style={styles.browseBtn} onPress={() => router.push('/(buyer)/categories')}>
              <Text style={styles.browseText}>Browse Services & Bulk Lots</Text>
            </Pressable>
          </View>
        ) : (
          filteredOrders.map((po) => (
            <Pressable
              key={po.id}
              onPress={() => router.push(`/orders/${po.id}`)}
              style={styles.parentCard}
            >
              <View style={styles.parentHeader}>
                <View>
                  <Text style={styles.orderNum}>{po.orderNumber}</Text>
                  <Text style={styles.date}>{po.createdAt}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 4 }}>
                  <StatusBadge label={po.classification.replace(/_/g, ' ').toUpperCase()} tone="blue" />
                  <Text style={styles.grandTotal}>{formatINR(po.grandTotal)}</Text>
                </View>
              </View>

              <View style={styles.vendorList}>
                {po.vendorOrders.map((vo) => (
                  <View key={vo.id} style={styles.vendorRow}>
                    <View style={styles.vendorIcon}>
                      {vo.status === 'dispatched' || vo.status === 'delivered' ? (
                        <Truck size={15} color={COLORS.primary} />
                      ) : (
                        <PackageCheck size={15} color={COLORS.primary} />
                      )}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.vendorTitle}>
                        {vo.vendorOrderNumber} • {vo.storeName}
                      </Text>
                      <Text style={styles.vendorItems} numberOfLines={1}>
                        {vo.itemsSummary}
                      </Text>
                    </View>
                    <View style={{ alignItems: 'flex-end', gap: 2 }}>
                      <Text style={styles.vendorTotal}>{formatINR(vo.total)}</Text>
                      <StatusBadge
                        label={vo.status.toUpperCase()}
                        tone={vo.status === 'delivered' ? 'green' : vo.status === 'dispatched' ? 'blue' : 'amber'}
                      />
                    </View>
                  </View>
                ))}
              </View>

              <View style={styles.viewDetailsRow}>
                <Text style={styles.viewDetailsText}>View Separate Invoices & Live Tracking</Text>
                <ChevronRight size={16} color={COLORS.primary} />
              </View>
            </Pressable>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { padding: SPACING.md, gap: 12 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  heading: { fontSize: 19, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 2 },
  cartPill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: COLORS.primary, paddingHorizontal: 10, paddingVertical: 7, borderRadius: RADII.full },
  cartPillText: { color: COLORS.white, fontSize: 11.5, fontWeight: '800' },
  statsRow: { flexDirection: 'row', gap: 8 },
  statCard: { flex: 1, backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder, borderRadius: RADII.md, padding: 10, alignItems: 'center' },
  statVal: { fontSize: 13.5, fontWeight: '900', color: COLORS.primary },
  statLabel: { fontSize: 10, fontWeight: '700', color: COLORS.textMuted, marginTop: 2 },
  tabRow: { flexDirection: 'row', gap: 8 },
  tabPill: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: RADII.full, backgroundColor: COLORS.surfaceMuted },
  tabPillActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.white },
  emptyBox: { alignItems: 'center', paddingVertical: 40, gap: 12 },
  emptyText: { fontSize: 14, color: COLORS.textMuted },
  browseBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: RADII.md },
  browseText: { color: COLORS.white, fontWeight: '800', fontSize: 13 },
  parentCard: {
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 10,
  },
  parentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    paddingBottom: 10,
  },
  orderNum: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  date: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 2 },
  grandTotal: { fontSize: 16, fontWeight: '900', color: COLORS.primary },
  vendorList: { gap: 8 },
  vendorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.blush,
    borderRadius: RADII.md,
    padding: 10,
  },
  vendorIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vendorTitle: { fontSize: 12.5, fontWeight: '800', color: COLORS.text },
  vendorItems: { fontSize: 11, color: COLORS.textMuted, marginTop: 1 },
  vendorTotal: { fontSize: 12.5, fontWeight: '800', color: COLORS.text },
  viewDetailsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 4, paddingTop: 4 },
  viewDetailsText: { fontSize: 12.5, fontWeight: '700', color: COLORS.primary },
});
