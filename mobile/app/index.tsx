import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '@/theme';

const hasratProLogo = require('@/assets/images/hasrat-pro-logo.png');

export default function SplashLoaderScreen() {
  const router = useRouter();
  const scale = useRef(new Animated.Value(0.92)).current;
  const opacity = useRef(new Animated.Value(0.75)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 1.06,
            duration: 650,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 650,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 0.92,
            duration: 650,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.75,
            duration: 650,
            useNativeDriver: true,
          }),
        ]),
      ]),
    );

    pulse.start();

    const timer = setTimeout(() => {
      pulse.stop();
      router.replace('/(auth)');
    }, 1800);

    return () => {
      clearTimeout(timer);
      pulse.stop();
    };
  }, [opacity, router, scale]);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={hasratProLogo}
        style={[styles.logo, { transform: [{ scale }], opacity }]}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 132,
    height: 132,
  },
});
