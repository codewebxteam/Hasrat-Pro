import { useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import {
  ArrowRight,
  CalendarCheck,
  Headphones,
  ShieldCheck,
  Truck,
  Wallet,
} from 'lucide-react-native';
import { HasratHeader, SearchBar } from '@/components/common';
import { HASRAT_CATEGORIES, TRUST_BADGES } from '@/constants/mockData';
import { COLORS, RADII, SPACING } from '@/theme';

const heroHouseImg = require('@/assets/images/hero-house.png');
const familyImg = require('@/assets/images/faimly.png');
const indiaTourImg = require('@/assets/images/indiatour.png');

const SERIF_FONT = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'serif',
});

function renderTrustIcon(icon: string, color: string) {
  switch (icon) {
    case 'shield-check':
      return <ShieldCheck size={20} color={color} strokeWidth={2.2} />;
    case 'wallet':
      return <Wallet size={20} color={color} strokeWidth={2.2} />;
    case 'truck':
      return <Truck size={20} color={color} strokeWidth={2.2} />;
    case 'calendar-check':
      return <CalendarCheck size={20} color={color} strokeWidth={2.2} />;
    default:
      return <Headphones size={20} color={color} strokeWidth={2.2} />;
  }
}

export default function BuyerHomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader />

      <View style={styles.body}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search for Property, Services, or Professionals..."
          onSubmit={() => router.push({ pathname: '/(buyer)/categories', params: { q: search } })}
        />

        {/* Editorial Hero Banner */}
        <View style={styles.heroBanner}>
          <View style={styles.heroSkyGlow} />
          <View style={styles.heroSkyGlowInner} />

          {/* Bottom-right curved crimson accent behind house */}
          <Svg
            width={110}
            height={52}
            viewBox="0 0 110 52"
            style={styles.heroCornerSvg}
          >
            <Path d="M110,52 L10,52 Q72,44 110,4 Z" fill={COLORS.primary} />
          </Svg>

          <View style={styles.heroLeft}>
            <Text style={styles.heroDark}>Dream Big...</Text>
            <Text style={styles.heroRed}>Build Better...</Text>
            <Text style={styles.heroSub}>
              Your One Stop Solution{'\n'}for Home, Property & More...
            </Text>
            {/* Tapered crimson brushstroke underline */}
            <Svg width={104} height={8} viewBox="0 0 104 8" style={{ marginTop: 6 }}>
              <Path d="M0,6 Q48,0 104,4 Q52,6 0,8 Z" fill={COLORS.primary} />
            </Svg>
          </View>

          <Image source={heroHouseImg} style={styles.heroImg} resizeMode="contain" />
        </View>

        {/* Top Categories 3x3 Fixed Grid */}
        <View style={styles.grid}>
          {HASRAT_CATEGORIES.map((cat) => (
            <Pressable
              key={cat.id}
              onPress={() => router.push({ pathname: '/(buyer)/categories', params: { catId: cat.id } })}
              style={({ pressed }) => [styles.catCard, pressed && styles.catCardPressed]}
            >
              <View style={styles.catImageWrap}>
                <Image source={{ uri: cat.imageUrl }} style={styles.catImage} resizeMode="cover" />
                <View style={styles.catImageOverlay} />
                <View style={styles.numBadge}>
                  <Text style={styles.numBadgeText}>{cat.number}</Text>
                </View>
                <View style={styles.countPill}>
                  <Text style={styles.countPillText}>{cat.itemCount}+</Text>
                </View>
              </View>
              <View style={styles.catFooter}>
                <Text style={styles.catTitle} numberOfLines={2}>
                  {cat.title}
                </Text>
                <View style={styles.arrowCircle}>
                  <ArrowRight size={10} color={COLORS.white} strokeWidth={2.8} />
                </View>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Explore All Services CTA above Trust Strip */}
        <Pressable
          onPress={() => router.push('/(buyer)/categories')}
          style={({ pressed }) => [styles.exploreBtn, pressed && { opacity: 0.85 }]}
        >
          <Text style={styles.exploreText}>Explore All Services</Text>
          <ArrowRight size={15} color={COLORS.primary} strokeWidth={2.5} />
        </Pressable>

        {/* 5-Icon Trust & Service Strip */}
        <View style={styles.trustStrip}>
          {TRUST_BADGES.map((item, idx) => (
            <Pressable
              key={item.id}
              onPress={() => router.push('/(buyer)/chat')}
              style={[styles.trustItem, idx < TRUST_BADGES.length - 1 && styles.trustDivider]}
            >
              {renderTrustIcon(item.icon, item.color)}
              <Text style={styles.trustLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Bottom Banner: Family Cutout + Gap + आत्मनिर्भर भारत & India Tour Skyline */}
        <View style={styles.bottomBanner}>
          <View style={styles.familyClip}>
            <Image source={familyImg} style={styles.familyImg} resizeMode="cover" />
          </View>
          <View style={styles.bottomRight}>
            <Text style={styles.atmanirbharTitle}>आत्मनिर्भर भारत</Text>
            <Image source={indiaTourImg} style={styles.indiaTourImg} resizeMode="cover" />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  body: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: 2,
  },
  heroBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SPACING.md,
    backgroundColor: '#F5F9FE',
    borderRadius: RADII.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2ECF8',
    height: 118,
    position: 'relative',
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  heroSkyGlow: {
    position: 'absolute',
    right: -25,
    top: -35,
    width: 210,
    height: 160,
    borderRadius: 105,
    backgroundColor: '#DFECFC',
  },
  heroSkyGlowInner: {
    position: 'absolute',
    right: 20,
    top: -10,
    width: 120,
    height: 90,
    borderRadius: 60,
    backgroundColor: '#ECF4FE',
  },
  heroCornerSvg: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  heroLeft: { flex: 1, paddingLeft: 13, paddingVertical: 8, zIndex: 2 },
  heroDark: {
    fontFamily: SERIF_FONT,
    fontSize: 19.5,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 23,
    letterSpacing: -0.3,
  },
  heroRed: {
    fontFamily: SERIF_FONT,
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.primary,
    lineHeight: 25,
    letterSpacing: -0.3,
  },
  heroSub: {
    fontFamily: SERIF_FONT,
    fontSize: 10.5,
    color: '#1E293B',
    marginTop: 4,
    fontStyle: 'italic',
    lineHeight: 14,
  },
  heroImg: {
    width: 172,
    height: 118,
    zIndex: 2,
    marginRight: -4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
    justifyContent: 'space-between',
    rowGap: 8,
  },
  catCard: {
    width: '31.7%',
    backgroundColor: '#FFF7F8',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F2CBD0',
    padding: 4,
    shadowColor: '#881337',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  catCardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
  catImageWrap: {
    position: 'relative',
    height: 58,
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F1F5F9',
  },
  catImage: { width: '100%', height: '100%' },
  catImageOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.06)',
  },
  numBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.primary,
    borderWidth: 1.5,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  numBadgeText: { color: COLORS.white, fontSize: 9.5, fontWeight: '900' },
  countPill: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(17, 24, 39, 0.72)',
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: RADII.full,
  },
  countPillText: {
    color: COLORS.white,
    fontSize: 7.8,
    fontWeight: '800',
  },
  catFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 3,
    paddingTop: 5,
    paddingBottom: 2,
    minHeight: 33,
    gap: 3,
  },
  catTitle: {
    flex: 1,
    fontSize: 8.6,
    fontWeight: '800',
    color: '#111827',
    lineHeight: 10.5,
    letterSpacing: 0.1,
  },
  arrowCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.35,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  exploreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginHorizontal: SPACING.md,
    paddingVertical: 7,
    borderRadius: RADII.full,
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: '#F3C2C9',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  exploreText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
  },
  trustStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: SPACING.md,
    paddingVertical: 6,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
  },
  trustItem: {
    alignItems: 'center',
    width: '20%',
    gap: 3,
    paddingHorizontal: 2,
  },
  trustDivider: {
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
  },
  trustLabel: {
    fontSize: 8.8,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    lineHeight: 11,
  },
  bottomBanner: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 74,
    gap: 10,
    paddingLeft: SPACING.xs,
    overflow: 'hidden',
  },
  familyClip: {
    width: 112,
    height: 72,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  familyImg: {
    width: 112,
    height: 92,
    marginTop: -16,
  },
  bottomRight: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 72,
  },
  atmanirbharTitle: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 0.4,
    marginBottom: 1,
  },
  indiaTourImg: {
    width: '100%',
    height: 42,
  },
});
