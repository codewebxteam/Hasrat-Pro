import { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Compass,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react-native';
import { StatusBadge } from '@/components/common';
import { DEMO_PROPERTIES, type SiteVisitBooking } from '@/constants/propertyData';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

const VISIT_DATES = ['Tomorrow', 'This Saturday', 'This Sunday', 'Next Monday'] as const;
const TIME_SLOTS = ['10:00 AM – 12:00 PM', '12:30 PM – 03:00 PM', '04:00 PM – 06:00 PM'] as const;
const VISIT_MODES = ['In-Person Site Visit', 'Cab Pickup Requested', 'Live Video Tour'] as const;

export default function PropertyDetailScreen() {
  const router = useRouter();
  const { id, book } = useLocalSearchParams<{ id: string; book?: string }>();
  const property = DEMO_PROPERTIES.find((p) => p.id === id) ?? DEMO_PROPERTIES[0]!;

  const userName = useDemoStore((s) => s.userName);
  const addresses = useDemoStore((s) => s.addresses);
  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];
  const createSiteVisitBooking = useDemoStore((s) => s.createSiteVisitBooking);

  const [visitModalOpen, setVisitModalOpen] = useState(book === '1');
  const [visitorName, setVisitorName] = useState(userName);
  const [visitorPhone, setVisitorPhone] = useState('+91 98765 43210');
  const [visitorAddress, setVisitorAddress] = useState(
    defaultAddr ? `${defaultAddr.line}, ${defaultAddr.city}` : 'Gomti Nagar, Lucknow',
  );
  const [visitDate, setVisitDate] = useState<string>(VISIT_DATES[0]);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [visitMode, setVisitMode] = useState<SiteVisitBooking['visitMode']>('In-Person Site Visit');
  const [confirmedVisit, setConfirmedVisit] = useState<SiteVisitBooking | null>(null);

  const handleConfirmVisit = () => {
    const booking = createSiteVisitBooking({
      propertyId: property.id,
      propertyTitle: property.title,
      propertyType: property.propertyType,
      city: property.city,
      fullAddress: property.fullAddress,
      priceLabel: property.priceLabel,
      visitorName: visitorName.trim() || userName,
      visitorPhone: visitorPhone.trim() || '+91 98765 43210',
      visitorAddress: visitorAddress.trim() || property.city,
      visitDate,
      timeSlot,
      visitMode,
    });
    setVisitModalOpen(false);
    setConfirmedVisit(booking);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <Text style={styles.topTitle} numberOfLines={1}>Property Details</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Image source={{ uri: property.imageUrl }} style={styles.heroImg} resizeMode="cover" />

        <View style={styles.body}>
          <View style={styles.badgesRow}>
            <StatusBadge label={property.propertyType.toUpperCase()} tone="blue" />
            <StatusBadge label={property.possessionStatus} tone="green" />
            <View style={styles.reraPill}>
              <ShieldCheck size={12} color={COLORS.secondary} />
              <Text style={styles.reraText}>RERA: {property.reraId}</Text>
            </View>
          </View>

          <Text style={styles.title}>{property.title}</Text>
          <Text style={styles.price}>
            {property.priceLabel} <Text style={styles.rate}>({property.pricePerSqFt})</Text>
          </Text>

          <View style={styles.addrCard}>
            <MapPin size={15} color={COLORS.primary} style={{ marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.addrTitle}>{property.locality}, {property.city}</Text>
              <Text style={styles.addrSub}>{property.fullAddress}</Text>
            </View>
          </View>

          {/* Key Specs Grid */}
          <View style={styles.specsGrid}>
            <View style={styles.specBox}>
              <Text style={styles.specLabel}>Configuration / Area</Text>
              <Text style={styles.specVal}>{property.areaLabel}</Text>
            </View>
            <View style={styles.specBox}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Compass size={12} color={COLORS.secondary} />
                <Text style={styles.specLabel}>Facing</Text>
              </View>
              <Text style={styles.specVal}>{property.facing}</Text>
            </View>
          </View>

          <View style={styles.builderRow}>
            <Building2 size={16} color={COLORS.primary} />
            <Text style={styles.builderText}>Developer: {property.builderName}</Text>
          </View>

          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.desc}>{property.description}</Text>

          <Text style={styles.sectionTitle}>Project Highlights</Text>
          <View style={styles.chipWrap}>
            {property.highlights.map((h) => (
              <View key={h} style={styles.hlChip}>
                <Text style={styles.hlText}>{h}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Amenities</Text>
          <View style={styles.chipWrap}>
            {property.amenities.map((a) => (
              <View key={a} style={styles.amChip}>
                <CheckCircle2 size={12} color={COLORS.secondary} />
                <Text style={styles.amText}>{a}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Sticky Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerPrice}>{property.priceLabel}</Text>
          <Text style={styles.footerSub}>Zero Brokerage • Free Site Visit</Text>
        </View>
        <Pressable style={styles.bookBtn} onPress={() => setVisitModalOpen(true)}>
          <CalendarCheck size={17} color={COLORS.white} />
          <Text style={styles.bookBtnText}>Schedule Site Visit</Text>
        </Pressable>
      </View>

      {/* Site Visit Booking Modal */}
      <Modal
        visible={visitModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setVisitModalOpen(false)}
      >
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Schedule Property Site Visit</Text>
              <Pressable onPress={() => setVisitModalOpen(false)}>
                <X size={20} color={COLORS.textMuted} />
              </Pressable>
            </View>
            <ScrollView style={{ maxHeight: 470 }} contentContainerStyle={{ gap: 10 }}>
              <Text style={styles.modalPropTitle}>{property.title}</Text>

              <Text style={styles.label}>Your Full Name</Text>
              <TextInput value={visitorName} onChangeText={setVisitorName} style={styles.input} />

              <Text style={styles.label}>Mobile Number</Text>
              <TextInput value={visitorPhone} onChangeText={setVisitorPhone} keyboardType="phone-pad" style={styles.input} />

              <Text style={styles.label}>Your Address (for Pickup / Coordination)</Text>
              <TextInput value={visitorAddress} onChangeText={setVisitorAddress} style={styles.input} multiline />

              <Text style={styles.label}>Preferred Visit Date</Text>
              <View style={styles.optionRow}>
                {VISIT_DATES.map((d) => (
                  <Pressable
                    key={d}
                    onPress={() => setVisitDate(d)}
                    style={[styles.optChip, visitDate === d && styles.optChipActive]}
                  >
                    <Text style={[styles.optText, visitDate === d && styles.optTextActive]}>{d}</Text>
                  </Pressable>
                ))}
              </View>

              <Text style={styles.label}>Preferred Time Slot</Text>
              <View style={styles.optionRow}>
                {TIME_SLOTS.map((slot) => (
                  <Pressable
                    key={slot}
                    onPress={() => setTimeSlot(slot)}
                    style={[styles.optChip, timeSlot === slot && styles.optChipActive]}
                  >
                    <Text style={[styles.optText, timeSlot === slot && styles.optTextActive]}>{slot}</Text>
                  </Pressable>
                ))}
              </View>

              <Text style={styles.label}>Visit Mode</Text>
              <View style={styles.optionRow}>
                {VISIT_MODES.map((mode) => (
                  <Pressable
                    key={mode}
                    onPress={() => setVisitMode(mode)}
                    style={[styles.optChip, visitMode === mode && styles.optChipActive]}
                  >
                    <Text style={[styles.optText, visitMode === mode && styles.optTextActive]}>{mode}</Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>

            <Pressable style={styles.confirmBtn} onPress={handleConfirmVisit}>
              <CalendarCheck size={18} color={COLORS.white} />
              <Text style={styles.confirmText}>Confirm Site Visit</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Site Visit Confirmed Success Modal */}
      <Modal
        visible={Boolean(confirmedVisit)}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmedVisit(null)}
      >
        <View style={styles.successOverlay}>
          <View style={styles.successCard}>
            <View style={styles.successIconWrap}>
              <CheckCircle2 size={44} color={COLORS.success} />
            </View>
            <Text style={styles.successTitle}>Site Visit Scheduled!</Text>
            <Text style={styles.successMsg}>
              Your property site visit is confirmed. Our relationship manager will contact you shortly with exact location pin & cab details.
            </Text>

            <View style={styles.receiptBox}>
              <View style={styles.recRow}>
                <Text style={styles.recLabel}>Booking ID</Text>
                <Text style={styles.recVal}>{confirmedVisit?.bookingRef}</Text>
              </View>
              <View style={styles.recRow}>
                <Text style={styles.recLabel}>Property</Text>
                <Text style={styles.recVal} numberOfLines={1}>{confirmedVisit?.propertyTitle}</Text>
              </View>
              <View style={styles.recRow}>
                <Text style={styles.recLabel}>Schedule</Text>
                <Text style={styles.recVal}>
                  {confirmedVisit?.visitDate} • {confirmedVisit?.timeSlot}
                </Text>
              </View>
              <View style={styles.recRow}>
                <Text style={styles.recLabel}>Mode</Text>
                <Text style={styles.recVal}>{confirmedVisit?.visitMode}</Text>
              </View>
            </View>

            <View style={styles.successActions}>
              <Pressable
                style={styles.secondaryBtn}
                onPress={() => {
                  setConfirmedVisit(null);
                  router.replace('/(buyer)/orders');
                }}
              >
                <Text style={styles.secondaryBtnText}>View Bookings</Text>
              </Pressable>
              <Pressable
                style={styles.doneBtn}
                onPress={() => {
                  setConfirmedVisit(null);
                  router.replace('/(buyer)');
                }}
              >
                <Text style={styles.doneBtnText}>Back to Home</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  backBtn: { padding: 4 },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  scroll: { paddingBottom: 24 },
  heroImg: { width: '100%', height: 230 },
  body: { padding: SPACING.lg, gap: 12 },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
  reraPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.secondaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.full,
  },
  reraText: { fontSize: 10.5, fontWeight: '800', color: COLORS.secondary },
  title: { fontSize: 19, fontWeight: '800', color: COLORS.text, lineHeight: 24 },
  price: { fontSize: 22, fontWeight: '900', color: COLORS.primary },
  rate: { fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  addrCard: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.md,
    padding: 12,
  },
  addrTitle: { fontSize: 13.5, fontWeight: '800', color: COLORS.text },
  addrSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2, lineHeight: 17 },
  specsGrid: { flexDirection: 'row', gap: 10 },
  specBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    padding: 10,
    gap: 3,
  },
  specLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: '600' },
  specVal: { fontSize: 13.5, fontWeight: '800', color: COLORS.text },
  builderRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  builderText: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  desc: { fontSize: 13.5, color: COLORS.textSecondary, lineHeight: 20 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  hlChip: {
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.sm,
  },
  hlText: { fontSize: 11.5, fontWeight: '700', color: COLORS.primary },
  amChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADII.md,
  },
  amText: { fontSize: 11.5, fontWeight: '700', color: COLORS.textSecondary },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  footerPrice: { fontSize: 18, fontWeight: '900', color: COLORS.primary },
  footerSub: { fontSize: 11, color: COLORS.secondary, fontWeight: '700' },
  bookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: RADII.md,
  },
  bookBtnText: { color: COLORS.white, fontSize: 14, fontWeight: '800' },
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
  modalPropTitle: { fontSize: 13.5, fontWeight: '700', color: COLORS.primary },
  label: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13.5,
    color: COLORS.text,
  },
  optionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  optChip: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  optChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.blush },
  optText: { fontSize: 11.5, fontWeight: '700', color: COLORS.textSecondary },
  optTextActive: { color: COLORS.primary },
  confirmBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 14,
    marginTop: 4,
  },
  confirmText: { color: COLORS.white, fontSize: 15, fontWeight: '800' },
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
  successIconWrap: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.successBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: { fontSize: 20, fontWeight: '900', color: COLORS.text },
  successMsg: { fontSize: 13, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 19 },
  receiptBox: {
    width: '100%',
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.md,
    padding: 12,
    gap: 8,
  },
  recRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  recLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },
  recVal: { fontSize: 12, color: COLORS.text, fontWeight: '800', maxWidth: '64%', textAlign: 'right' },
  successActions: { flexDirection: 'row', gap: 10, width: '100%', marginTop: 4 },
  secondaryBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryBtnText: { color: COLORS.primary, fontWeight: '800', fontSize: 13 },
  doneBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  doneBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 13 },
});
