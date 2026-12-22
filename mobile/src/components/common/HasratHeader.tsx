import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Bell, User } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING } from '@/theme';

const hasratProLogo = require('@/assets/images/hasrat-pro-logo.png');

interface HasratHeaderProps {
  showCart?: boolean;
}

export function HasratHeader(_props: HasratHeaderProps) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Top-right Teal + Royal Blue abstract wave */}
      <Svg width={165} height={72} viewBox="0 0 165 72" style={styles.topRightWave}>
        <Path d="M35,0 Q75,48 165,24 L165,0 Z" fill="#00A896" opacity={0.9} />
        <Path d="M84,0 Q108,48 165,64 L165,0 Z" fill="#0B3B91" />
      </Svg>

      {/* Left Brand Lockup */}
      <Pressable
        onPress={() => router.push('/(buyer)')}
        style={styles.brandRow}
      >
        <Image source={hasratProLogo} style={styles.logo} resizeMode="contain" />
        <View>
          <Text style={styles.brandTitle}>HASRAT PRO</Text>
          <Text style={styles.brandSub}>A UNIT OF HASRAT DEVELOPMENT GROUP</Text>
        </View>
      </Pressable>

      {/* Right Icons */}
      <View style={styles.rightRow}>
        <Pressable
          onPress={() => router.push('/(buyer)/chat')}
          style={styles.iconBtn}
        >
          <Bell size={21} color={COLORS.white} strokeWidth={2} />
          <View style={styles.redDot} />
        </Pressable>

        <Pressable
          onPress={() => router.push('/(buyer)/profile')}
          style={styles.avatarCircle}
        >
          <User size={18} color={COLORS.primary} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    marginTop: -6,
    paddingTop: 0,
    paddingBottom: 6,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    position: 'relative',
    overflow: 'hidden',
  },
  topRightWave: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    zIndex: 2,
  },
  logo: {
    width: 44,
    height: 44,
  },
  brandTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 0.4,
    lineHeight: 21,
  },
  brandSub: {
    fontSize: 7.2,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.3,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    zIndex: 2,
  },
  iconBtn: {
    position: 'relative',
    padding: 4,
  },
  redDot: {
    position: 'absolute',
    top: 2,
    right: 3,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  avatarCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
    borderWidth: 1.5,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
