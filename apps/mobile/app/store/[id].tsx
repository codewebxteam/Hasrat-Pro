import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, MapPin, ShieldCheck, Star } from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { StatusBadge } from '@/components/common';
import { DEMO_STORES } from '@/constants/mockData';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function StoreDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const store = DEMO_STORES.find((s) => s.id === id) ?? DEMO_STORES[0]!;
  const products = useDemoStore((s) => s.products).filter((p) => p.storeId === store.id);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <Text style={styles.topTitle} numberOfLines={1}>Seller Digital Store</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headerCard}>
          <View style={styles.row}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>{store.logoInitials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{store.name}</Text>
              <View style={styles.locRow}>
                <MapPin size={13} color={COLORS.primary} />
                <Text style={styles.loc}>{store.city}, {store.state} • {store.businessType}</Text>
              </View>
            </View>
          </View>

          <Text style={styles.desc}>{store.description}</Text>

          <View style={styles.badges}>
            <View style={styles.verifiedPill}>
              <ShieldCheck size={14} color={COLORS.success} />
              <Text style={styles.verifiedText}>Verified Partner</Text>
            </View>
            <StatusBadge label={store.designCountLabel} tone="red" />
            <View style={styles.rating}>
              <Star size={14} color="#F59E0B" fill="#F59E0B" />
              <Text style={styles.ratingText}>{store.rating} ({store.reviewCount})</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Min Order</Text>
              <Text style={styles.statVal}>{formatINR(store.minOrderAmount)}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Max Capacity</Text>
              <Text style={styles.statVal}>{store.maxCapacity}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Store Catalogue ({products.length})</Text>
        {products.map((p) => (
          <Pressable
            key={p.id}
            onPress={() => router.push(`/product/${p.id}`)}
            style={styles.prodCard}
          >
            <Image source={{ uri: p.imageUrl }} style={styles.prodImg} />
            <View style={{ flex: 1, padding: 10, justifyContent: 'space-between' }}>
              <Text style={styles.prodTitle}>{p.title}</Text>
              <View style={styles.rowBetween}>
                <Text style={styles.prodPrice}>{formatINR(p.price)} / {p.unit}</Text>
                <StatusBadge label={`MOQ ${p.moq}`} tone="red" />
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  topBar: { flexDirection: 'row', alignItems: 'center', padding: SPACING.md, gap: 10, borderBottomWidth: 1, borderColor: COLORS.border },
  backBtn: { padding: 4 },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  scroll: { padding: SPACING.md, gap: 14 },
  headerCard: {
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: 12,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 52, height: 52, borderRadius: RADII.md, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  logoText: { color: COLORS.white, fontWeight: '900', fontSize: 18 },
  name: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  loc: { fontSize: 12, color: COLORS.textSecondary },
  desc: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 18 },
  badges: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  verifiedPill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.successBg, paddingHorizontal: 8, paddingVertical: 3, borderRadius: RADII.full },
  verifiedText: { fontSize: 11, fontWeight: '700', color: COLORS.success },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 3, marginLeft: 'auto' },
  ratingText: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: { flex: 1, backgroundColor: COLORS.white, borderRadius: RADII.md, padding: 10, borderWidth: 1, borderColor: COLORS.border },
  statLabel: { fontSize: 11, color: COLORS.textMuted },
  statVal: { fontSize: 13, fontWeight: '800', color: COLORS.text, marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  prodCard: { flexDirection: 'row', borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, overflow: 'hidden' },
  prodImg: { width: 96, height: 96 },
  prodTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  prodPrice: { fontSize: 14, fontWeight: '800', color: COLORS.primary },
});
