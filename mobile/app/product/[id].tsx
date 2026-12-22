import { useState } from 'react';
import { Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle2, FileText, Star, X } from 'lucide-react-native';
import { StatusBadge } from '@/components/common';
import { formatINR } from '@/shared';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const products = useDemoStore((s) => s.products);
  const userName = useDemoStore((s) => s.userName);
  const selectedLocation = useDemoStore((s) => s.selectedLocation);
  const submitRfq = useDemoStore((s) => s.submitRfq);

  const product = products.find((p) => p.id === id) ?? products[0]!;

  const [quoteVisible, setQuoteVisible] = useState(false);
  const [name, setName] = useState(userName);
  const [phone, setPhone] = useState('+91 98765 43210');
  const [sqftOrQty, setSqftOrQty] = useState(String(product.moq));
  const [details, setDetails] = useState('');

  const handleSendQuote = () => {
    submitRfq({
      product,
      qty: parseInt(sqftOrQty, 10) || product.moq,
      variantSummary: `${name.trim() || userName} • ${phone.trim()} • ${details.trim() || 'Standard requirement'}`,
      deliveryCity: selectedLocation,
    });
    setQuoteVisible(false);
    setDetails('');
    Alert.alert('Quote Request Sent', 'You will receive your quotation shortly in the Offers tab.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.iconBtn}>
          <ArrowLeft size={20} color={COLORS.text} />
        </Pressable>
        <Text style={styles.topTitle}>Service & Product Details</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: product.imageUrl }} style={styles.heroImg} resizeMode="cover" />

        <View style={styles.body}>
          <View style={styles.topRow}>
            <StatusBadge label={product.isService ? 'Service' : 'Material / Product'} tone="blue" />
            <View style={styles.ratingPill}>
              <Star size={12} color="#F59E0B" fill="#F59E0B" />
              <Text style={styles.ratingText}>{product.rating} Rated</Text>
            </View>
          </View>

          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>
            {formatINR(product.price)} <Text style={styles.unit}>/ {product.unit}</Text>
          </Text>

          {product.attributes.specs ? (
            <View style={styles.specBox}>
              <CheckCircle2 size={15} color={COLORS.secondary} />
              <Text style={styles.specText}>{product.attributes.specs}</Text>
            </View>
          ) : null}

          <Text style={styles.sectionTitle}>Details</Text>
          <Text style={styles.desc}>{product.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerPrice}>{formatINR(product.price)} / {product.unit}</Text>
          <Text style={styles.footerSub}>Get customized rate for your requirement</Text>
        </View>
        <Pressable style={styles.quoteBtn} onPress={() => setQuoteVisible(true)}>
          <FileText size={17} color={COLORS.white} />
          <Text style={styles.quoteBtnText}>Get Quote</Text>
        </Pressable>
      </View>

      <Modal
        visible={quoteVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setQuoteVisible(false)}
      >
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Get Quote</Text>
              <Pressable onPress={() => setQuoteVisible(false)}>
                <X size={20} color={COLORS.textMuted} />
              </Pressable>
            </View>
            <Text style={styles.modalSub}>{product.title}</Text>

            <Text style={styles.label}>Your Name</Text>
            <TextInput value={name} onChangeText={setName} style={styles.input} />

            <Text style={styles.label}>Mobile Number</Text>
            <TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} />

            <Text style={styles.label}>Area / Quantity (sq.ft or {product.unit})</Text>
            <TextInput value={sqftOrQty} onChangeText={setSqftOrQty} keyboardType="number-pad" style={styles.input} />

            <Text style={styles.label}>Short Details (Optional)</Text>
            <TextInput
              value={details}
              onChangeText={setDetails}
              placeholder="Site location, timeline, or specific requirement..."
              style={styles.input}
              multiline
            />

            <Pressable style={styles.submitBtn} onPress={handleSendQuote}>
              <Text style={styles.submitText}>Submit Quote Request</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: SPACING.md, borderBottomWidth: 1, borderColor: COLORS.border },
  iconBtn: { padding: 4 },
  topTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  scroll: { paddingBottom: 24 },
  heroImg: { width: '100%', height: 220 },
  body: { padding: SPACING.lg, gap: 10 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ratingPill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#FEF3C7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: RADII.full },
  ratingText: { fontSize: 11, fontWeight: '800', color: '#B45309' },
  title: { fontSize: 19, fontWeight: '800', color: COLORS.text },
  price: { fontSize: 20, fontWeight: '900', color: COLORS.primary },
  unit: { fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  specBox: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder, borderRadius: RADII.md, padding: 10 },
  specText: { fontSize: 12.5, fontWeight: '700', color: COLORS.text, flex: 1 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  desc: { fontSize: 13.5, color: COLORS.textSecondary, lineHeight: 20 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.md, borderTopWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.white },
  footerPrice: { fontSize: 16, fontWeight: '900', color: COLORS.primary },
  footerSub: { fontSize: 11, color: COLORS.textMuted },
  quoteBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingHorizontal: 18, paddingVertical: 13 },
  quoteBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 14 },
  modalBg: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: COLORS.white, borderTopLeftRadius: RADII.xl, borderTopRightRadius: RADII.xl, padding: SPACING.xl, gap: 10 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  modalSub: { fontSize: 13, color: COLORS.primary, fontWeight: '700' },
  label: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: COLORS.text },
  submitBtn: { backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  submitText: { color: COLORS.white, fontWeight: '800', fontSize: 15 },
});
