import { useState } from 'react';
import { Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Edit3, Plus, Star, Trash2, X } from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { HasratHeader, SearchBar, StatusBadge } from '@/components/common';
import { HASRAT_CATEGORIES, type DemoProduct } from '@/constants/mockData';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function SellerCatalogueScreen() {
  const products = useDemoStore((s) => s.products);
  const addDemoProduct = useDemoStore((s) => s.addDemoProduct);
  const updateDemoProduct = useDemoStore((s) => s.updateDemoProduct);
  const deleteDemoProduct = useDemoStore((s) => s.deleteDemoProduct);

  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');

  const [addVisible, setAddVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('450');
  const [moq, setMoq] = useState('100');
  const [unit, setUnit] = useState('piece');
  const [newCatId, setNewCatId] = useState('cat-9');
  const [isService, setIsService] = useState(false);

  const [editItem, setEditItem] = useState<DemoProduct | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [editMoq, setEditMoq] = useState('');

  const filtered = products.filter((p) => {
    const matchCat = selectedCat === 'all' || p.categoryId === selectedCat;
    const matchQ = !search.trim() || p.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  const handleAdd = () => {
    if (!title.trim()) return;
    addDemoProduct(
      title.trim(),
      parseFloat(price) || 450,
      parseInt(moq, 10) || 100,
      unit || 'piece',
      newCatId,
      isService,
    );
    setTitle('');
    setAddVisible(false);
  };

  const openEdit = (p: DemoProduct) => {
    setEditItem(p);
    setEditPrice(String(p.price));
    setEditMoq(String(p.moq));
  };

  const handleSaveEdit = () => {
    if (!editItem) return;
    updateDemoProduct(
      editItem.id,
      parseFloat(editPrice) || editItem.price,
      parseInt(editMoq, 10) || editItem.moq,
    );
    setEditItem(null);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader showCart={false} />
      <View style={{ marginTop: 4 }}>
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search your SKUs & services..." />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll} contentContainerStyle={styles.chipRow}>
        <Pressable onPress={() => setSelectedCat('all')} style={[styles.chip, selectedCat === 'all' && styles.chipActive]}>
          <Text style={[styles.chipText, selectedCat === 'all' && styles.chipTextActive]}>All ({products.length})</Text>
        </Pressable>
        {HASRAT_CATEGORIES.map((c) => (
          <Pressable key={c.id} onPress={() => setSelectedCat(c.id)} style={[styles.chip, selectedCat === c.id && styles.chipActive]}>
            <Text style={[styles.chipText, selectedCat === c.id && styles.chipTextActive]}>{c.number}. {c.shortTitle}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.heading}>My Catalogue</Text>
            <Text style={styles.sub}>{filtered.length} active listings</Text>
          </View>
          <Pressable style={styles.addBtn} onPress={() => setAddVisible(true)}>
            <Plus size={16} color={COLORS.white} />
            <Text style={styles.addText}>Add SKU</Text>
          </Pressable>
        </View>

        {filtered.map((p) => (
          <View key={p.id} style={styles.card}>
            <Image source={{ uri: p.imageUrl }} style={styles.img} />
            <View style={{ flex: 1, padding: 10, justifyContent: 'space-between' }}>
              <View style={styles.rowBetween}>
                <StatusBadge label={p.isService ? 'Service' : 'Product'} tone={p.isService ? 'blue' : 'red'} />
                <View style={styles.ratingPill}>
                  <Star size={10} color="#F59E0B" fill="#F59E0B" />
                  <Text style={styles.ratingText}>{p.rating}</Text>
                </View>
              </View>

              <Text style={styles.title} numberOfLines={2}>{p.title}</Text>

              <View style={styles.rowBetween}>
                <View>
                  <Text style={styles.price}>{formatINR(p.price)} / {p.unit}</Text>
                  <Text style={styles.moqText}>MOQ: {p.moq} {p.unit} • GST {p.gstPercent}%</Text>
                </View>
                <View style={styles.actions}>
                  <Pressable onPress={() => openEdit(p)} style={styles.editIconBtn}>
                    <Edit3 size={14} color={COLORS.primary} />
                  </Pressable>
                  <Pressable
                    onPress={() =>
                      Alert.alert('Remove Listing', `Remove "${p.title}"?`, [
                        { text: 'Cancel', style: 'cancel' },
                        { text: 'Remove', style: 'destructive', onPress: () => deleteDemoProduct(p.id) },
                      ])
                    }
                    style={styles.delIconBtn}
                  >
                    <Trash2 size={14} color={COLORS.textMuted} />
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Add SKU Modal */}
      <Modal visible={addVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Add New Product / Service</Text>
              <Pressable onPress={() => setAddVisible(false)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <View style={styles.toggleRow}>
              <Pressable onPress={() => setIsService(false)} style={[styles.tBtn, !isService && styles.tBtnActive]}>
                <Text style={[styles.tText, !isService && styles.tTextActive]}>Physical Product</Text>
              </Pressable>
              <Pressable onPress={() => setIsService(true)} style={[styles.tBtn, isService && styles.tBtnActive]}>
                <Text style={[styles.tText, isService && styles.tTextActive]}>Service</Text>
              </Pressable>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
              {HASRAT_CATEGORIES.map((c) => (
                <Pressable key={c.id} onPress={() => setNewCatId(c.id)} style={[styles.chip, newCatId === c.id && styles.chipActive]}>
                  <Text style={[styles.chipText, newCatId === c.id && styles.chipTextActive]}>{c.shortTitle}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <TextInput value={title} onChangeText={setTitle} placeholder="Title (e.g., TMT Bar 12mm Fe550D)" style={styles.input} />
            <TextInput value={price} onChangeText={setPrice} placeholder="Unit Price (INR)" keyboardType="numeric" style={styles.input} />
            <TextInput value={moq} onChangeText={setMoq} placeholder="MOQ Quantity" keyboardType="number-pad" style={styles.input} />
            <TextInput value={unit} onChangeText={setUnit} placeholder="Unit (piece / kg / bag / sq.ft)" style={styles.input} />
            <Pressable style={styles.saveBtn} onPress={handleAdd}>
              <Text style={styles.saveText}>Publish Listing</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Edit SKU Modal */}
      <Modal visible={Boolean(editItem)} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Update Price & MOQ</Text>
              <Pressable onPress={() => setEditItem(null)}><X size={20} color={COLORS.textMuted} /></Pressable>
            </View>
            <Text style={styles.editSub}>{editItem?.title}</Text>
            <Text style={styles.label}>Unit Price (INR)</Text>
            <TextInput value={editPrice} onChangeText={setEditPrice} keyboardType="numeric" style={styles.input} />
            <Text style={styles.label}>MOQ ({editItem?.unit})</Text>
            <TextInput value={editMoq} onChangeText={setEditMoq} keyboardType="number-pad" style={styles.input} />
            <Pressable style={styles.saveBtn} onPress={handleSaveEdit}>
              <Text style={styles.saveText}>Save Changes</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  chipScroll: { maxHeight: 46, marginTop: 8 },
  chipRow: { paddingHorizontal: SPACING.md, gap: 8, alignItems: 'center' },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADII.full, backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 11.5, fontWeight: '700', color: COLORS.text },
  chipTextActive: { color: COLORS.white },
  scroll: { padding: SPACING.md, gap: 10 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heading: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 12, color: COLORS.textMuted },
  addBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 8, borderRadius: RADII.md },
  addText: { color: COLORS.white, fontWeight: '800', fontSize: 12.5 },
  card: { flexDirection: 'row', borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, overflow: 'hidden', backgroundColor: COLORS.white },
  img: { width: 102, height: 118 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ratingPill: { flexDirection: 'row', alignItems: 'center', gap: 2, backgroundColor: '#FEF3C7', paddingHorizontal: 6, paddingVertical: 2, borderRadius: RADII.full },
  ratingText: { fontSize: 10, fontWeight: '800', color: '#B45309' },
  title: { fontSize: 13.5, fontWeight: '800', color: COLORS.text, marginTop: 2 },
  price: { fontSize: 14, fontWeight: '800', color: COLORS.primary },
  moqText: { fontSize: 10.5, color: COLORS.textMuted, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 6 },
  editIconBtn: { padding: 7, borderRadius: 8, backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder },
  delIconBtn: { padding: 7, borderRadius: 8, backgroundColor: COLORS.surfaceMuted },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: COLORS.white, borderTopLeftRadius: RADII.xl, borderTopRightRadius: RADII.xl, padding: SPACING.xl, gap: 10 },
  modalTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  toggleRow: { flexDirection: 'row', gap: 8 },
  tBtn: { flex: 1, paddingVertical: 8, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center' },
  tBtnActive: { borderColor: COLORS.primary, backgroundColor: COLORS.blush },
  tText: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary },
  tTextActive: { color: COLORS.primary },
  editSub: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  label: { fontSize: 12.5, fontWeight: '700', color: COLORS.textSecondary },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.md, padding: 10, fontSize: 14 },
  saveBtn: { paddingVertical: 13, borderRadius: RADII.md, backgroundColor: COLORS.primary, alignItems: 'center', marginTop: 4 },
  saveText: { fontWeight: '800', color: COLORS.white, fontSize: 14 },
});
