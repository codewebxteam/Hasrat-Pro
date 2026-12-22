import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Clock,
  MapPin,
  Navigation,
  Star,
  Stethoscope,
} from 'lucide-react-native';
import { SearchBar, StatusBadge } from '@/components/common';
import { DEMO_HOSPITALS, DOCTOR_CITIES } from '@/constants/doctorData';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function DoctorsLocationAndHospitalsScreen() {
  const router = useRouter();
  const defaultCity = useDemoStore((s) => s.selectedLocation);
  const setLocation = useDemoStore((s) => s.setLocation);

  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const hospitalsInCity = DEMO_HOSPITALS.filter((h) => {
    const matchCity = !selectedCity || h.city === selectedCity;
    const matchQ =
      !search.trim() ||
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.address.toLowerCase().includes(search.toLowerCase()) ||
      h.doctors.some((d) => d.specialty.toLowerCase().includes(search.toLowerCase()));
    return matchCity && matchQ;
  });

  const handleSelectCity = (city: string) => {
    setSelectedCity(city);
    setLocation(city);
    setSearch('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => {
            if (selectedCity) {
              setSelectedCity(null);
            } else {
              router.back();
            }
          }}
          style={styles.backBtn}
        >
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.topTitle}>Doctors & Clinics</Text>
          <Text style={styles.topSub}>
            {selectedCity ? `Showing hospitals in ${selectedCity}` : 'Step 1: Select your location'}
          </Text>
        </View>
        {selectedCity ? (
          <Pressable onPress={() => setSelectedCity(null)} style={styles.changeLocPill}>
            <MapPin size={13} color={COLORS.primary} />
            <Text style={styles.changeLocText}>{selectedCity}</Text>
          </Pressable>
        ) : null}
      </View>

      {!selectedCity ? (
        /* STEP 1: LOCATION SELECTION */
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.stepBanner}>
            <View style={styles.stepIcon}>
              <MapPin size={22} color={COLORS.white} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.stepTitle}>Select Your City / Location</Text>
              <Text style={styles.stepDesc}>
                Choose a city to view verified hospitals, clinics, addresses, and live doctor availability.
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() => handleSelectCity(defaultCity || 'Lucknow')}
            style={styles.currentLocBtn}
          >
            <Navigation size={16} color={COLORS.white} />
            <Text style={styles.currentLocText}>
              Use Current Location ({defaultCity || 'Lucknow'})
            </Text>
            <ArrowRight size={16} color={COLORS.white} />
          </Pressable>

          <Text style={styles.sectionHeading}>Available Cities</Text>
          <View style={styles.cityList}>
            {DOCTOR_CITIES.map((item) => {
              const count = DEMO_HOSPITALS.filter((h) => h.city === item.city).length;
              return (
                <Pressable
                  key={item.city}
                  onPress={() => handleSelectCity(item.city)}
                  style={({ pressed }) => [styles.cityCard, pressed && styles.pressed]}
                >
                  <View style={styles.cityPinBox}>
                    <MapPin size={18} color={COLORS.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cityName}>{item.city}</Text>
                    <Text style={styles.citySub}>{item.subtitle}</Text>
                  </View>
                  <View style={styles.cityRight}>
                    <StatusBadge label={`${count} Hospitals`} tone="blue" />
                    <ArrowRight size={16} color={COLORS.primary} />
                  </View>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
      ) : (
        /* STEP 2: HOSPITALS & CLINICS LIST */
        <>
          <View style={{ marginTop: 8 }}>
            <SearchBar
              value={search}
              onChangeText={setSearch}
              placeholder="Search hospital, area, or specialty..."
            />
          </View>

          <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
            <View style={styles.listHeader}>
              <Text style={styles.sectionHeading}>
                Hospitals & Clinics in {selectedCity} ({hospitalsInCity.length})
              </Text>
              <Pressable onPress={() => setSelectedCity(null)}>
                <Text style={styles.changeLink}>Change City</Text>
              </Pressable>
            </View>

            {hospitalsInCity.length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyText}>No hospitals match "{search}".</Text>
              </View>
            ) : (
              hospitalsInCity.map((hosp) => (
                <Pressable
                  key={hosp.id}
                  onPress={() => router.push(`/doctors/${hosp.id}`)}
                  style={({ pressed }) => [styles.hospCard, pressed && styles.pressed]}
                >
                  <View style={styles.hospTop}>
                    <View style={styles.hospIcon}>
                      <Building2 size={20} color={COLORS.white} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.hospName}>{hosp.name}</Text>
                      <View style={styles.ratingRow}>
                        <Star size={12} color="#F59E0B" fill="#F59E0B" />
                        <Text style={styles.ratingText}>
                          {hosp.rating} ({hosp.reviewCount} reviews)
                        </Text>
                      </View>
                    </View>
                    <StatusBadge
                      label={hosp.isOpenToday ? 'OPEN TODAY' : 'CLOSED TODAY'}
                      tone={hosp.isOpenToday ? 'green' : 'red'}
                    />
                  </View>

                  {/* Full Address */}
                  <View style={styles.addrBox}>
                    <MapPin size={14} color={COLORS.primary} style={{ marginTop: 2 }} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.addrText}>{hosp.address}</Text>
                      <Text style={styles.landmarkText}>Landmark: {hosp.landmark}</Text>
                    </View>
                  </View>

                  {!hosp.isOpenToday && hosp.closedNote ? (
                    <View style={styles.closedBanner}>
                      <Text style={styles.closedBannerText}>{hosp.closedNote}</Text>
                    </View>
                  ) : null}

                  <View style={styles.hospFooter}>
                    <View style={styles.metaPill}>
                      <Clock size={13} color={COLORS.textSecondary} />
                      <Text style={styles.metaText}>{hosp.timings}</Text>
                    </View>
                    <View style={styles.metaPill}>
                      <Stethoscope size={13} color={COLORS.secondary} />
                      <Text style={styles.metaText}>{hosp.doctors.length} Doctors</Text>
                    </View>
                    <View style={styles.viewDocsBtn}>
                      <Text style={styles.viewDocsText}>View Doctors</Text>
                      <ArrowRight size={13} color={COLORS.white} />
                    </View>
                  </View>
                </Pressable>
              ))
            )}
          </ScrollView>
        </>
      )}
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
  changeLocPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.full,
  },
  changeLocText: { fontSize: 12, fontWeight: '800', color: COLORS.primary },
  scroll: { padding: SPACING.md, gap: 12 },
  stepBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.lg,
    padding: SPACING.md,
  },
  stepIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  stepDesc: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2, lineHeight: 16 },
  currentLocBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  currentLocText: { flex: 1, color: COLORS.white, fontSize: 14, fontWeight: '800' },
  sectionHeading: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  cityList: { gap: 10 },
  cityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    padding: SPACING.md,
  },
  pressed: { opacity: 0.9, transform: [{ scale: 0.99 }] },
  cityPinBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.blush,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cityName: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  citySub: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 2 },
  cityRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  changeLink: { fontSize: 12.5, fontWeight: '700', color: COLORS.primary },
  emptyBox: { paddingVertical: 40, alignItems: 'center' },
  emptyText: { fontSize: 14, color: COLORS.textMuted },
  hospCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 10,
    shadowColor: '#0F172A',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  hospTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  hospIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hospName: { fontSize: 14.5, fontWeight: '800', color: COLORS.text, lineHeight: 19 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  ratingText: { fontSize: 11.5, fontWeight: '700', color: COLORS.textMuted },
  addrBox: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.md,
    padding: 10,
  },
  addrText: { fontSize: 12.5, fontWeight: '600', color: COLORS.textSecondary, lineHeight: 17 },
  landmarkText: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  closedBanner: {
    backgroundColor: '#FEE2E2',
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  closedBannerText: { fontSize: 11.5, fontWeight: '700', color: '#B91C1C' },
  hospFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingTop: 10,
  },
  metaPill: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary },
  viewDocsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADII.full,
  },
  viewDocsText: { color: COLORS.white, fontSize: 11.5, fontWeight: '800' },
});
