import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, ArrowRight, MapPin, Phone, Star, Store } from 'lucide-react-native';
import { SearchBar, StatusBadge } from '@/components/common';
import { DEMO_WHOLESALE_DEALERS, type WholesaleCategory } from '@/constants/wholesaleData';
import { COLORS, RADII, SPACING } from '@/theme';

const CATEGORIES: ('All' | WholesaleCategory)[] = [
  'All',
  'Saree',
  'Mens Wear',
  'Womens Wear',
  'Shoes',
];

export default function WholesaleShopsScreen() {
  const router = useRouter();
  const [selectedCat, setSelectedCat] = useState<'All' | WholesaleCategory>('All');
  const [search, setSearch] = useState('');

  const filtered = DEMO_WHOLESALE_DEALERS.filter((d) => {
    const matchCat = selectedCat === 'All' || d.category === selectedCat;
    const matchQ =
      !search.trim() ||
      d.shopName.toLowerCase().includes(search.toLowerCase()) ||
      d.ownerName.toLowerCase().includes(search.toLowerCase()) ||
      d.city.toLowerCase().includes(search.toLowerCase()) ||
      d.category.toLowerCase().includes(search.toLowerCase()) ||
      d.products.some((p) => p.title.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchQ;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.topTitle}>Shops & Manufacturers</Text>
          <Text style={styles.topSub}>Direct Thok Market • Factory Rates</Text>
        </View>
        <StatusBadge label={`${filtered.length} Dealers`} tone="blue" />
      </View>

      <View style={{ marginTop: 8 }}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search Saree, Mens Wear, Shoes, or Dealer..."
        />
      </View>

      {/* Big Easy Category Chips */}
      <View style={styles.filtersWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              onPress={() => setSelectedCat(cat)}
              style={[styles.chip, selectedCat === cat && styles.chipActive]}
            >
              <Text style={[styles.chipText, selectedCat === cat && styles.chipTextActive]}>
                {cat === 'All' ? 'All Dealers' : cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No dealers match "{search}".</Text>
            <Pressable
              style={styles.resetBtn}
              onPress={() => {
                setSelectedCat('All');
                setSearch('');
              }}
            >
              <Text style={styles.resetText}>Show All Dealers</Text>
            </Pressable>
          </View>
        ) : (
          filtered.map((dealer) => (
            <Pressable
              key={dealer.id}
              onPress={() => router.push(`/shops/${dealer.id}`)}
              style={({ pressed }) => [styles.card, pressed && { opacity: 0.94 }]}
            >
              <View style={styles.cardTop}>
                <View style={styles.shopIcon}>
                  <Store size={20} color={COLORS.white} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.shopName}>{dealer.shopName}</Text>
                  <Text style={styles.ownerText}>
                    {dealer.ownerName} • {dealer.dealerType}
                  </Text>
                </View>
                <View style={styles.ratingPill}>
                  <Star size={11} color="#F59E0B" fill="#F59E0B" />
                  <Text style={styles.ratingText}>{dealer.rating}</Text>
                </View>
              </View>

              <View style={styles.badgesRow}>
                <StatusBadge label={dealer.category} tone="blue" />
                <StatusBadge label={dealer.minOrderLabel} tone="amber" />
                <StatusBadge label={dealer.startingPriceLabel} tone="green" />
              </View>

              <View style={styles.infoBox}>
                <View style={styles.infoRow}>
                  <MapPin size={13} color={COLORS.primary} style={{ marginTop: 2 }} />
                  <Text style={styles.infoText}>{dealer.marketAddress}</Text>
                </View>
                <Pressable
                  onPress={() => Linking.openURL(`tel:${dealer.phone.replace(/\s+/g, '')}`)}
                  style={styles.phoneRow}
                >
                  <Phone size={13} color={COLORS.secondary} />
                  <Text style={styles.phoneText}>{dealer.phone} (Tap to Call Dealer)</Text>
                </Pressable>
              </View>

              <View style={styles.footerRow}>
                <Text style={styles.prodCount}>
                  {dealer.products.length} Wholesale Products
                </Text>
                <View style={styles.openBtn}>
                  <Text style={styles.openBtnText}>View Products & Buy</Text>
                  <ArrowRight size={14} color={COLORS.white} />
                </View>
              </View>
            </Pressable>
          ))
        )}
      </ScrollView>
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
  topTitle: { fontSize: 16.5, fontWeight: '800', color: COLORS.text },
  topSub: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 1 },
  filtersWrap: { marginTop: 10 },
  chipRow: { paddingHorizontal: SPACING.md, gap: 8, alignItems: 'center' },
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: RADII.full,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary },
  chipTextActive: { color: COLORS.white },
  list: { padding: SPACING.md, gap: 12 },
  emptyBox: { alignItems: 'center', paddingVertical: 48, gap: 12 },
  emptyText: { fontSize: 14, color: COLORS.textMuted },
  resetBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: RADII.md },
  resetText: { color: COLORS.white, fontWeight: '800', fontSize: 13 },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: 10,
    shadowColor: '#0F172A',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  shopIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shopName: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  ownerText: { fontSize: 12, fontWeight: '600', color: COLORS.textMuted, marginTop: 1 },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: RADII.full,
  },
  ratingText: { fontSize: 11, fontWeight: '800', color: '#B45309' },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  infoBox: {
    backgroundColor: COLORS.blush,
    borderRadius: RADII.md,
    padding: 10,
    gap: 6,
  },
  infoRow: { flexDirection: 'row', gap: 6, alignItems: 'flex-start' },
  infoText: { flex: 1, fontSize: 12, color: COLORS.textSecondary, lineHeight: 16 },
  phoneRow: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  phoneText: { fontSize: 12.5, fontWeight: '800', color: COLORS.secondary },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingTop: 10,
  },
  prodCount: { fontSize: 12, fontWeight: '700', color: COLORS.textMuted },
  openBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADII.md,
  },
  openBtnText: { color: COLORS.white, fontSize: 12.5, fontWeight: '800' },
});
