import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowRight, Building2, ShoppingBag, Smartphone } from 'lucide-react-native';
import { COLORS, RADII, SPACING } from '@/theme';
import { useDemoStore } from '@/store/demoStore';

const hdiLogo = require('@/assets/images/hdi-logo.png');

export default function LoginScreen() {
  const router = useRouter();
  const loginDemo = useDemoStore((s) => s.loginDemo);
  const [identifier, setIdentifier] = useState('+91 98765 43210');

  const handleLogin = (role: 'buyer' | 'seller') => {
    loginDemo(role);
    router.replace(role === 'buyer' ? '/(buyer)' : '/(seller)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.logoBox}>
            <Image source={hdiLogo} style={styles.logo} resizeMode="contain" />
            <Text style={styles.tagline}>
              B2B + B2C Multi-Vendor Marketplace
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Welcome Back</Text>
            <Text style={styles.cardSub}>Sign in with your mobile number or email to continue</Text>

            <View style={styles.inputRow}>
              <Smartphone size={18} color={COLORS.primary} />
              <TextInput
                value={identifier}
                onChangeText={setIdentifier}
                placeholder="Mobile Number or Email"
                placeholderTextColor={COLORS.textMuted}
                style={styles.input}
              />
            </View>

            <Pressable style={styles.primaryBtn} onPress={() => handleLogin('buyer')}>
              <Text style={styles.primaryBtnText}>Continue with OTP (Demo)</Text>
              <ArrowRight size={18} color={COLORS.white} />
            </Pressable>

            <Pressable style={styles.signupLink} onPress={() => router.push('/(auth)/signup')}>
              <Text style={styles.signupText}>
                New to Hasrat Group? <Text style={styles.signupAccent}>Create Account</Text>
              </Text>
            </Pressable>
          </View>

          <View style={styles.demoBox}>
            <Text style={styles.demoLabel}>INSTANT CLIENT DEMO SWITCHER</Text>
            <View style={styles.demoRow}>
              <Pressable style={styles.demoBtn} onPress={() => handleLogin('buyer')}>
                <ShoppingBag size={18} color={COLORS.primary} />
                <Text style={styles.demoBtnTitle}>Buyer App</Text>
                <Text style={styles.demoBtnSub}>Home, Bulk, RFQ</Text>
              </Pressable>
              <Pressable style={styles.demoBtn} onPress={() => handleLogin('seller')}>
                <Building2 size={18} color={COLORS.primary} />
                <Text style={styles.demoBtnTitle}>Seller App</Text>
                <Text style={styles.demoBtnSub}>Store, Orders, Quotes</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flexGrow: 1, padding: SPACING.xl, justifyContent: 'center' },
  logoBox: { alignItems: 'center', marginBottom: 28 },
  logo: { width: 220, height: 74 },
  tagline: { marginTop: 6, fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  card: {
    backgroundColor: COLORS.blush,
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.xl,
    padding: SPACING.xl,
  },
  cardTitle: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  cardSub: { fontSize: 13, color: COLORS.textMuted, marginTop: 4, marginBottom: 18 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  input: { flex: 1, fontSize: 15, color: COLORS.text },
  primaryBtn: {
    marginTop: 16,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  signupLink: { marginTop: 16, alignItems: 'center' },
  signupText: { fontSize: 13, color: COLORS.textSecondary },
  signupAccent: { color: COLORS.primary, fontWeight: '700' },
  demoBox: { marginTop: 28 },
  demoLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: 10,
  },
  demoRow: { flexDirection: 'row', gap: 12 },
  demoBtn: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.blushBorder,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    alignItems: 'center',
    gap: 4,
  },
  demoBtnTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  demoBtnSub: { fontSize: 11, color: COLORS.textMuted },
});
