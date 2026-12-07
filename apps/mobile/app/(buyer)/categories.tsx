import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Heart, ShoppingCart, Star, Store } from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { HasratHeader, SearchBar, StatusBadge } from '@/components/common';
import { DEMO_STORES, HASRAT_CATEGORIES } from '@/constants/mockData';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function BuyerCategoriesScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ catId?: string; q?: string }>();
  const [selectedCat, setSelectedCat] = useState<string>(params.catId ?? 'all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'products' | 'services'>('all');
  const [search, setSearch] = useState<string>(params.q ?? '');

  const products = useDemoStore((s) => s.products);
  const wishlistIds = useDemoStore((s) => s.wishlistIds);
  const toggleWishlist = useDemoStore((s) => s.toggleWishlist);
  const addToCart = useDemoStore((s) => s.addToCart);

  useEffect(() => {
    if (params.catId) setSelectedCat(params.catId);
    if (params.q !== undefined) setSearch(params.q);
  }, [params.catId, params.q]);

  const filtered = products.filter((p) => {
    const matchCat = selectedCat === 'all' || p.categoryId === selectedCat;
    const matchType =
      typeFilter === 'all' ||
      (typeFilter === 'services' && p.isService) ||
      (typeFilter === 'products' && !p.isService);
    const matchQ =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.storeName.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchType && matchQ;
  });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader showCart />
      <View style={{ marginTop: 4 }}>
        <SearchBar value={search} onChangeText={setSearch} placeholder="Filter products, services, or stores..." />
      </View>

      {/* Category Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll} contentContainerStyle={styles.chipRow}>
        <Pressable
          onPress={() => setSelectedCat('all')}
          style={[styles.chip, selectedCat === 'all' && styles.chipActive]}
        >
          <Text style={[styles.chipText, selectedCat === 'all' && styles.chipTextActive]}>All (9)</Text>
        </Pressable>
        {HASRAT_CATEGORIES.map((c) => (
          <Pressable
            key={c.id}
            onPress={() => setSelectedCat(c.id)}
            style={[styles.chip, selectedCat === c.id && styles.chipActive]}
          >
            <Text style={[styles.chipText, selectedCat === c.id && styles.chipTextActive]}>
              {c.number}. {c.shortTitle}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Type Filter Pills */}
      <View style={styles.typeRow}>
        {(['all', 'products', 'services'] as const).map((t) => (
          <Pressable
            key={t}
            onPress={() => setTypeFilter(t)}
            style={[styles.typePill, typeFilter === t && styles.typePillActive]}
          >
            <Text style={[styles.typeText, typeFilter === t && styles.typeTextActive]}>
              {t === 'all' ? 'All Listings' : t === 'products' ? 'Products & Bulk' : 'Services'}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {/* Verified Stores Directory Strip */}
        <Text style={styles.sectionTitle}>Verified Seller Stores</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storeScroll}>
          {DEMO_STORES.map((store) => (
            <Pressable
              key={store.id}
              onPress={() => router.push(`/store/${store.id}`)}
              style={styles.storeCard}
            >
              <View style={styles.storeAvatar}>
                <Text style={styles.storeInitials}>{store.logoInitials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.storeName} numberOfLines={1}>{store.name}</Text>
                <Text style={styles.storeMeta}>{store.city} • {store.designCountLabel}</Text>
              </View>
              <View style={styles.ratingRow}>
                <Star size={12} color="#F59E0B" fill="#F59E0B" />
                <Text style={styles.ratingText}>{store.rating}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.listHeader}>
          <Text style={styles.resultCount}>{filtered.length} Services & Products</Text>
          {selectedCat !== 'all' && (
            <Pressable onPress={() => setSelectedCat('all')}>
              <Text style={styles.clearText}>Show All</Text>
            </Pressable>
          )}
        </View>

        {filtered.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No listings match this filter.</Text>
            <Pressable
              style={styles.resetBtn}
              onPress={() => {
                setSelectedCat('all');
                setTypeFilter('all');
                setSearch('');
              }}
            >
              <Text style={styles.resetBtnText}>Reset All Filters</Text>
            </Pressable>
          </View>
        ) : (
          filtered.map((prod) => {
          const isFav = wishlistIds.includes(prod.id);
          return (
            <Pressable
              key={prod.id}
              onPress={() => router.push(`/product/${prod.id}`)}
              style={styles.card}
            >
              <Image source={{ uri: prod.imageUrl }} style={styles.img} resizeMode="cover" />
              <View style={styles.info}>
                <View style={styles.topRow}>
                  <StatusBadge label={prod.isService ? 'Service' : 'B2B / Bulk'} tone={prod.isService ? 'blue' : 'red'} />
                  <View style={styles.topRight}>
                    <View style={styles.cardRating}>
                      <Star size={11} color="#F59E0B" fill="#F59E0B" />
                      <Text style={styles.cardRatingText}>{prod.rating}</Text>
                    </View>
                    <Pressable onPress={() => toggleWishlist(prod.id)} hitSlop={8}>
                      <Heart size={17} color={COLORS.primary} fill={isFav ? COLORS.primary : 'none'} />
                    </Pressable>
                  </View>
                </View>

                <Text style={styles.title} numberOfLines={2}>{prod.title}</Text>

                <Pressable onPress={() => router.push(`/store/${prod.storeId}`)} style={styles.storeRow}>
                  <Store size={12} color={COLORS.textMuted} />
                  <Text style={styles.store} numberOfLines={1}>{prod.storeName}</Text>
                </Pressable>

                <View style={styles.bottomRow}>
                  <View>
                    <Text style={styles.price}>{formatINR(prod.price)}/{prod.unit}</Text>
                    <Text style={styles.moq}>MOQ: {prod.moq} {prod.unit}</Text>
                  </View>
                  <Pressable
                    style={styles.addBtn}
                    onPress={() => {
                      addToCart(prod, prod.moq);
                      Alert.alert('Added to Cart', `${prod.moq} ${prod.unit} added.`, [
                        { text: 'OK', style: 'cancel' },
                        { text: 'View Cart', onPress: () => router.push('/cart') },
                      ]);
                    }}
                  >
                    <ShoppingCart size={13} color={COLORS.white} />
                    <Text style={styles.addBtnText}>Add</Text>
                  </Pressable>
                </View>
              </View>
            </Pressable>
          );
        })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  chipScroll: { maxHeight: 46, marginTop: 8 },
  chipRow: { paddingHorizontal: SPACING.md, gap: 8, alignItems: 'center' },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADII.full,
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 11.5, fontWeight: '700', color: COLORS.text },
  chipTextActive: { color: COLORS.white },
  typeRow: { flexDirection: 'row', paddingHorizontal: SPACING.md, gap: 8, marginTop: 6, marginBottom: 4 },
  typePill: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: RADII.md, backgroundColor: COLORS.surfaceMuted },
  typePillActive: { backgroundColor: COLORS.text },
  typeText: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary },
  typeTextActive: { color: COLORS.white },
  list: { padding: SPACING.md, gap: 10 },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  storeScroll: { gap: 10, paddingVertical: 2 },
  storeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: 225,
    padding: 10,
    borderRadius: RADII.md,
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
  },
  storeAvatar: { width: 34, height: 34, borderRadius: 10, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  storeInitials: { color: COLORS.white, fontWeight: '800', fontSize: 12 },
  storeName: { fontSize: 12, fontWeight: '800', color: COLORS.text },
  storeMeta: { fontSize: 10.5, color: COLORS.textMuted },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  ratingText: { fontSize: 11, fontWeight: '800', color: COLORS.text },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  resultCount: { fontSize: 12.5, fontWeight: '700', color: COLORS.textMuted },
  clearText: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  img: { width: 108, height: 124 },
  info: { flex: 1, padding: 10, justifyContent: 'space-between' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardRating: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: '#FEF3C7', paddingHorizontal: 6, paddingVertical: 2, borderRadius: RADII.full },
  cardRatingText: { fontSize: 10.5, fontWeight: '800', color: '#B45309' },
  title: { fontSize: 13.5, fontWeight: '800', color: COLORS.text, marginTop: 2 },
  storeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  store: { fontSize: 11, color: COLORS.textMuted, flex: 1 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 4 },
  price: { fontSize: 14, fontWeight: '800', color: COLORS.primary },
  moq: { fontSize: 10.5, fontWeight: '700', color: COLORS.textMuted },
  addBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.primary, paddingHorizontal: 10, paddingVertical: 6, borderRadius: RADII.md },
  addBtnText: { color: COLORS.white, fontSize: 11.5, fontWeight: '800' },
  emptyBox: { alignItems: 'center', paddingVertical: 32, gap: 10 },
  emptyText: { fontSize: 13.5, color: COLORS.textMuted },
  resetBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 16, paddingVertical: 9, borderRadius: RADII.md },
  resetBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 12.5 },
});
