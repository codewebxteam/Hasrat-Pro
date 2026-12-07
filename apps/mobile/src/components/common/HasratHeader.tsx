import { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Bell, Check, ChevronDown, MapPin, ShoppingCart, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS, RADII, SPACING } from '@/theme';
import { useDemoStore } from '@/store/demoStore';

const hdiLogo = require('@/assets/images/hdi-logo.png');

const DEMO_CITIES = [
  { city: 'Lucknow', region: 'Gomti Nagar, Uttar Pradesh' },
  { city: 'Delhi NCR', region: 'Connaught Place, New Delhi' },
  { city: 'Surat', region: 'Textile Market, Gujarat' },
  { city: 'Tiruppur', region: 'Apparel Park, Tamil Nadu' },
  { city: 'Kanpur', region: 'Civil Lines, Uttar Pradesh' },
  { city: 'Jaipur', region: 'MI Road, Rajasthan' },
];

interface HasratHeaderProps {
  showCart?: boolean;
}

export function HasratHeader({ showCart = false }: HasratHeaderProps) {
  const router = useRouter();
  const selectedLocation = useDemoStore((s) => s.selectedLocation);
  const setLocation = useDemoStore((s) => s.setLocation);
  const cartCount = useDemoStore((s) => s.cart.length);
  const activeRole = useDemoStore((s) => s.activeRole);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => setDropdownOpen(true)} style={styles.locationBtn}>
        <MapPin size={16} color={COLORS.primary} />
        <Text style={styles.locationText} numberOfLines={1}>
          {selectedLocation}
        </Text>
        <ChevronDown size={14} color={COLORS.text} />
      </Pressable>

      <Image source={hdiLogo} style={styles.logo} resizeMode="contain" />

      <View style={styles.rightRow}>
        {showCart && activeRole === 'buyer' ? (
          <Pressable onPress={() => router.push('/cart')} style={styles.iconBtn}>
            <ShoppingCart size={20} color={COLORS.text} />
            {cartCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartCount}</Text>
              </View>
            )}
          </Pressable>
        ) : null}

        <Pressable
          onPress={() =>
            router.push(activeRole === 'buyer' ? '/(buyer)/chat' : '/(seller)/rfq')
          }
          style={styles.iconBtn}
        >
          <Bell size={20} color={COLORS.text} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>2</Text>
          </View>
        </Pressable>

        <Pressable
          onPress={() =>
            router.push(activeRole === 'buyer' ? '/(buyer)/profile' : '/(seller)/store')
          }
          style={styles.avatarWrap}
        >
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80' }}
            style={styles.avatarImg}
          />
        </Pressable>
      </View>

      {/* Location Dropdown Modal */}
      <Modal
        visible={dropdownOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDropdownOpen(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setDropdownOpen(false)}>
          <Pressable style={styles.dropdownCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.dropdownHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <MapPin size={18} color={COLORS.primary} />
                <Text style={styles.dropdownTitle}>Select City / Hub</Text>
              </View>
              <Pressable onPress={() => setDropdownOpen(false)} hitSlop={8}>
                <X size={18} color={COLORS.textMuted} />
              </Pressable>
            </View>

            {DEMO_CITIES.map((item) => {
              const isSelected = selectedLocation === item.city;
              return (
                <Pressable
                  key={item.city}
                  onPress={() => {
                    setLocation(item.city);
                    setDropdownOpen(false);
                  }}
                  style={[styles.cityRow, isSelected && styles.cityRowActive]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.cityName, isSelected && styles.cityNameActive]}>
                      {item.city}
                    </Text>
                    <Text style={styles.cityRegion}>{item.region}</Text>
                  </View>
                  {isSelected && <Check size={18} color={COLORS.primary} />}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    backgroundColor: COLORS.white,
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    maxWidth: 112,
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: RADII.full,
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: '#F5CBD0',
  },
  locationText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  logo: {
    height: 48,
    width: 158,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBtn: {
    position: 'relative',
    padding: 4,
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -4,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.full,
    borderWidth: 1.5,
    borderColor: COLORS.white,
    minWidth: 17,
    height: 17,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  avatarWrap: {
    width: 34,
    height: 34,
    borderRadius: RADII.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(17, 24, 39, 0.45)',
    justifyContent: 'flex-start',
    paddingTop: 95,
    paddingHorizontal: SPACING.lg,
  },
  dropdownCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
    gap: 4,
  },
  dropdownHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    marginBottom: 4,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  dropdownTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: RADII.md,
  },
  cityRowActive: {
    backgroundColor: COLORS.blush,
  },
  cityName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  cityNameActive: {
    color: COLORS.primary,
  },
  cityRegion: {
    fontSize: 11.5,
    color: COLORS.textMuted,
    marginTop: 1,
  },
});
