import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowRight,
  Building2,
  ClipboardList,
  FileSpreadsheet,
  IndianRupee,
  PackagePlus,
  ShieldCheck,
  Star,
  TrendingUp,
  Truck,
} from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { HasratHeader, StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function SellerDashboardScreen() {
  const router = useRouter();
  const sellerStoreName = useDemoStore((s) => s.sellerStoreName);
  const selectedLocation = useDemoStore((s) => s.selectedLocation);
  const products = useDemoStore((s) => s.products);
  const orders = useDemoStore((s) => s.orders);
  const rfqs = useDemoStore((s) => s.rfqs);

  const allVendorOrders = orders.flatMap((po) => po.vendorOrders);
  const pendingRfqCount = rfqs.filter((r) => r.status === 'submitted').length;
  const totalOrderValue = allVendorOrders.reduce((sum, vo) => sum + vo.total, 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader showCart={false} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Store Header Banner */}
        <Pressable onPress={() => router.push('/(seller)/store')} style={styles.banner}>
          <View style={styles.storeIcon}>
            <Building2 size={22} color={COLORS.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.storeName} numberOfLines={1}>{sellerStoreName}</Text>
            <View style={styles.metaRow}>
              <Text style={styles.sub}>Manufacturer • {selectedLocation}</Text>
              <View style={styles.ratingPill}>
                <Star size={10} color="#F59E0B" fill="#F59E0B" />
                <Text style={styles.ratingText}>4.8</Text>
              </View>
            </View>
          </View>
          <View style={styles.verifiedPill}>
            <ShieldCheck size={13} color={COLORS.success} />
            <Text style={styles.verifiedText}>KYC Verified</Text>
          </View>
        </Pressable>

        {/* 4 KPI Cards */}
        <View style={styles.kpiGrid}>
          <Pressable style={styles.kpiCard} onPress={() => router.push('/(seller)/orders')}>
            <View style={styles.kpiTop}>
              <View style={[styles.kpiIcon, { backgroundColor: COLORS.primaryLight }]}>
                <IndianRupee size={16} color={COLORS.primary} />
              </View>
              <View style={styles.trendPill}>
                <TrendingUp size={10} color={COLORS.success} />
                <Text style={styles.trendText}>+18%</Text>
              </View>
            </View>
            <Text style={styles.kpiVal}>{formatINR(1245000)}</Text>
            <Text style={styles.kpiLabel}>Monthly Revenue</Text>
          </Pressable>

          <Pressable style={styles.kpiCard} onPress={() => router.push('/(seller)/orders')}>
            <View style={styles.kpiTop}>
              <View style={[styles.kpiIcon, { backgroundColor: COLORS.infoBg }]}>
                <Truck size={16} color={COLORS.info} />
              </View>
              <StatusBadge label="Live" tone="blue" />
            </View>
            <Text style={styles.kpiVal}>{allVendorOrders.length}</Text>
            <Text style={styles.kpiLabel}>Vendor Orders</Text>
          </Pressable>

          <Pressable style={styles.kpiCard} onPress={() => router.push('/(seller)/rfq')}>
            <View style={styles.kpiTop}>
              <View style={[styles.kpiIcon, { backgroundColor: COLORS.warningBg }]}>
                <FileSpreadsheet size={16} color={COLORS.warning} />
              </View>
              <StatusBadge label={`${rfqs.length} Total`} tone="amber" />
            </View>
            <Text style={styles.kpiVal}>{pendingRfqCount}</Text>
            <Text style={styles.kpiLabel}>Pending RFQs</Text>
          </Pressable>

          <Pressable style={styles.kpiCard} onPress={() => router.push('/(seller)/catalogue')}>
            <View style={styles.kpiTop}>
              <View style={[styles.kpiIcon, { backgroundColor: COLORS.successBg }]}>
                <PackagePlus size={16} color={COLORS.success} />
              </View>
              <StatusBadge label="Active" tone="green" />
            </View>
            <Text style={styles.kpiVal}>{products.length}</Text>
            <Text style={styles.kpiLabel}>Listed SKUs</Text>
          </Pressable>
        </View>

        {/* Payout Summary Card */}
        <Pressable style={styles.payoutCard} onPress={() => router.push('/(seller)/store')}>
          <View style={{ flex: 1 }}>
            <Text style={styles.payoutTitle}>Vendor Settlement Summary</Text>
            <Text style={styles.payoutSub}>Active Order Pipeline: {formatINR(totalOrderValue)}</Text>
          </View>
          <View style={styles.payoutBtn}>
            <Text style={styles.payoutBtnText}>Payouts</Text>
            <ArrowRight size={13} color={COLORS.white} />
          </View>
        </Pressable>

        {/* Quick Seller Actions */}
        <Text style={styles.sectionTitle}>Quick Seller Actions</Text>
        <View style={styles.actionGrid}>
          <Pressable style={styles.actionCard} onPress={() => router.push('/(seller)/catalogue')}>
            <PackagePlus size={18} color={COLORS.primary} />
            <Text style={styles.actionTitle}>+ Add Product / Service</Text>
            <Text style={styles.actionSub}>Set MOQ, variants & bulk pricing</Text>
          </Pressable>
          <Pressable style={styles.actionCard} onPress={() => router.push('/(seller)/rfq')}>
            <FileSpreadsheet size={18} color={COLORS.primary} />
            <Text style={styles.actionTitle}>Respond to RFQs</Text>
            <Text style={styles.actionSub}>Send formal B2B quotations</Text>
          </Pressable>
          <Pressable style={styles.actionCard} onPress={() => router.push('/(seller)/orders')}>
            <ClipboardList size={18} color={COLORS.primary} />
            <Text style={styles.actionTitle}>Pack & Dispatch</Text>
            <Text style={styles.actionSub}>Update tracking & invoices</Text>
          </Pressable>
          <Pressable style={styles.actionCard} onPress={() => router.push('/(seller)/store')}>
            <Building2 size={18} color={COLORS.primary} />
            <Text style={styles.actionTitle}>Store & KYC Docs</Text>
            <Text style={styles.actionSub}>GST, bank & warehouse settings</Text>
          </Pressable>
        </View>

        {/* Recent Incoming Order Preview */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Recent Incoming Orders</Text>
          <Pressable onPress={() => router.push('/(seller)/orders')}>
            <Text style={styles.sectionLink}>Manage All</Text>
          </Pressable>
        </View>
        {allVendorOrders.slice(0, 2).map((vo) => (
          <Pressable
            key={vo.id}
            onPress={() => router.push('/(seller)/orders')}
            style={styles.recentOrderCard}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.roTitle}>{vo.vendorOrderNumber} • {vo.storeCity}</Text>
              <Text style={styles.roItems} numberOfLines={1}>{vo.itemsSummary}</Text>
            </View>
            <View style={{ alignItems: 'flex-end', gap: 3 }}>
              <Text style={styles.roTotal}>{formatINR(vo.total)}</Text>
              <StatusBadge label={vo.status.toUpperCase()} tone="blue" />
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { padding: SPACING.md, gap: 12 },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 10,
  },
  storeIcon: { width: 42, height: 42, borderRadius: 12, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  storeName: { fontSize: 14.5, fontWeight: '800', color: COLORS.text },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  sub: { fontSize: 11.5, color: COLORS.textMuted },
  ratingPill: { flexDirection: 'row', alignItems: 'center', gap: 2, backgroundColor: '#FEF3C7', paddingHorizontal: 5, paddingVertical: 1, borderRadius: RADII.full },
  ratingText: { fontSize: 10, fontWeight: '800', color: '#B45309' },
  verifiedPill: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: COLORS.successBg, paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADII.full },
  verifiedText: { fontSize: 10.5, fontWeight: '700', color: COLORS.success },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kpiCard: {
    width: '48.4%',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 4,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  kpiTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kpiIcon: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  trendPill: { flexDirection: 'row', alignItems: 'center', gap: 2, backgroundColor: COLORS.successBg, paddingHorizontal: 6, paddingVertical: 2, borderRadius: RADII.full },
  trendText: { fontSize: 10, fontWeight: '800', color: COLORS.success },
  kpiVal: { fontSize: 17, fontWeight: '900', color: COLORS.text, marginTop: 6 },
  kpiLabel: { fontSize: 11.5, color: COLORS.textMuted, fontWeight: '600' },
  payoutCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', borderRadius: RADII.lg, padding: SPACING.md, gap: 10 },
  payoutTitle: { color: COLORS.white, fontSize: 14, fontWeight: '800' },
  payoutSub: { color: 'rgba(255,255,255,0.75)', fontSize: 11.5, marginTop: 2 },
  payoutBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 7, borderRadius: RADII.full },
  payoutBtnText: { color: COLORS.white, fontSize: 11.5, fontWeight: '800' },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 15.5, fontWeight: '800', color: COLORS.text },
  sectionLink: { fontSize: 12.5, fontWeight: '700', color: COLORS.primary },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  actionCard: {
    width: '48.4%',
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 4,
  },
  actionTitle: { fontSize: 13, fontWeight: '800', color: COLORS.primary, marginTop: 2 },
  actionSub: { fontSize: 11, color: COLORS.textSecondary },
  recentOrderCard: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md, padding: 12, gap: 10 },
  roTitle: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  roItems: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 2 },
  roTotal: { fontSize: 13, fontWeight: '800', color: COLORS.primary },
});
