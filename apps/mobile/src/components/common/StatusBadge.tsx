import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADII } from '@/theme';

interface StatusBadgeProps {
  label: string;
  tone?: 'red' | 'green' | 'amber' | 'blue' | 'slate';
}

const TONES = {
  red: { bg: COLORS.primaryLight, text: COLORS.primary },
  green: { bg: COLORS.successBg, text: COLORS.success },
  amber: { bg: COLORS.warningBg, text: COLORS.warning },
  blue: { bg: COLORS.infoBg, text: COLORS.info },
  slate: { bg: COLORS.surfaceMuted, text: COLORS.textSecondary },
} as const;

export function StatusBadge({ label, tone = 'slate' }: StatusBadgeProps) {
  const style = TONES[tone];
  return (
    <View style={[styles.badge, { backgroundColor: style.bg }]}>
      <Text style={[styles.text, { color: style.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.full,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});
