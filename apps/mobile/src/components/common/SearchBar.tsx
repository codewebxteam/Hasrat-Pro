import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Mic, Search } from 'lucide-react-native';
import { COLORS, RADII, SPACING } from '@/theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search for Property, Services, or Professionals...',
  onSubmit,
}: SearchBarProps) {
  return (
    <View style={styles.wrapper}>
      <Search size={18} color="#334155" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
      />
      <Pressable onPress={onSubmit} hitSlop={8} style={styles.micPill}>
        <Mic size={16} color={COLORS.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADII.full,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingLeft: SPACING.md,
    paddingRight: 8,
    paddingVertical: 7,
    marginHorizontal: SPACING.md,
    gap: 8,
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  micPill: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.blush,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontSize: 13,
    color: COLORS.text,
    paddingVertical: 0,
  },
});
