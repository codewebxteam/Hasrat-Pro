import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, ArrowRight, Building2, CalendarCheck, MapPin, ShieldCheck } from 'lucide-react-native';
import { SearchBar, StatusBadge } from '@/components/common';
import { DEMO_PROPERTIES, type PropertyType } from '@/constants/propertyData';
import { COLORS, RADII, SPACING } from '@/theme';

const CITIES = ['All Cities', 'Lucknow', 'Delhi NCR', 'Kanpur', 'Varanasi'] as const;
const TYPES: ('All' | PropertyType)[] = ['All', 'Plot', 'Apartment', 'Villa', 'Commercial'];

export default function PropertyExplorerScreen() {
  const router = useRouter();
  const [selectedCity, setSelectedCity] = useState<string>('All Cities');
  const [selectedType, setSelectedType] = useState<'All' | PropertyType>('All');
  const [search, setSearch] = useState('');

  const filtered = DEMO_PROPERTIES.filter((p) => {
    const matchCity = selectedCity === 'All Cities' || p.city === selectedCity;
    const matchType = selectedType === 'All' || p.propertyType === selectedType;
    const matchQ =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.locality.toLowerCase().includes(search.toLowerCase()) ||
      p.builderName.toLowerCase().includes(search.toLowerCase());
    return matchCity && matchType && matchQ;
  });

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.topTitle}>Property & Real Estate</Text>
          <Text style={styles.topSub}>RERA Verified Projects • Direct Site Visits</Text>
        </View>
        <StatusBadge label={`${filtered.length} Properties`} tone="blue" />
      </View>

      <View style={{ marginTop: 8 }}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search project, locality, or builder..."
        />
      </View>

      {/* City Chips */}
      <View style={styles.filtersWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {CITIES.map((city) => (
            <Pressable
              key={city}
              onPress={() => setSelectedCity(city)}
              style={[styles.cityChip, selectedCity === city && styles.cityChipActive]}
            >
              <Text style={[styles.cityText, selectedCity === city && styles.cityTextActive]}>
                {city}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Property Type Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {TYPES.map((t) => (
            <Pressable
              key={t}
              onPress={() => setSelectedType(t)}
              style={[styles.typeChip, selectedType === t && styles.typeChipActive]}
            >
              <Text style={[styles.typeText, selectedType === t && styles.typeTextActive]}>
                {t === 'All' ? 'All Types' : `${t}s`}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Listings */}
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No properties match these filters.</Text>
            <Pressable
              style={styles.resetBtn}
              onPress={() => {
                setSelectedCity('All Cities');
                setSelectedType('All');
                setSearch('');
              }}
            >
              <Text style={styles.resetText}>Reset Filters</Text>
            </Pressable>
          </View>
        ) : (
          filtered.map((prop) => (
            <Pressable
              key={prop.id}
              onPress={() => router.push(`/property/${prop.id}`)}
              style={({ pressed }) => [styles.card, pressed && { opacity: 0.94 }]}
            >
              <View style={styles.imgWrap}>
                <Image source={{ uri: prop.imageUrl }} style={styles.img} resizeMode="cover" />
                <View style={styles.imgOverlay} />
                <View style={styles.topBadges}>
                  <View style={styles.reraPill}>
                    <ShieldCheck size={12} color={COLORS.white} />
                    <Text style={styles.reraText}>RERA Verified</Text>
                  </View>
                  <View style={styles.statusPill}>
                    <Text style={styles.statusPillText}>{prop.possessionStatus}</Text>
                  </View>
                </View>
                <View style={styles.bottomPriceBar}>
                  <Text style={styles.priceText}>{prop.priceLabel}</Text>
                  <Text style={styles.areaText}>
                    {prop.areaLabel} • {prop.pricePerSqFt}
                  </Text>
                </View>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.titleRow}>
                  <Text style={styles.title} numberOfLines={2}>{prop.title}</Text>
                  <StatusBadge label={prop.propertyType} tone="blue" />
                </View>

                <View style={styles.locRow}>
                  <MapPin size={13} color={COLORS.primary} />
                  <Text style={styles.locText}>
                    {prop.locality}, {prop.city}
                  </Text>
                </View>

                <View style={styles.locRow}>
                  <Building2 size={13} color={COLORS.textMuted} />
                  <Text style={styles.builderText}>By {prop.builderName}</Text>
                </View>

                <View style={styles.highlightsRow}>
                  {prop.highlights.map((h) => (
                    <View key={h} style={styles.hlChip}>
                      <Text style={styles.hlText}>{h}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.actionsRow}>
                  <Pressable
                    onPress={() => router.push(`/property/${prop.id}`)}
                    style={styles.detailBtn}
                  >
                    <Text style={styles.detailBtnText}>View Details</Text>
                    <ArrowRight size={14} color={COLORS.primary} />
                  </Pressable>
                  <Pressable
                    onPress={() =>
                      router.push({
                        pathname: '/property/[id]',
                        params: { id: prop.id, book: '1' },
                      })
                    }
                    style={styles.visitBtn}
                  >
                    <CalendarCheck size={14} color={COLORS.white} />
                    <Text style={styles.visitBtnText}>Book Site Visit</Text>
                  </Pressable>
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
  filtersWrap: {
    marginTop: 8,
    gap: 8,
  },
  chipRow: { paddingHorizontal: SPACING.md, gap: 8, alignItems: 'center' },
  cityChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADII.full,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cityChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  cityText: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary },
  cityTextActive: { color: COLORS.white },
  typeChip: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADII.md,
    backgroundColor: COLORS.surfaceMuted,
  },
  typeChipActive: { backgroundColor: COLORS.secondary },
  typeText: { fontSize: 11.5, fontWeight: '700', color: COLORS.textSecondary },
  typeTextActive: { color: COLORS.white },
  list: { padding: SPACING.md, gap: 14 },
  emptyBox: { alignItems: 'center', paddingVertical: 48, gap: 12 },
  emptyText: { fontSize: 14, color: COLORS.textMuted },
  resetBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: RADII.md },
  resetText: { color: COLORS.white, fontWeight: '800', fontSize: 13 },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  imgWrap: { position: 'relative', height: 175, width: '100%' },
  img: { width: '100%', height: '100%' },
  imgOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.28)',
  },
  topBadges: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reraPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0, 168, 150, 0.92)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADII.full,
  },
  reraText: { color: COLORS.white, fontSize: 10.5, fontWeight: '800' },
  statusPill: {
    backgroundColor: 'rgba(15, 23, 42, 0.78)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADII.full,
  },
  statusPillText: { color: COLORS.white, fontSize: 10.5, fontWeight: '700' },
  bottomPriceBar: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    right: 12,
  },
  priceText: { color: COLORS.white, fontSize: 20, fontWeight: '900' },
  areaText: { color: 'rgba(255,255,255,0.92)', fontSize: 12, fontWeight: '700', marginTop: 1 },
  cardBody: { padding: SPACING.md, gap: 7 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 },
  title: { flex: 1, fontSize: 15, fontWeight: '800', color: COLORS.text, lineHeight: 20 },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  locText: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary, flex: 1 },
  builderText: { fontSize: 11.5, color: COLORS.textMuted },
  highlightsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 2 },
  hlChip: {
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.sm,
  },
  hlText: { fontSize: 10.5, fontWeight: '700', color: COLORS.primary },
  actionsRow: { flexDirection: 'row', gap: 10, marginTop: 6 },
  detailBtn: {
    flex: 0.9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 10,
  },
  detailBtnText: { color: COLORS.primary, fontSize: 12.5, fontWeight: '800' },
  visitBtn: {
    flex: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 10,
  },
  visitBtnText: { color: COLORS.white, fontSize: 12.5, fontWeight: '800' },
});
