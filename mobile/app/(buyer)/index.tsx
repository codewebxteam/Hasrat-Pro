import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import {
  ArrowRight,
  HardHat,
  Home,
  ShieldCheck,
  Stethoscope,
  Store,
  Zap,
} from 'lucide-react-native';
import { HasratHeader } from '@/components/common';
import { COLORS, RADII, SPACING } from '@/theme';

const heroPhoneImg = require('@/assets/images/hero-phone.jpg');
const booking3dImg = require('@/assets/images/booking-3d.jpg');

const MAIN_GRID_CARDS = [
  {
    id: 'doctors',
    title: 'Doctors &\nClinics',
    subtitle: 'No-Queue Doctor Booking',
    catId: 'cat-doctors',
    bg: '#00A896',
    icon: 'doctor',
  },
  {
    id: 'property',
    title: 'Property &\nReal Estate',
    subtitle: 'Direct Deals & Site Visits',
    catId: 'cat-1',
    bg: '#0B3B91',
    icon: 'property',
  },
  {
    id: 'contractors',
    title: 'Contractors and Interior',
    subtitle: 'Trusted Construction &\nRenovation',
    catId: 'cat-2',
    bg: '#0B3B91',
    icon: 'contractor',
  },
  {
    id: 'shops',
    title: 'Shops &\nManufacturers',
    subtitle: 'Bulk Orders & Local Retail',
    catId: 'cat-9',
    bg: '#00A896',
    icon: 'shop',
  },
] as const;

const TRENDING_ITEMS = [
  { id: 'tr-1', label: 'Doctor\nBooking', catId: 'cat-doctors', icon: 'doctor', color: '#0B3B91' },
  { id: 'tr-2', label: 'Property\nDeals', catId: 'cat-1', icon: 'property', color: '#00A896' },
  { id: 'tr-3', label: 'Contractor\nServices', catId: 'cat-2', icon: 'contractor', color: '#F59E0B' },
  { id: 'tr-4', label: 'Shop\nDirectory', catId: 'cat-9', icon: 'shop', color: '#0B3B91' },
] as const;

function renderGridIcon(icon: string) {
  switch (icon) {
    case 'doctor':
      return <Stethoscope size={22} color={COLORS.white} strokeWidth={2.2} />;
    case 'property':
      return <Home size={22} color={COLORS.white} strokeWidth={2.2} />;
    case 'contractor':
      return <HardHat size={22} color="#FACC15" strokeWidth={2.2} />;
    default:
      return <Store size={22} color={COLORS.white} strokeWidth={2.2} />;
  }
}

function renderTrendingIcon(icon: string, color: string) {
  switch (icon) {
    case 'doctor':
      return <Stethoscope size={24} color={color} strokeWidth={2} />;
    case 'property':
      return <Home size={24} color={color} strokeWidth={2} />;
    case 'contractor':
      return <HardHat size={24} color={color} strokeWidth={2} />;
    default:
      return <Store size={24} color={color} strokeWidth={2} />;
  }
}

export default function BuyerHomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Hero Banner Card */}
        <View style={styles.heroCard}>
          {/* Subtle Skyline + Teal/Blue Wave Accent */}
          <Svg width="100%" height="100%" viewBox="0 0 360 170" style={styles.heroBgSvg} preserveAspectRatio="none">
            <Defs>
              <LinearGradient id="heroGrad" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0%" stopColor="#F2F7FC" />
                <Stop offset="100%" stopColor="#DCEEF8" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="360" height="170" fill="url(#heroGrad)" />
            {/* Subtle Skyline */}
            <Rect x="165" y="55" width="14" height="80" fill="#CBD5E1" opacity={0.35} />
            <Rect x="182" y="38" width="18" height="97" fill="#CBD5E1" opacity={0.35} />
            <Rect x="204" y="62" width="14" height="73" fill="#CBD5E1" opacity={0.3} />
            {/* Bottom-right Teal + Blue Wave */}
            <Path d="M110,170 Q210,115 360,85 L360,170 Z" fill="#00A896" opacity={0.88} />
            <Path d="M210,170 Q285,145 360,118 L360,170 Z" fill="#0B3B91" />
          </Svg>

          <View style={styles.heroLeft}>
            <Text style={styles.heroDark}>India's Trusted</Text>
            <Text style={styles.heroTeal}>All-in-One</Text>
            <Text style={styles.heroBlue}>Digital Platform</Text>
            <Text style={styles.heroSub}>Book • Consult • Shop • Grow</Text>

            <Pressable
              onPress={() => router.push('/(buyer)/categories')}
              style={({ pressed }) => [styles.heroBtn, pressed && { opacity: 0.9 }]}
            >
              <Text style={styles.heroBtnText}>Explore Services</Text>
              <ArrowRight size={14} color={COLORS.white} strokeWidth={2.5} />
            </Pressable>
          </View>

          <Image source={heroPhoneImg} style={styles.heroPhone} resizeMode="cover" />
        </View>

        {/* Carousel Dots */}
        <View style={styles.dotsRow}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        {/* 2x2 Main Category Grid */}
        <View style={styles.grid}>
          {MAIN_GRID_CARDS.map((card) => (
            <Pressable
              key={card.id}
              onPress={() => {
                if (card.id === 'doctors') router.push('/doctors');
                else if (card.id === 'property') router.push('/property');
                else if (card.id === 'contractors') router.push('/contractors');
                else router.push('/shops');
              }}
              style={({ pressed }) => [styles.gridCard, pressed && styles.cardPressed]}
            >
              <View style={styles.gridTop}>
                <View style={[styles.gridIconCircle, { backgroundColor: card.bg }]}>
                  {renderGridIcon(card.icon)}
                </View>
                <Text style={styles.gridTitle}>
                  {card.title}
                </Text>
                <View style={styles.gridArrow}>
                  <ArrowRight size={13} color={COLORS.primary} strokeWidth={2.4} />
                </View>
              </View>
              <Text style={styles.gridSub} numberOfLines={2}>
                {card.subtitle}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Direct Booking & Fast Payments Gradient Banner */}
        <Pressable
          onPress={() => router.push('/(buyer)/orders')}
          style={({ pressed }) => [styles.promoCard, pressed && { opacity: 0.94 }]}
        >
          <Svg width="100%" height="100%" viewBox="0 0 360 124" style={styles.promoBgSvg} preserveAspectRatio="none">
            <Defs>
              <LinearGradient id="promoGrad" x1="0" y1="0" x2="1" y2="0.4">
                <Stop offset="0%" stopColor="#093380" />
                <Stop offset="60%" stopColor="#0D57A6" />
                <Stop offset="100%" stopColor="#0EA5A4" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="360" height="124" fill="url(#promoGrad)" />
          </Svg>

          <View style={styles.promoLeft}>
            <View style={styles.promoTitleRow}>
              <Zap size={16} color="#FACC15" fill="#FACC15" />
              <Text style={styles.promoTitle}>Direct Booking &{'\n'}Fast Payments</Text>
            </View>
            <Text style={styles.promoSub}>Secure • Simple • Super Fast</Text>
            <View style={styles.promoBtn}>
              <Text style={styles.promoBtnText}>Book Now</Text>
              <ArrowRight size={13} color={COLORS.white} strokeWidth={2.4} />
            </View>
          </View>

          <Image source={booking3dImg} style={styles.promoImg} resizeMode="cover" />
        </Pressable>

        {/* Our Trending Services */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleWrap}>
            <View style={styles.sectionBar} />
            <Text style={styles.sectionTitle}>Our Trending Services</Text>
          </View>
          <Pressable
            onPress={() => router.push('/(buyer)/categories')}
            style={styles.viewAllBtn}
          >
            <Text style={styles.viewAllText}>View All</Text>
            <ArrowRight size={14} color={COLORS.primary} strokeWidth={2.4} />
          </Pressable>
        </View>

        <View style={styles.trendingRow}>
          {TRENDING_ITEMS.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => {
                if (item.id === 'tr-1') router.push('/doctors');
                else if (item.id === 'tr-2') router.push('/property');
                else if (item.id === 'tr-3') router.push('/contractors');
                else router.push('/shops');
              }}
              style={({ pressed }) => [styles.trendingCard, pressed && styles.cardPressed]}
            >
              <View style={styles.trendingIconBox}>
                {renderTrendingIcon(item.icon, item.color)}
              </View>
              <Text style={styles.trendingLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Why Choose Hasrat Pro? */}
        <Pressable
          onPress={() => router.push('/(buyer)/profile')}
          style={({ pressed }) => [styles.whyCard, pressed && { opacity: 0.9 }]}
        >
          <View style={styles.whyShield}>
            <ShieldCheck size={22} color={COLORS.white} strokeWidth={2.2} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.whyTitle}>Why Choose Hasrat Pro?</Text>
            <Text style={styles.whySub}>Trusted • Transparent • Technology Driven</Text>
          </View>
          <View style={styles.whyArrow}>
            <ArrowRight size={14} color={COLORS.primary} strokeWidth={2.4} />
          </View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8FAFC' },
  scroll: { paddingBottom: 18, gap: 12 },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SPACING.md,
    marginTop: 4,
    borderRadius: RADII.xl,
    overflow: 'hidden',
    minHeight: 164,
    position: 'relative',
    borderWidth: 1,
    borderColor: '#DCE8F5',
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  heroBgSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  heroLeft: {
    flex: 1,
    paddingLeft: 16,
    paddingVertical: 14,
    zIndex: 2,
  },
  heroDark: { fontSize: 18, fontWeight: '800', color: '#0F172A', lineHeight: 22 },
  heroTeal: { fontSize: 22, fontWeight: '900', color: '#00A896', lineHeight: 26 },
  heroBlue: { fontSize: 21, fontWeight: '900', color: '#0B3B91', lineHeight: 25 },
  heroSub: { fontSize: 11, fontWeight: '600', color: '#334155', marginTop: 4 },
  heroBtn: {
    marginTop: 10,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#0B3B91',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADII.full,
  },
  heroBtnText: { color: COLORS.white, fontSize: 11.5, fontWeight: '800' },
  heroPhone: {
    width: 132,
    height: 152,
    borderRadius: RADII.md,
    marginRight: 8,
    zIndex: 2,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: -4,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#CBD5E1' },
  dotActive: { width: 16, height: 6, borderRadius: 3, backgroundColor: '#00A896' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
    justifyContent: 'space-between',
    rowGap: 10,
  },
  gridCard: {
    width: '48.5%',
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E8EFF7',
    shadowColor: '#0F172A',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    gap: 8,
  },
  cardPressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },
  gridTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  gridIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridTitle: { flex: 1, fontSize: 12, fontWeight: '800', color: '#0F172A', lineHeight: 15 },
  gridArrow: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EEF5FB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridSub: { fontSize: 10.5, fontWeight: '600', color: '#64748B', lineHeight: 14 },
  promoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SPACING.md,
    borderRadius: RADII.xl,
    overflow: 'hidden',
    minHeight: 122,
    position: 'relative',
    shadowColor: '#0B3B91',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  promoBgSvg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  promoLeft: { flex: 1, padding: 15, zIndex: 2 },
  promoTitleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 6 },
  promoTitle: { fontSize: 16, fontWeight: '800', color: COLORS.white, lineHeight: 20 },
  promoSub: { fontSize: 11, color: 'rgba(255,255,255,0.85)', marginTop: 4, fontWeight: '600' },
  promoBtn: {
    marginTop: 10,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADII.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  promoBtnText: { color: COLORS.white, fontSize: 11.5, fontWeight: '800' },
  promoImg: { width: 128, height: 114, marginRight: 6, borderRadius: RADII.md, zIndex: 2 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
  },
  sectionTitleWrap: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionBar: { width: 4, height: 16, borderRadius: 2, backgroundColor: '#00A896' },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: '#0F172A' },
  viewAllBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  viewAllText: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  trendingRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    justifyContent: 'space-between',
  },
  trendingCard: {
    width: '23.2%',
    backgroundColor: COLORS.white,
    borderRadius: RADII.md,
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EFF7',
    gap: 6,
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  trendingIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1F7FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendingLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1E293B',
    textAlign: 'center',
    lineHeight: 13,
  },
  whyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SPACING.md,
    backgroundColor: '#E8F4F8',
    borderRadius: RADII.lg,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: '#D0E7EF',
  },
  whyShield: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#00A896',
    alignItems: 'center',
    justifyContent: 'center',
  },
  whyTitle: { fontSize: 13.5, fontWeight: '800', color: '#0F172A' },
  whySub: { fontSize: 11, color: '#475569', marginTop: 2, fontWeight: '600' },
  whyArrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
