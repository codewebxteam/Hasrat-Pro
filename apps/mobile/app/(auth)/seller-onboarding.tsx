import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle2, FileUp, ShieldCheck } from 'lucide-react-native';
import { COLORS, RADII, SPACING } from '@/theme';
import { useDemoStore } from '@/store/demoStore';

export default function SellerOnboardingScreen() {
  const router = useRouter();
  const loginDemo = useDemoStore((s) => s.loginDemo);
  const [businessType, setBusinessType] = useState<'Manufacturer' | 'Trader'>('Manufacturer');
  const [businessName, setBusinessName] = useState('Hasrat Infra & Materials Pvt. Ltd.');
  const [gst, setGst] = useState('09AABCU9603R1ZM');
  const [warehouse, setWarehouse] = useState('Plot 42, Transport Nagar, Lucknow, UP');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const enterDashboard = () => {
    loginDemo('seller', businessName);
    router.replace('/(seller)');
  };

  if (submitted) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.successBox}>
          <ShieldCheck size={56} color={COLORS.success} />
          <Text style={styles.successTitle}>KYC Submitted for Verification</Text>
          <Text style={styles.successSub}>
            Admin team reviews GST, Bank Details, and Factory/Warehouse documents. In this demo, you can preview the active Seller Dashboard right away.
          </Text>
          <Pressable style={styles.primaryBtn} onPress={enterDashboard}>
            <Text style={styles.primaryBtnText}>Preview Seller Dashboard</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.heading}>Seller Business Onboarding</Text>
        <Text style={styles.sub}>Complete business & KYC details for Admin verification</Text>

        <Text style={styles.label}>Business Type</Text>
        <View style={styles.chipRow}>
          {(['Manufacturer', 'Trader'] as const).map((type) => (
            <Pressable
              key={type}
              onPress={() => setBusinessType(type)}
              style={[styles.chip, businessType === type && styles.chipActive]}
            >
              <Text style={[styles.chipText, businessType === type && styles.chipTextActive]}>{type}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Registered Business / Store Name</Text>
        <TextInput value={businessName} onChangeText={setBusinessName} style={styles.input} />

        <Text style={styles.label}>GST Number (where applicable)</Text>
        <TextInput value={gst} onChangeText={setGst} style={styles.input} />

        <Text style={styles.label}>Factory / Warehouse Address</Text>
        <TextInput value={warehouse} onChangeText={setWarehouse} style={styles.input} multiline />

        <Text style={styles.label}>Bank & KYC Documents (ImageKit Secure Upload)</Text>
        <View style={styles.docList}>
          {['GST Certificate', 'PAN Card & Cancelled Cheque', 'Factory / Warehouse Photo'].map((doc) => (
            <View key={doc} style={styles.docRow}>
              <FileUp size={18} color={COLORS.primary} />
              <Text style={styles.docName}>{doc}</Text>
              <CheckCircle2 size={18} color={COLORS.success} />
            </View>
          ))}
        </View>

        <Pressable style={styles.primaryBtn} onPress={handleSubmit}>
          <Text style={styles.primaryBtnText}>Submit for Admin Verification</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { padding: SPACING.xl, gap: 10 },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  backText: { fontSize: 14, fontWeight: '600', color: COLORS.text },
  heading: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 13, color: COLORS.textMuted, marginBottom: 8 },
  label: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary, marginTop: 6 },
  chipRow: { flexDirection: 'row', gap: 10 },
  chip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  chipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.blush },
  chipText: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary },
  chipTextActive: { color: COLORS.primary },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.text,
  },
  docList: { gap: 8, marginTop: 4 },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.md,
    padding: 12,
  },
  docName: { flex: 1, fontSize: 13, fontWeight: '600', color: COLORS.text },
  primaryBtn: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  primaryBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  successBox: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.xxl, gap: 14 },
  successTitle: { fontSize: 22, fontWeight: '800', color: COLORS.text, textAlign: 'center' },
  successSub: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', lineHeight: 20 },
});
