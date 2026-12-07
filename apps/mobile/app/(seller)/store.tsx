import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeftRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Edit3,
  IndianRupee,
  LogOut,
  ShieldCheck,
  X,
} from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { HasratHeader, StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function SellerStoreSettingsScreen() {
  const router = useRouter();
  const sellerStoreName = useDemoStore((s) => s.sellerStoreName);
  const updateSellerStoreName = useDemoStore((s) => s.updateSellerStoreName);
  const selectedLocation = useDemoStore((s) => s.selectedLocation);
  const productsCount = useDemoStore((s) => s.products.length);
  const orders = useDemoStore((s) => s.orders);
  const switchRole = useDemoStore((s) => s.switchRole);
  const logoutDemo = useDemoStore((s) => s.logoutDemo);

  const [editOpen, setEditOpen] = useState(false);
  const [draftName, setDraftName] = useState(sellerStoreName);
  const [payoutOpen, setPayoutOpen] = useState(false);

  const vendorOrders = orders.flatMap((o) => o.vendorOrders);

  const handleSaveStore = () => {
    if (draftName.trim()) {
      updateSellerStoreName(draftName.trim());
    }
    setEditOpen(false);
  };

  const handleSwitchToBuyer = () => {
    switchRole('buyer');
    router.replace('/(buyer)');
  };

  const handleLogout = () => {
    logoutDemo();
    router.replace('/(auth)');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader showCart={false} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.storeCard}>
          <View style={styles.storeAvatar}>
            <Building2 size={24} color={COLORS.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{sellerStoreName}</Text>
            <Text style={styles.sub}>Manufacturer • {selectedLocation}</Text>
          </View>
          <Pressable
            onPress={() => {
              setDraftName(sellerStoreName);
              setEditOpen(true);
            }}
            style={styles.editBtn}
          >
            <Edit3 size={16} color={COLORS.primary} />
          </Pressable>
        </View>

        {/* 3-Column Store Stats */}
        <View style={styles.statsRow}>
          <Pressable style={styles.statBox} onPress={() => router.push('/(seller)/catalogue')}>
            <Text style={styles.statVal}>{productsCount}</Text>
            <Text style={styles.statLbl}>Active SKUs</Text>
          </Pressable>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>★ 4.8</Text>
            <Text style={styles.statLbl}>Store Rating</Text>
          </View>
          <Pressable style={styles.statBox} onPress={() => router.push('/(seller)/orders')}>
            <Text style={styles.statVal}>{vendorOrders.length}</Text>
            <Text style={styles.statLbl}>Orders</Text>
          </Pressable>
        </View>

        <Pressable style={styles.switchBtn} onPress={handleSwitchToBuyer}>
          <ArrowLeftRight size={20} color={COLORS.white} />
          <View style={{ flex: 1 }}>
            <Text style={styles.switchTitle}>Switch to Buyer Mode</Text>
            <Text style={styles.switchSub}>Browse marketplace, place bulk orders & RFQs</Text>
          </View>
          <ChevronRight size={18} color={COLORS.white} />
        </Pressable>

        {/* Payment Records & Payouts */}
        <Pressable style={styles.payoutRow} onPress={() => setPayoutOpen(true)}>
          <IndianRupee size={18} color={COLORS.primary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.payoutTitle}>Payment Records & Settlements</Text>
            <Text style={styles.payoutSub}>View settled & pending vendor payouts</Text>
          </View>
          <StatusBadge label="View" tone="green" />
          <ChevronRight size={16} color={COLORS.textMuted} />
        </Pressable>

        {/* Verified KYC Docs */}
        <View style={styles.kycCard}>
          <View style={styles.kycHeader}>
            <ShieldCheck size={18} color={COLORS.success} />
            <Text style={styles.kycTitle}>Verified Business Documents</Text>
          </View>
          {[
            { label: 'GST Certificate (09AABCU9603R1ZM)', detail: 'Active • Verified by Verification Admin' },
            { label: 'PAN & Bank Account (HDFC ****4821)', detail: 'IFSC: HDFC0001204 • Penny-drop verified' },
            { label: `Factory / Warehouse (${selectedLocation})`, detail: 'Plot 42, Transport Nagar • Geo-verified' },
          ].map((doc) => (
            <Pressable
              key={doc.label}
              onPress={() => Alert.alert(doc.label, doc.detail)}
              style={styles.docRow}
            >
              <Text style={styles.docText}>{doc.label}</Text>
              <CheckCircle2 size={16} color={COLORS.success} />
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <LogOut size={18} color={COLORS.primary} />
          <Text style={styles.logoutText}>Back to Login / Role Demo</Text>
        </Pressable>
      </ScrollView>

      {/* Edit Store Modal */}
      <Modal visible={editOpen} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Edit Store Profile</Text>
              <Pressable onPress={() => setEditOpen(false)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <Text style={styles.label}>Store Name</Text>
            <TextInput value={draftName} onChangeText={setDraftName} style={styles.input} />
            <Pressable style={styles.primaryBtn} onPress={handleSaveStore}>
              <Text style={styles.primaryBtnText}>Save Store Profile</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Payout History Modal */}
      <Modal visible={payoutOpen} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Vendor Payout Records</Text>
              <Pressable onPress={() => setPayoutOpen(false)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            {vendorOrders.map((vo) => (
              <View key={vo.id} style={styles.settleRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.settleTitle}>{vo.vendorOrderNumber} • {vo.invoiceNumber}</Text>
                  <Text style={styles.settleSub}>{vo.status.toUpperCase()}</Text>
                </View>
                <Text style={styles.settleVal}>{formatINR(vo.total)}</Text>
              </View>
            ))}
            <Pressable style={styles.primaryBtn} onPress={() => setPayoutOpen(false)}>
              <Text style={styles.primaryBtnText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { padding: SPACING.md, gap: 12 },
  storeCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder, borderRadius: RADII.lg, padding: SPACING.md },
  storeAvatar: { width: 46, height: 46, borderRadius: 14, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  editBtn: { padding: 8, borderRadius: 10, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.blushBorder },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: { flex: 1, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md, paddingVertical: 10, alignItems: 'center' },
  statVal: { fontSize: 15.5, fontWeight: '900', color: COLORS.primary },
  statLbl: { fontSize: 11, fontWeight: '700', color: COLORS.textMuted, marginTop: 2 },
  switchBtn: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.primary, borderRadius: RADII.lg, padding: SPACING.lg },
  switchTitle: { color: COLORS.white, fontSize: 15, fontWeight: '800' },
  switchSub: { color: 'rgba(255,255,255,0.85)', fontSize: 11.5, marginTop: 2 },
  payoutRow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, padding: SPACING.md },
  payoutTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  payoutSub: { fontSize: 11.5, color: COLORS.textMuted },
  kycCard: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, padding: SPACING.md, gap: 10 },
  kycHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  kycTitle: { fontSize: 14.5, fontWeight: '800', color: COLORS.text },
  docRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, borderTopWidth: 1, borderColor: COLORS.border },
  docText: { fontSize: 12.5, color: COLORS.textSecondary, flex: 1 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.blushBorder, backgroundColor: COLORS.blush },
  logoutText: { color: COLORS.primary, fontWeight: '800', fontSize: 14 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: COLORS.white, borderTopLeftRadius: RADII.xl, borderTopRightRadius: RADII.xl, padding: SPACING.xl, gap: 10 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  label: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md, padding: 11, fontSize: 14 },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 13, alignItems: 'center', marginTop: 4 },
  primaryBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 14 },
  settleRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderColor: COLORS.border },
  settleTitle: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  settleSub: { fontSize: 11, color: COLORS.textMuted },
  settleVal: { fontSize: 14, fontWeight: '900', color: COLORS.success },
});
