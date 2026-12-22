import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Award,
  Briefcase,
  CheckCircle2,
  FileText,
  HardHat,
  MapPin,
  Palette,
  Star,
  X,
} from 'lucide-react-native';
import { StatusBadge } from '@/components/common';
import {
  DEMO_CONTRACTORS,
  type ContractorBooking,
  type ContractorProfile,
} from '@/constants/contractorData';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function ContractorsSimpleScreen() {
  const router = useRouter();
  const userName = useDemoStore((s) => s.userName);
  const addresses = useDemoStore((s) => s.addresses);
  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];
  const createContractorBooking = useDemoStore((s) => s.createContractorBooking);

  const [tab, setTab] = useState<'contractor' | 'interior'>('contractor');
  const [quoteFor, setQuoteFor] = useState<ContractorProfile | null>(null);
  const [clientName, setClientName] = useState(userName);
  const [clientPhone, setClientPhone] = useState('+91 98765 43210');
  const [siteAddress, setSiteAddress] = useState(
    defaultAddr ? `${defaultAddr.line}, ${defaultAddr.city}` : 'Gomti Nagar, Lucknow',
  );
  const [approxArea, setApproxArea] = useState('1,800 sq.ft');
  const [confirmed, setConfirmed] = useState<ContractorBooking | null>(null);

  const list = DEMO_CONTRACTORS.filter((c) =>
    tab === 'interior'
      ? c.category === 'Interior Designer'
      : c.category === 'Civil Contractor' || c.category === 'Turnkey Builder',
  );

  const handleSubmitQuote = () => {
    if (!quoteFor) return;
    const booking = createContractorBooking({
      contractorId: quoteFor.id,
      contractorName: quoteFor.name,
      firmName: quoteFor.firmName,
      category: quoteFor.category,
      city: quoteFor.city,
      clientName: clientName.trim() || userName,
      clientPhone: clientPhone.trim() || '+91 98765 43210',
      siteAddress: siteAddress.trim() || quoteFor.city,
      projectType: tab === 'interior' ? 'Interior Design' : 'New Construction',
      approxAreaSqFt: approxArea.trim() || '1500',
      visitDate: 'Quote Requested',
      timeSlot: 'Callback within 2 hrs',
      rateLabel: quoteFor.rateLabel,
    });
    setQuoteFor(null);
    setConfirmed(booking);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.topTitle}>Contractors and Interior</Text>
          <Text style={styles.topSub}>Select a specialist and request a free quote</Text>
        </View>
      </View>

      {/* Simple 2-Tab Switcher */}
      <View style={styles.tabBar}>
        <Pressable
          onPress={() => setTab('contractor')}
          style={[styles.tabBtn, tab === 'contractor' && styles.tabBtnActive]}
        >
          <HardHat size={16} color={tab === 'contractor' ? COLORS.white : COLORS.textSecondary} />
          <Text style={[styles.tabText, tab === 'contractor' && styles.tabTextActive]}>
            Contractors
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setTab('interior')}
          style={[styles.tabBtn, tab === 'interior' && styles.tabBtnActive]}
        >
          <Palette size={16} color={tab === 'interior' ? COLORS.white : COLORS.textSecondary} />
          <Text style={[styles.tabText, tab === 'interior' && styles.tabTextActive]}>
            Interior Designers
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {list.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconCircle, tab === 'interior' && { backgroundColor: COLORS.secondary }]}>
                {tab === 'interior' ? (
                  <Palette size={20} color={COLORS.white} />
                ) : (
                  <HardHat size={20} color={COLORS.white} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.firmName}>{item.firmName}</Text>
                <Text style={styles.personName}>{item.name}</Text>
              </View>
              <View style={styles.ratingPill}>
                <Star size={11} color="#F59E0B" fill="#F59E0B" />
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
            </View>

            <View style={styles.metaRow}>
              <MapPin size={13} color={COLORS.primary} />
              <Text style={styles.metaText}>{item.address}</Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statPill}>
                <Award size={13} color={COLORS.primary} />
                <Text style={styles.statText}>{item.experienceYears} Yrs Experience</Text>
              </View>
              <View style={styles.statPill}>
                <Briefcase size={13} color={COLORS.secondary} />
                <Text style={styles.statText}>{item.projectsCompleted}+ Projects Done</Text>
              </View>
            </View>

            <Text style={styles.workSummary}>
              Work: {item.specialties.join(' • ')}
            </Text>

            <View style={styles.footerRow}>
              <View>
                <Text style={styles.rateLabel}>Starting Rate</Text>
                <Text style={styles.rateVal}>{item.rateLabel}</Text>
              </View>
              <Pressable style={styles.quoteBtn} onPress={() => setQuoteFor(item)}>
                <FileText size={15} color={COLORS.white} />
                <Text style={styles.quoteBtnText}>Get Quote</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Simple Get Quote Modal */}
      <Modal
        visible={Boolean(quoteFor)}
        transparent
        animationType="slide"
        onRequestClose={() => setQuoteFor(null)}
      >
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Get Free Quote</Text>
              <Pressable onPress={() => setQuoteFor(null)}>
                <X size={20} color={COLORS.textMuted} />
              </Pressable>
            </View>
            <Text style={styles.modalSub}>{quoteFor?.firmName} ({quoteFor?.city})</Text>

            <Text style={styles.label}>Your Name</Text>
            <TextInput value={clientName} onChangeText={setClientName} style={styles.input} />

            <Text style={styles.label}>Mobile Number</Text>
            <TextInput value={clientPhone} onChangeText={setClientPhone} keyboardType="phone-pad" style={styles.input} />

            <Text style={styles.label}>Site / Project Address</Text>
            <TextInput value={siteAddress} onChangeText={setSiteAddress} style={styles.input} multiline />

            <Text style={styles.label}>Work Details / Approx Area (sq.ft)</Text>
            <TextInput value={approxArea} onChangeText={setApproxArea} placeholder="e.g. 1,800 sq.ft 3 BHK Interior" style={styles.input} />

            <Pressable style={styles.submitBtn} onPress={handleSubmitQuote}>
              <Text style={styles.submitText}>Submit Quote Request</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Confirmation Modal */}
      <Modal
        visible={Boolean(confirmed)}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmed(null)}
      >
        <View style={styles.successOverlay}>
          <View style={styles.successCard}>
            <View style={styles.successIcon}>
              <CheckCircle2 size={44} color={COLORS.success} />
            </View>
            <Text style={styles.successTitle}>Quote Request Sent!</Text>
            <Text style={styles.successMsg}>
              Your request has been sent to {confirmed?.firmName}. You will receive your quotation and callback shortly.
            </Text>
            <StatusBadge label={`Ref: ${confirmed?.bookingRef ?? ''}`} tone="blue" />

            <View style={styles.successActions}>
              <Pressable
                style={styles.secondaryBtn}
                onPress={() => {
                  setConfirmed(null);
                  router.replace('/(buyer)/orders');
                }}
              >
                <Text style={styles.secondaryText}>View Bookings</Text>
              </Pressable>
              <Pressable
                style={styles.doneBtn}
                onPress={() => {
                  setConfirmed(null);
                  router.replace('/(buyer)');
                }}
              >
                <Text style={styles.doneText}>Back to Home</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
  tabBar: {
    flexDirection: 'row',
    marginHorizontal: SPACING.md,
    marginTop: 12,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 4,
    gap: 6,
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: RADII.md,
  },
  tabBtnActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.white },
  list: { padding: SPACING.md, gap: 12 },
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
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  firmName: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  personName: { fontSize: 12, fontWeight: '700', color: COLORS.primary, marginTop: 1 },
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
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metaText: { fontSize: 12, color: COLORS.textSecondary, flex: 1 },
  statsRow: { flexDirection: 'row', gap: 8 },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADII.sm,
  },
  statText: { fontSize: 11, fontWeight: '700', color: COLORS.text },
  workSummary: { fontSize: 12, color: COLORS.textMuted, lineHeight: 17 },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingTop: 10,
  },
  rateLabel: { fontSize: 10.5, color: COLORS.textMuted, fontWeight: '600' },
  rateVal: { fontSize: 13.5, fontWeight: '800', color: COLORS.text },
  quoteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADII.md,
  },
  quoteBtnText: { color: COLORS.white, fontSize: 13, fontWeight: '800' },
  modalBg: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    padding: SPACING.xl,
    gap: 10,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  modalSub: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  label: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.text,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  submitText: { color: COLORS.white, fontSize: 15, fontWeight: '800' },
  successOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  successCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: 12,
  },
  successIcon: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.successBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: { fontSize: 20, fontWeight: '900', color: COLORS.text },
  successMsg: { fontSize: 13, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 19 },
  successActions: { flexDirection: 'row', gap: 10, width: '100%', marginTop: 4 },
  secondaryBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryText: { color: COLORS.primary, fontWeight: '800', fontSize: 13 },
  doneBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  doneText: { color: COLORS.white, fontWeight: '800', fontSize: 13 },
});
