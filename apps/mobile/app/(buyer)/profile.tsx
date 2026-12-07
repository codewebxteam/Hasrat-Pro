import { useState } from 'react';
import { Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeftRight,
  CheckCircle2,
  ChevronRight,
  Headphones,
  Heart,
  LogOut,
  MapPin,
  ShoppingCart,
  Trash2,
  Wallet,
  X,
} from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { HasratHeader, StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function BuyerProfileScreen() {
  const router = useRouter();
  const userName = useDemoStore((s) => s.userName);
  const selectedLocation = useDemoStore((s) => s.selectedLocation);
  const wishlistIds = useDemoStore((s) => s.wishlistIds);
  const products = useDemoStore((s) => s.products);
  const toggleWishlist = useDemoStore((s) => s.toggleWishlist);
  const addresses = useDemoStore((s) => s.addresses);
  const addAddress = useDemoStore((s) => s.addAddress);
  const setDefaultAddress = useDemoStore((s) => s.setDefaultAddress);
  const cartCount = useDemoStore((s) => s.cart.length);
  const switchRole = useDemoStore((s) => s.switchRole);
  const logoutDemo = useDemoStore((s) => s.logoutDemo);

  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [addressOpen, setAddressOpen] = useState(false);
  const [emiOpen, setEmiOpen] = useState(false);

  const [newLabel, setNewLabel] = useState('');
  const [newLine, setNewLine] = useState('');
  const [newCity, setNewCity] = useState(selectedLocation);

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));
  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];

  const handleAddAddress = () => {
    if (!newLabel.trim() || !newLine.trim()) return;
    addAddress({
      label: newLabel.trim(),
      recipient: userName,
      phone: '+91 98765 43210',
      line: newLine.trim(),
      city: newCity.trim() || selectedLocation,
    });
    setNewLabel('');
    setNewLine('');
  };

  const handleSwitchToSeller = () => {
    switchRole('seller');
    router.replace('/(seller)');
  };

  const handleLogout = () => {
    logoutDemo();
    router.replace('/(auth)');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader showCart />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AS</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{userName}</Text>
            <Text style={styles.sub}>Active Role: Buyer • {selectedLocation}</Text>
            <View style={{ marginTop: 6 }}>
              <StatusBadge label="Dual-Role Account (Buyer + Seller)" tone="red" />
            </View>
          </View>
        </View>

        <View style={styles.quickStatsRow}>
          <Pressable style={styles.qStat} onPress={() => router.push('/(buyer)/orders')}>
            <Text style={styles.qStatVal}>{useDemoStore.getState().orders.length}</Text>
            <Text style={styles.qStatLbl}>Bookings</Text>
          </Pressable>
          <Pressable style={styles.qStat} onPress={() => setWishlistOpen(true)}>
            <Text style={styles.qStatVal}>{wishlistProducts.length}</Text>
            <Text style={styles.qStatLbl}>Wishlist</Text>
          </Pressable>
          <Pressable style={styles.qStat} onPress={() => setAddressOpen(true)}>
            <Text style={styles.qStatVal}>{addresses.length}</Text>
            <Text style={styles.qStatLbl}>Addresses</Text>
          </Pressable>
        </View>

        <Pressable style={styles.switchBtn} onPress={handleSwitchToSeller}>
          <ArrowLeftRight size={20} color={COLORS.white} />
          <View style={{ flex: 1 }}>
            <Text style={styles.switchTitle}>Switch to Seller Dashboard</Text>
            <Text style={styles.switchSub}>Manage your store, products, RFQs & vendor orders</Text>
          </View>
          <ChevronRight size={18} color={COLORS.white} />
        </Pressable>

        <View style={styles.menuCard}>
          <Pressable style={styles.menuRow} onPress={() => router.push('/cart')}>
            <ShoppingCart size={18} color={COLORS.primary} />
            <Text style={styles.menuLabel}>My Multi-Vendor Cart</Text>
            <StatusBadge label={`${cartCount} items`} tone="red" />
            <ChevronRight size={16} color={COLORS.textMuted} />
          </Pressable>

          <Pressable style={styles.menuRow} onPress={() => setWishlistOpen(true)}>
            <Heart size={18} color={COLORS.primary} />
            <Text style={styles.menuLabel}>Saved Wishlist</Text>
            <StatusBadge label={`${wishlistProducts.length} saved`} tone="slate" />
            <ChevronRight size={16} color={COLORS.textMuted} />
          </Pressable>

          <Pressable style={styles.menuRow} onPress={() => setAddressOpen(true)}>
            <MapPin size={18} color={COLORS.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.menuLabel}>Delivery Addresses ({addresses.length})</Text>
              <Text style={styles.menuSub} numberOfLines={1}>{defaultAddr?.line}</Text>
            </View>
            <ChevronRight size={16} color={COLORS.textMuted} />
          </Pressable>

          <Pressable style={styles.menuRow} onPress={() => setEmiOpen(true)}>
            <Wallet size={18} color={COLORS.primary} />
            <Text style={styles.menuLabel}>Finance & EMI / B2B Credit</Text>
            <StatusBadge label="₹10L Limit" tone="green" />
            <ChevronRight size={16} color={COLORS.textMuted} />
          </Pressable>

          <Pressable style={[styles.menuRow, { borderBottomWidth: 0 }]} onPress={() => router.push('/(buyer)/chat')}>
            <Headphones size={18} color={COLORS.primary} />
            <Text style={styles.menuLabel}>Complaint & Support</Text>
            <ChevronRight size={16} color={COLORS.textMuted} />
          </Pressable>
        </View>

        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <LogOut size={18} color={COLORS.primary} />
          <Text style={styles.logoutText}>Back to Login / Role Demo</Text>
        </Pressable>
      </ScrollView>

      {/* Wishlist Modal */}
      <Modal visible={wishlistOpen} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Saved Wishlist ({wishlistProducts.length})</Text>
              <Pressable onPress={() => setWishlistOpen(false)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <ScrollView style={{ maxHeight: 340 }} contentContainerStyle={{ gap: 10 }}>
              {wishlistProducts.length === 0 ? (
                <Text style={styles.emptyModal}>No saved items yet.</Text>
              ) : (
                wishlistProducts.map((p) => (
                  <Pressable
                    key={p.id}
                    onPress={() => {
                      setWishlistOpen(false);
                      router.push(`/product/${p.id}`);
                    }}
                    style={styles.wishRow}
                  >
                    <Image source={{ uri: p.imageUrl }} style={styles.wishImg} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.wishTitle} numberOfLines={1}>{p.title}</Text>
                      <Text style={styles.wishPrice}>{formatINR(p.price)} / {p.unit}</Text>
                    </View>
                    <Pressable onPress={() => toggleWishlist(p.id)} hitSlop={8}>
                      <Trash2 size={17} color={COLORS.primary} />
                    </Pressable>
                  </Pressable>
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Addresses Modal */}
      <Modal visible={addressOpen} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Delivery Addresses</Text>
              <Pressable onPress={() => setAddressOpen(false)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <ScrollView style={{ maxHeight: 240 }} contentContainerStyle={{ gap: 8 }}>
              {addresses.map((a) => (
                <Pressable
                  key={a.id}
                  onPress={() => setDefaultAddress(a.id)}
                  style={[styles.addrCard, a.isDefault && styles.addrCardActive]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.addrLabel}>{a.label}</Text>
                    <Text style={styles.addrLine}>{a.line}, {a.city}</Text>
                  </View>
                  {a.isDefault && <CheckCircle2 size={18} color={COLORS.primary} />}
                </Pressable>
              ))}
            </ScrollView>
            <Text style={styles.addTitle}>Add New Address</Text>
            <TextInput value={newLabel} onChangeText={setNewLabel} placeholder="Label (e.g., Site Office)" style={styles.input} />
            <TextInput value={newLine} onChangeText={setNewLine} placeholder="Street / Plot Address" style={styles.input} />
            <TextInput value={newCity} onChangeText={setNewCity} placeholder="City, State" style={styles.input} />
            <Pressable style={styles.primaryBtn} onPress={handleAddAddress}>
              <Text style={styles.primaryBtnText}>Save Address</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Finance & EMI Modal */}
      <Modal visible={emiOpen} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Finance & EMI / B2B Credit</Text>
              <Pressable onPress={() => setEmiOpen(false)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <Text style={styles.emiHighlight}>Pre-Approved Limit: {formatINR(1000000)}</Text>
            <Text style={styles.emiText}>
              Eligible for 0% 30-day B2B Credit Terms & 6–24 Month Construction / Bulk Order EMI via Hasrat Finance Partners.
            </Text>
            <Pressable
              style={styles.primaryBtn}
              onPress={() => {
                setEmiOpen(false);
                Alert.alert('EMI Enabled', 'Finance & EMI options will appear automatically at Checkout.');
              }}
            >
              <Text style={styles.primaryBtnText}>Apply at Checkout</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { padding: SPACING.md, gap: 14 },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder, borderRadius: RADII.lg, padding: SPACING.lg },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: COLORS.white, fontSize: 18, fontWeight: '900' },
  name: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 12.5, color: COLORS.textMuted, marginTop: 2 },
  quickStatsRow: { flexDirection: 'row', gap: 10 },
  qStat: { flex: 1, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md, paddingVertical: 10, alignItems: 'center' },
  qStatVal: { fontSize: 16, fontWeight: '900', color: COLORS.primary },
  qStatLbl: { fontSize: 11, fontWeight: '700', color: COLORS.textMuted, marginTop: 2 },
  switchBtn: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.primary, borderRadius: RADII.lg, padding: SPACING.lg },
  switchTitle: { color: COLORS.white, fontSize: 15, fontWeight: '800' },
  switchSub: { color: 'rgba(255,255,255,0.85)', fontSize: 11.5, marginTop: 2 },
  menuCard: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: SPACING.md, borderBottomWidth: 1, borderColor: COLORS.border },
  menuLabel: { flex: 1, fontSize: 14, fontWeight: '700', color: COLORS.text },
  menuSub: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 1 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.blushBorder, backgroundColor: COLORS.blush },
  logoutText: { color: COLORS.primary, fontWeight: '800', fontSize: 14 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: COLORS.white, borderTopLeftRadius: RADII.xl, borderTopRightRadius: RADII.xl, padding: SPACING.xl, gap: 10 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  emptyModal: { textAlign: 'center', color: COLORS.textMuted, paddingVertical: 20 },
  wishRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 8, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md },
  wishImg: { width: 48, height: 48, borderRadius: 8 },
  wishTitle: { fontSize: 13.5, fontWeight: '700', color: COLORS.text },
  wishPrice: { fontSize: 12.5, fontWeight: '800', color: COLORS.primary, marginTop: 2 },
  addrCard: { flexDirection: 'row', alignItems: 'center', padding: 10, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md },
  addrCardActive: { borderColor: COLORS.primary, backgroundColor: COLORS.blush },
  addrLabel: { fontSize: 13.5, fontWeight: '800', color: COLORS.text },
  addrLine: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  addTitle: { fontSize: 13.5, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md, padding: 10, fontSize: 13.5 },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 13, alignItems: 'center', marginTop: 4 },
  primaryBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 14 },
  emiHighlight: { fontSize: 18, fontWeight: '900', color: COLORS.success },
  emiText: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 19 },
});
