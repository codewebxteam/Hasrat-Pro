import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { COLORS, RADII, SPACING } from '@/theme';
import { useDemoStore } from '@/store/demoStore';

export default function SignupScreen() {
  const router = useRouter();
  const loginDemo = useDemoStore((s) => s.loginDemo);
  const [name, setName] = useState('Aditya Sharma');
  const [phone, setPhone] = useState('+91 98765 43210');

  const handleContinue = () => {
    loginDemo('buyer', name);
    router.replace('/(buyer)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.heading}>Create Your Account</Text>
        <Text style={styles.subHeading}>Book • Consult • Shop • Grow with Hasrat Pro</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput value={name} onChangeText={setName} style={styles.input} />

          <Text style={styles.label}>Mobile Number / Email</Text>
          <TextInput value={phone} onChangeText={setPhone} style={styles.input} />

          <Pressable style={styles.primaryBtn} onPress={handleContinue}>
            <Text style={styles.primaryBtnText}>Continue to Hasrat Pro</Text>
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
  subHeading: { fontSize: 14, fontWeight: '600', color: COLORS.primary, marginTop: 6, marginBottom: 18 },
  form: { marginTop: 8, gap: 10 },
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
  primaryBtn: {
    marginTop: 14,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 15,
    alignItems: 'center',
  },
  primaryBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
});
