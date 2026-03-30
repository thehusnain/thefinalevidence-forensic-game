import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, Animated, Dimensions, Image, StatusBar
} from 'react-native';
import { getPlayerName } from '../database/db';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const barWidth = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const scanLine = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    StatusBar.setHidden(true);
    // Logo entrance
    Animated.parallel([
      Animated.spring(logoScale, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
      Animated.timing(logoOpacity, { toValue: 1, duration: 800, useNativeDriver: true }),
    ]).start(() => {
      Animated.timing(textOpacity, { toValue: 1, duration: 500, useNativeDriver: true }).start();
      // Loading bar
      Animated.timing(barWidth, { toValue: width - 64, duration: 2200, useNativeDriver: false }).start(async () => {
        const name = await getPlayerName();
        if (name) {
          navigation.replace('Menu', { playerName: name });
        } else {
          navigation.replace('NameInput');
        }
      });
      // Scan line loop
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanLine, { toValue: height, duration: 2000, useNativeDriver: true }),
          Animated.timing(scanLine, { toValue: 0, duration: 0, useNativeDriver: true }),
        ])
      ).start();
    });
  }, []);

  return (
    <View style={styles.container}>
      {/* Background grid */}
      <View style={styles.grid} pointerEvents="none">
        {Array.from({ length: 20 }).map((_, i) => (
          <View key={i} style={[styles.gridLine, { top: i * (height / 20) }]} />
        ))}
      </View>

      {/* Scan line effect */}
      <Animated.View
        pointerEvents="none"
        style={[styles.scanLine, { transform: [{ translateY: scanLine }] }]}
      />

      {/* Logo */}
      <Animated.View style={[styles.logoContainer, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}>
        <Image
          source={require('../assets/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>

      {/* Title */}
      <Animated.View style={{ opacity: textOpacity, alignItems: 'center' }}>
        <Text style={styles.tagline}>CYBER CRIME UNIT — FIELD OPERATIONS</Text>

        {/* Loading bar */}
        <View style={styles.barContainer}>
          <Animated.View style={[styles.bar, { width: barWidth }]} />
        </View>
        <Text style={styles.loadingText}>INITIALIZING SECURE CHANNEL...</Text>
      </Animated.View>

      {/* Version stamp */}
      <Text style={styles.version}>v1.0 — CLASSIFIED</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
  },
  gridLine: {
    position: 'absolute', left: 0, right: 0,
    height: 1, backgroundColor: 'rgba(56,189,248,0.05)',
  },
  scanLine: {
    position: 'absolute', left: 0, right: 0,
    height: 2, backgroundColor: 'rgba(56,189,248,0.15)',
  },
  logoContainer: {
    marginBottom: 24,
    shadowColor: '#38BDF8',
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 20,
  },
  logo: {
    width: 240,
    height: 240,
  },
  tagline: {
    color: '#38BDF8',
    fontSize: 11,
    letterSpacing: 3,
    fontFamily: 'monospace',
    marginBottom: 24,
    textAlign: 'center',
  },
  barContainer: {
    width: width - 64,
    height: 4,
    backgroundColor: '#0F172A',
    borderRadius: 2,
    borderWidth: 1,
    borderColor: '#1E3A5F',
    overflow: 'hidden',
    marginBottom: 10,
  },
  bar: {
    height: '100%',
    backgroundColor: '#38BDF8',
    shadowColor: '#38BDF8',
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  loadingText: {
    color: '#475569',
    fontSize: 10,
    letterSpacing: 2,
    fontFamily: 'monospace',
  },
  version: {
    position: 'absolute',
    bottom: 24,
    color: '#1E293B',
    fontSize: 10,
    letterSpacing: 2,
    fontFamily: 'monospace',
  },
});
