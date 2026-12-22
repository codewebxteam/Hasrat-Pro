import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowRight, Smartphone } from 'lucide-react-native';
import { COLORS, RADII, SPACING } from '@/theme';
import { useDemoStore } from '@/store/demoStore';

const hasratProLogo = require('@/assets/images/hasrat-pro-logo.png');

export default function LoginScreen() {
  const router = useRouter();
  const loginDemo = useDemoStore((s) => s.loginDemo);
  const [identifier, setIdentifier] = useState('+91 98765 43210');

  const handleLogin = () => {
    loginDemo('buyer');
    router.replace('/(buyer)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.logoBox}>
            <Image source={hasratProLogo} style={styles.logo} resizeMode="contain" />
            <Text style={styles.brandName}>HASRAT PRO</Text>
            <Text style={styles.tagline}>
              A UNIT OF HASRAT DEVELOPMENT GROUP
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

            <Pressable style={styles.primaryBtn} onPress={handleLogin}>
              <Text style={styles.primaryBtnText}>Continue with OTP (Demo)</Text>
              <ArrowRight size={18} color={COLORS.white} />
            </Pressable>

            <Pressable style={styles.signupLink} onPress={() => router.push('/(auth)/signup')}>
              <Text style={styles.signupText}>
                New to Hasrat Pro? <Text style={styles.signupAccent}>Create Account</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flexGrow: 1, padding: SPACING.xl, justifyContent: 'center' },
  logoBox: { alignItems: 'center', marginBottom: 24 },
  logo: { width: 84, height: 84 },
  brandName: { marginTop: 10, fontSize: 24, fontWeight: '900', color: COLORS.primary, letterSpacing: 1 },
  tagline: { marginTop: 3, fontSize: 10, fontWeight: '700', color: COLORS.textMuted, letterSpacing: 0.6 },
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
});
