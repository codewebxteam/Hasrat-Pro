import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Edit3,
  FileText,
  HardHat,
  Headphones,
  LogOut,
  MapPin,
  Package,
  Stethoscope,
  Store,
  Wallet,
  X,
} from 'lucide-react-native';
import { formatINR } from '@/shared';
import { HasratHeader, StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function BuyerProfileScreen() {
  const router = useRouter();
  const userName = useDemoStore((s) => s.userName);
  const selectedLocation = useDemoStore((s) => s.selectedLocation);
  const updateProfile = useDemoStore((s) => s.updateProfile);

  const doctorBookings = useDemoStore((s) => s.doctorBookings);
  const siteVisitBookings = useDemoStore((s) => s.siteVisitBookings);
  const contractorBookings = useDemoStore((s) => s.contractorBookings);
  const orders = useDemoStore((s) => s.orders);
  const rfqs = useDemoStore((s) => s.rfqs);
  const addresses = useDemoStore((s) => s.addresses);
  const addAddress = useDemoStore((s) => s.addAddress);
  const setDefaultAddress = useDemoStore((s) => s.setDefaultAddress);
  const logoutDemo = useDemoStore((s) => s.logoutDemo);

  const [editOpen, setEditOpen] = useState(false);
  const [draftName, setDraftName] = useState(userName);
  const [draftCity, setDraftCity] = useState(selectedLocation);

  const [addressOpen, setAddressOpen] = useState(false);
  const [emiOpen, setEmiOpen] = useState(false);

  const [newLabel, setNewLabel] = useState('');
  const [newLine, setNewLine] = useState('');
  const [newCity, setNewCity] = useState(selectedLocation);

  const totalBookings =
    doctorBookings.length + siteVisitBookings.length + contractorBookings.length;
  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];

  const initials = userName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'HP';

  const handleSaveProfile = () => {
    updateProfile(draftName.trim() || userName, draftCity.trim() || selectedLocation);
    setEditOpen(false);
  };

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

  const handleLogout = () => {
    logoutDemo();
    router.replace('/(auth)');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* User Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{userName}</Text>
            <Text style={styles.sub}>+91 98765 43210 • {selectedLocation}</Text>
            <View style={{ marginTop: 6 }}>
              <StatusBadge label="Verified Hasrat Pro Member" tone="green" />
            </View>
          </View>
          <Pressable
            onPress={() => {
              setDraftName(userName);
              setDraftCity(selectedLocation);
              setEditOpen(true);
            }}
            style={styles.editBtn}
          >
            <Edit3 size={16} color={COLORS.primary} />
          </Pressable>
        </View>

        {/* Live 3-Column Activity Summary */}
        <View style={styles.quickStatsRow}>
          <Pressable style={styles.qStat} onPress={() => router.push('/(buyer)/orders')}>
            <Text style={styles.qStatVal}>{totalBookings}</Text>
            <Text style={styles.qStatLbl}>Bookings</Text>
          </Pressable>
          <Pressable style={styles.qStat} onPress={() => router.push('/(buyer)/categories')}>
            <Text style={styles.qStatVal}>{orders.length}</Text>
            <Text style={styles.qStatLbl}>Orders</Text>
          </Pressable>
          <Pressable style={styles.qStat} onPress={() => router.push('/(buyer)/categories')}>
            <Text style={styles.qStatVal}>{rfqs.length}</Text>
            <Text style={styles.qStatLbl}>Quotations</Text>
          </Pressable>
        </View>

        {/* Quick Service Launchers */}
        <Text style={styles.sectionTitle}>Quick Services</Text>
        <View style={styles.servicesRow}>
          <Pressable style={styles.srvPill} onPress={() => router.push('/doctors')}>
            <Stethoscope size={17} color={COLORS.secondary} />
            <Text style={styles.srvText}>Doctors</Text>
          </Pressable>
          <Pressable style={styles.srvPill} onPress={() => router.push('/property')}>
            <Building2 size={17} color={COLORS.primary} />
            <Text style={styles.srvText}>Property</Text>
          </Pressable>
          <Pressable style={styles.srvPill} onPress={() => router.push('/contractors')}>
            <HardHat size={17} color="#D97706" />
            <Text style={styles.srvText}>Contractors</Text>
          </Pressable>
          <Pressable style={styles.srvPill} onPress={() => router.push('/shops')}>
            <Store size={17} color={COLORS.primary} />
            <Text style={styles.srvText}>Wholesale</Text>
          </Pressable>
        </View>

        {/* Account & Management Menu */}
        <Text style={styles.sectionTitle}>Manage Everything</Text>
        <View style={styles.menuCard}>
          <Pressable style={styles.menuRow} onPress={() => router.push('/(buyer)/orders')}>
            <CalendarCheck size={18} color={COLORS.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.menuLabel}>My Bookings</Text>
              <Text style={styles.menuSub}>Doctors, Site Visits & Contractor Quotes</Text>
            </View>
            <StatusBadge label={`${totalBookings}`} tone="blue" />
            <ChevronRight size={16} color={COLORS.textMuted} />
          </Pressable>

          <Pressable style={styles.menuRow} onPress={() => router.push('/(buyer)/categories')}>
            <Package size={18} color={COLORS.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.menuLabel}>Orders & Quotations</Text>
              <Text style={styles.menuSub}>Wholesale purchases & dealer quotes</Text>
            </View>
            <StatusBadge label={`${orders.length + rfqs.length}`} tone="slate" />
            <ChevronRight size={16} color={COLORS.textMuted} />
          </Pressable>

          <Pressable style={styles.menuRow} onPress={() => setAddressOpen(true)}>
            <MapPin size={18} color={COLORS.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.menuLabel}>Saved Addresses ({addresses.length})</Text>
              <Text style={styles.menuSub} numberOfLines={1}>{defaultAddr?.line}</Text>
            </View>
            <ChevronRight size={16} color={COLORS.textMuted} />
          </Pressable>

          <Pressable style={styles.menuRow} onPress={() => setEmiOpen(true)}>
            <Wallet size={18} color={COLORS.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.menuLabel}>Finance & EMI</Text>
              <Text style={styles.menuSub}>Property & Bulk Order EMI options</Text>
            </View>
            <StatusBadge label="₹10L Limit" tone="green" />
            <ChevronRight size={16} color={COLORS.textMuted} />
          </Pressable>

          <Pressable
            style={[styles.menuRow, { borderBottomWidth: 0 }]}
            onPress={() => router.push('/(buyer)/chat')}
          >
            <Headphones size={18} color={COLORS.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.menuLabel}>Help, Chat & Support</Text>
              <Text style={styles.menuSub}>24×7 assistance & messages</Text>
            </View>
            <ChevronRight size={16} color={COLORS.textMuted} />
          </Pressable>
        </View>

        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <LogOut size={18} color={COLORS.primary} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </Pressable>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={editOpen} transparent animationType="slide" onRequestClose={() => setEditOpen(false)}>
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <Pressable onPress={() => setEditOpen(false)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <Text style={styles.label}>Full Name</Text>
            <TextInput value={draftName} onChangeText={setDraftName} style={styles.input} />
            <Text style={styles.label}>Default City</Text>
            <TextInput value={draftCity} onChangeText={setDraftCity} style={styles.input} />
            <Pressable style={styles.primaryBtn} onPress={handleSaveProfile}>
              <Text style={styles.primaryBtnText}>Save Profile</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Addresses Modal */}
      <Modal visible={addressOpen} transparent animationType="slide" onRequestClose={() => setAddressOpen(false)}>
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Saved Addresses</Text>
              <Pressable onPress={() => setAddressOpen(false)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <ScrollView style={{ maxHeight: 220 }} contentContainerStyle={{ gap: 8 }}>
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
            <TextInput value={newLabel} onChangeText={setNewLabel} placeholder="Label (e.g., Home / Site Office)" style={styles.input} />
            <TextInput value={newLine} onChangeText={setNewLine} placeholder="Full Street / Plot Address" style={styles.input} />
            <TextInput value={newCity} onChangeText={setNewCity} placeholder="City, State" style={styles.input} />
            <Pressable style={styles.primaryBtn} onPress={handleAddAddress}>
              <Text style={styles.primaryBtnText}>Save Address</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Finance & EMI Modal */}
      <Modal visible={emiOpen} transparent animationType="slide" onRequestClose={() => setEmiOpen(false)}>
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Finance & EMI / B2B Credit</Text>
              <Pressable onPress={() => setEmiOpen(false)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <Text style={styles.emiHighlight}>Pre-Approved Limit: {formatINR(1000000)}</Text>
            <Text style={styles.emiText}>
              Eligible for 0% 30-day B2B Credit Terms & 6–24 Month EMI on Property, Contractors, and Wholesale Orders via Hasrat Finance Partners.
            </Text>
            <Pressable
              style={styles.primaryBtn}
              onPress={() => {
                setEmiOpen(false);
                Alert.alert('EMI Ready', 'Finance & EMI options are active on your account.');
              }}
            >
              <Text style={styles.primaryBtnText}>Okay, Got It</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SPACING.md, gap: 14 },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.lg,
    padding: SPACING.md,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: COLORS.white, fontSize: 18, fontWeight: '900' },
  name: { fontSize: 17.5, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  editBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
  },
  quickStatsRow: { flexDirection: 'row', gap: 10 },
  qStat: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  qStatVal: { fontSize: 17, fontWeight: '900', color: COLORS.primary },
  qStatLbl: { fontSize: 11, fontWeight: '700', color: COLORS.textMuted, marginTop: 2 },
  sectionTitle: { fontSize: 14.5, fontWeight: '800', color: COLORS.text },
  servicesRow: { flexDirection: 'row', gap: 8 },
  srvPill: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 5,
  },
  srvText: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary },
  menuCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  menuLabel: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  menuSub: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 1 },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    backgroundColor: COLORS.blush,
  },
  logoutText: { color: COLORS.primary, fontWeight: '800', fontSize: 14 },
  modalBg: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    padding: SPACING.xl,
    gap: 10,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { fontSize: 17.5, fontWeight: '800', color: COLORS.text },
  label: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary },
  addrCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
  },
  addrCardActive: { borderColor: COLORS.primary, backgroundColor: COLORS.blush },
  addrLabel: { fontSize: 13.5, fontWeight: '800', color: COLORS.text },
  addrLine: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  addTitle: { fontSize: 13.5, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    padding: 10,
    fontSize: 13.5,
    color: COLORS.text,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 14 },
  emiHighlight: { fontSize: 18, fontWeight: '900', color: COLORS.success },
  emiText: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 19 },
});
