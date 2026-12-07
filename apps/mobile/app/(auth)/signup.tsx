import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle2, ShoppingBag, Store } from 'lucide-react-native';
import type { PlatformRole } from '@marketplace/shared';
import { COLORS, RADII, SPACING } from '@/theme';
import { useDemoStore } from '@/store/demoStore';

export default function SignupScreen() {
  const router = useRouter();
  const loginDemo = useDemoStore((s) => s.loginDemo);
  const [selectedRole, setSelectedRole] = useState<PlatformRole>('buyer');
  const [name, setName] = useState('Aditya Sharma');
  const [phone, setPhone] = useState('+91 98765 43210');

  const handleContinue = () => {
    if (selectedRole === 'buyer') {
      loginDemo('buyer', name);
      router.replace('/(buyer)');
    } else {
      router.push('/(auth)/seller-onboarding');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.heading}>Create Your Account</Text>
        <Text style={styles.subHeading}>How do you want to use the platform?</Text>

        <View style={styles.roleList}>
          <Pressable
            onPress={() => setSelectedRole('buyer')}
            style={[styles.roleCard, selectedRole === 'buyer' && styles.roleCardActive]}
          >
            <View style={styles.roleIconBox}>
              <ShoppingBag size={24} color={COLORS.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.roleTitle}>Buyer</Text>
              <Text style={styles.roleDesc}>I want to purchase products and services.</Text>
            </View>
            {selectedRole === 'buyer' && <CheckCircle2 size={22} color={COLORS.primary} />}
          </Pressable>

          <Pressable
            onPress={() => setSelectedRole('seller')}
            style={[styles.roleCard, selectedRole === 'seller' && styles.roleCardActive]}
          >
            <View style={styles.roleIconBox}>
              <Store size={24} color={COLORS.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.roleTitle}>Seller</Text>
              <Text style={styles.roleDesc}>I want to sell my products and services.</Text>
            </View>
            {selectedRole === 'seller' && <CheckCircle2 size={22} color={COLORS.primary} />}
          </Pressable>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput value={name} onChangeText={setName} style={styles.input} />

          <Text style={styles.label}>Mobile Number / Email</Text>
          <TextInput value={phone} onChangeText={setPhone} style={styles.input} />

          <Text style={styles.note}>
            You can also switch between Buyer and Seller roles later from your Profile.
          </Text>

          <Pressable style={styles.primaryBtn} onPress={handleContinue}>
            <Text style={styles.primaryBtnText}>
              {selectedRole === 'buyer' ? 'Enter Buyer Dashboard' : 'Continue to Seller KYC'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { padding: SPACING.xl },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 16 },
  backText: { fontSize: 14, fontWeight: '600', color: COLORS.text },
  heading: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  subHeading: { fontSize: 15, fontWeight: '600', color: COLORS.primary, marginTop: 6, marginBottom: 18 },
  roleList: { gap: 12 },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: SPACING.lg,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  roleCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.blush,
  },
  roleIconBox: {
    width: 46,
    height: 46,
    borderRadius: RADII.md,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  roleDesc: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  form: { marginTop: 24, gap: 10 },
  label: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.text,
  },
  note: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },
  primaryBtn: {
    marginTop: 14,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 15,
    alignItems: 'center',
  },
  primaryBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
});
