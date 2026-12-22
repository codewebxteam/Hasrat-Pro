import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Stethoscope,
  X,
} from 'lucide-react-native';
import { StatusBadge } from '@/components/common';
import {
  DEMO_HOSPITALS,
  type DoctorAvailabilityStatus,
  type DoctorBooking,
  type DoctorProfile,
} from '@/constants/doctorData';
import { formatINR } from '@/shared';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

function getStatusConfig(status: DoctorAvailabilityStatus): {
  label: string;
  tone: 'green' | 'amber' | 'red' | 'slate';
  bookable: boolean;
  ctaText: string;
} {
  switch (status) {
    case 'available':
      return { label: 'AVAILABLE', tone: 'green', bookable: true, ctaText: 'Book Appointment' };
    case 'limited':
      return { label: 'FEW SLOTS LEFT', tone: 'amber', bookable: true, ctaText: 'Book Appointment' };
    case 'booking_full':
      return { label: 'BOOKING FULL', tone: 'red', bookable: false, ctaText: 'Booking Full' };
    case 'closed_today':
      return { label: 'CLOSED TODAY', tone: 'red', bookable: false, ctaText: 'Closed Today' };
    case 'on_leave':
      return { label: 'ON LEAVE', tone: 'slate', bookable: false, ctaText: 'Unavailable' };
  }
}

export default function HospitalDoctorsScreen() {
  const router = useRouter();
  const { hospitalId } = useLocalSearchParams<{ hospitalId: string }>();
  const hospital = DEMO_HOSPITALS.find((h) => h.id === hospitalId) ?? DEMO_HOSPITALS[0]!;

  const userName = useDemoStore((s) => s.userName);
  const addresses = useDemoStore((s) => s.addresses);
  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];
  const createDoctorBooking = useDemoStore((s) => s.createDoctorBooking);

  const [selectedDoctor, setSelectedDoctor] = useState<DoctorProfile | null>(null);
  const [patientName, setPatientName] = useState(userName);
  const [patientPhone, setPatientPhone] = useState('+91 98765 43210');
  const [patientAddress, setPatientAddress] = useState(
    defaultAddr ? `${defaultAddr.line}, ${defaultAddr.city}` : 'Gomti Nagar, Lucknow',
  );
  const [visitType, setVisitType] = useState<'First Visit' | 'Follow-up'>('First Visit');
  const [confirmedBooking, setConfirmedBooking] = useState<DoctorBooking | null>(null);

  const handleConfirmBooking = () => {
    if (!selectedDoctor) return;
    const booking = createDoctorBooking({
      city: hospital.city,
      hospitalId: hospital.id,
      hospitalName: hospital.name,
      hospitalAddress: hospital.address,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      patientName: patientName.trim() || userName,
      patientPhone: patientPhone.trim() || '+91 98765 43210',
      patientAddress: patientAddress.trim() || hospital.city,
      visitType,
      fee: selectedDoctor.fee,
      timings: selectedDoctor.timings,
    });
    setSelectedDoctor(null);
    setConfirmedBooking(booking);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.topTitle} numberOfLines={1}>{hospital.name}</Text>
          <Text style={styles.topSub}>{hospital.city} • Select a Doctor</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hospital Info Card */}
        <View style={styles.hospCard}>
          <View style={styles.rowBetween}>
            <Text style={styles.hospName}>{hospital.name}</Text>
            <StatusBadge
              label={hospital.isOpenToday ? 'OPEN TODAY' : 'CLOSED TODAY'}
              tone={hospital.isOpenToday ? 'green' : 'red'}
            />
          </View>
          <View style={styles.addrRow}>
            <MapPin size={14} color={COLORS.primary} style={{ marginTop: 2 }} />
            <Text style={styles.addrText}>
              {hospital.address} ({hospital.landmark})
            </Text>
          </View>
          <View style={styles.addrRow}>
            <Clock size={14} color={COLORS.secondary} />
            <Text style={styles.timingsText}>Timings: {hospital.timings}</Text>
          </View>
          {!hospital.isOpenToday && hospital.closedNote ? (
            <View style={styles.closedAlert}>
              <Text style={styles.closedAlertText}>{hospital.closedNote}</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.sectionHeading}>
          Doctors & Specialists ({hospital.doctors.length})
        </Text>

        {hospital.doctors.map((doc) => {
          const cfg = getStatusConfig(doc.status);
          const canBook = hospital.isOpenToday && cfg.bookable;
          return (
            <View key={doc.id} style={[styles.docCard, !canBook && styles.docCardMuted]}>
              <View style={styles.docTop}>
                <View style={styles.docAvatar}>
                  <Stethoscope size={22} color={COLORS.white} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.docName}>{doc.name}</Text>
                    <StatusBadge label={cfg.label} tone={cfg.tone} />
                  </View>
                  <Text style={styles.docQual}>{doc.qualification}</Text>
                  <Text style={styles.docSpec}>
                    {doc.specialty} • {doc.experienceYears} yrs exp
                  </Text>
                </View>
              </View>

              <View style={styles.docMetaRow}>
                <View style={styles.metaItem}>
                  <Clock size={13} color={COLORS.textMuted} />
                  <Text style={styles.metaText}>{doc.timings}</Text>
                </View>
                <Text style={styles.feeText}>Fee: {formatINR(doc.fee)}</Text>
              </View>

              <View style={styles.statusNoteBox}>
                <Text
                  style={[
                    styles.statusNoteText,
                    !canBook && { color: '#B91C1C' },
                  ]}
                >
                  {doc.statusNote}
                  {doc.nextAvailable ? ` • Next: ${doc.nextAvailable}` : ''}
                </Text>
              </View>

              <Pressable
                disabled={!canBook}
                onPress={() => setSelectedDoctor(doc)}
                style={[styles.bookBtn, !canBook && styles.bookBtnDisabled]}
              >
                <Text style={[styles.bookBtnText, !canBook && styles.bookBtnTextDisabled]}>
                  {hospital.isOpenToday ? cfg.ctaText : 'Hospital Closed Today'}
                </Text>
                {canBook ? <ArrowRight size={15} color={COLORS.white} /> : null}
              </Pressable>
            </View>
          );
        })}
      </ScrollView>

      {/* Step 4A: Booking Confirmation Modal */}
      <Modal
        visible={Boolean(selectedDoctor)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedDoctor(null)}
      >
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Confirm Appointment</Text>
              <Pressable onPress={() => setSelectedDoctor(null)}>
                <X size={20} color={COLORS.textMuted} />
              </Pressable>
            </View>

            <View style={styles.summaryBox}>
              <Text style={styles.sumDoc}>{selectedDoctor?.name}</Text>
              <Text style={styles.sumSub}>
                {selectedDoctor?.specialty} • {selectedDoctor?.timings}
              </Text>
              <Text style={styles.sumHosp}>{hospital.name}</Text>
            </View>

            <Text style={styles.label}>Patient Full Name</Text>
            <TextInput
              value={patientName}
              onChangeText={setPatientName}
              placeholder="Enter patient name"
              style={styles.input}
            />

            <Text style={styles.label}>Mobile Number (for Queue / Token SMS)</Text>
            <TextInput
              value={patientPhone}
              onChangeText={setPatientPhone}
              keyboardType="phone-pad"
              style={styles.input}
            />

            <Text style={styles.label}>Patient Address</Text>
            <TextInput
              value={patientAddress}
              onChangeText={setPatientAddress}
              placeholder="House/Flat No., Street, Area, City"
              style={styles.input}
              multiline
            />

            <Text style={styles.label}>Visit Type</Text>
            <View style={styles.visitRow}>
              {(['First Visit', 'Follow-up'] as const).map((vt) => (
                <Pressable
                  key={vt}
                  onPress={() => setVisitType(vt)}
                  style={[styles.visitChip, visitType === vt && styles.visitChipActive]}
                >
                  <Text style={[styles.visitText, visitType === vt && styles.visitTextActive]}>
                    {vt}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.feeSummary}>
              <Text style={styles.feeLabel}>Consultation Fee (Pay at Clinic / Online)</Text>
              <Text style={styles.feeVal}>{formatINR(selectedDoctor?.fee ?? 0)}</Text>
            </View>

            <Pressable style={styles.confirmBtn} onPress={handleConfirmBooking}>
              <CalendarCheck size={18} color={COLORS.white} />
              <Text style={styles.confirmText}>Confirm Booking</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Step 4B: Booking Confirmed Success Modal */}
      <Modal
        visible={Boolean(confirmedBooking)}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmedBooking(null)}
      >
        <View style={styles.successOverlay}>
          <View style={styles.successCard}>
            <View style={styles.successIconWrap}>
              <CheckCircle2 size={46} color={COLORS.success} />
            </View>
            <Text style={styles.successTitle}>Booking Confirmed!</Text>
            <Text style={styles.successMsg}>
              Your appointment has been booked successfully. You will receive your queue / token number shortly via SMS and app notification.
            </Text>

            <View style={styles.receiptBox}>
              <View style={styles.rowBetween}>
                <Text style={styles.recLabel}>Booking ID</Text>
                <Text style={styles.recVal}>{confirmedBooking?.bookingRef}</Text>
              </View>
              <View style={styles.rowBetween}>
                <Text style={styles.recLabel}>Doctor</Text>
                <Text style={styles.recVal}>{confirmedBooking?.doctorName}</Text>
              </View>
              <View style={styles.rowBetween}>
                <Text style={styles.recLabel}>Hospital</Text>
                <Text style={styles.recVal} numberOfLines={1}>{confirmedBooking?.hospitalName}</Text>
              </View>
              <View style={styles.rowBetween}>
                <Text style={styles.recLabel}>Patient</Text>
                <Text style={styles.recVal}>{confirmedBooking?.patientName}</Text>
              </View>
              <View style={styles.rowBetween}>
                <Text style={styles.recLabel}>Address</Text>
                <Text style={styles.recVal} numberOfLines={2}>{confirmedBooking?.patientAddress}</Text>
              </View>
              <View style={styles.rowBetween}>
                <Text style={styles.recLabel}>Status</Text>
                <StatusBadge label="TOKEN PENDING" tone="amber" />
              </View>
            </View>

            <View style={styles.successActions}>
              <Pressable
                style={styles.secondaryBtn}
                onPress={() => {
                  setConfirmedBooking(null);
                  router.replace('/(buyer)/orders');
                }}
              >
                <Text style={styles.secondaryBtnText}>View Bookings</Text>
              </Pressable>
              <Pressable
                style={styles.doneBtn}
                onPress={() => {
                  setConfirmedBooking(null);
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
  topTitle: { fontSize: 15.5, fontWeight: '800', color: COLORS.text },
  topSub: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 1 },
  scroll: { padding: SPACING.md, gap: 12 },
  hospCard: {
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 8,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  hospName: { flex: 1, fontSize: 15, fontWeight: '800', color: COLORS.text },
  addrRow: { flexDirection: 'row', gap: 6, alignItems: 'flex-start' },
  addrText: { flex: 1, fontSize: 12.5, color: COLORS.textSecondary, lineHeight: 17 },
  timingsText: { fontSize: 12.5, fontWeight: '700', color: COLORS.secondary },
  closedAlert: { backgroundColor: '#FEE2E2', borderRadius: RADII.sm, padding: 8 },
  closedAlertText: { fontSize: 12, fontWeight: '700', color: '#B91C1C' },
  sectionHeading: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  docCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 10,
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  docCardMuted: { backgroundColor: '#F8FAFC', opacity: 0.92 },
  docTop: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  docAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docName: { flex: 1, fontSize: 14.5, fontWeight: '800', color: COLORS.text },
  docQual: { fontSize: 11.5, color: COLORS.textSecondary, marginTop: 2 },
  docSpec: { fontSize: 12, fontWeight: '700', color: COLORS.primary, marginTop: 2 },
  docMetaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metaText: { fontSize: 12, color: COLORS.textSecondary, fontWeight: '600' },
  feeText: { fontSize: 14, fontWeight: '900', color: COLORS.text },
  statusNoteBox: {
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statusNoteText: { fontSize: 11.5, fontWeight: '700', color: COLORS.success },
  bookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 12,
  },
  bookBtnDisabled: { backgroundColor: '#E2E8F0' },
  bookBtnText: { color: COLORS.white, fontSize: 13.5, fontWeight: '800' },
  bookBtnTextDisabled: { color: '#64748B' },
  modalBg: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    padding: SPACING.xl,
    gap: 10,
  },
  modalTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  summaryBox: {
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.md,
    padding: 12,
    gap: 2,
  },
  sumDoc: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  sumSub: { fontSize: 12, fontWeight: '700', color: COLORS.secondary },
  sumHosp: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 2 },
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
  visitRow: { flexDirection: 'row', gap: 10 },
  visitChip: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  visitChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.blush },
  visitText: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary },
  visitTextActive: { color: COLORS.primary },
  feeSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  feeLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },
  feeVal: { fontSize: 16, fontWeight: '900', color: COLORS.primary },
  confirmBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 14,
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
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.successBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: { fontSize: 21, fontWeight: '900', color: COLORS.text },
  successMsg: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
  },
  receiptBox: {
    width: '100%',
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.md,
    padding: 12,
    gap: 8,
  },
  recLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },
  recVal: { fontSize: 12.5, color: COLORS.text, fontWeight: '800', maxWidth: '62%' },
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
