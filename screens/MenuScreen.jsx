import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Animated, Dimensions, Image
} from 'react-native';
import { getPlayerName } from '../database/db';

const { width } = Dimensions.get('window');

export default function MenuScreen({ navigation }) {
  const [playerName, setPlayerName] = useState('Agent');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    getPlayerName().then(n => { if (n) setPlayerName(n); });
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
    // Pulse on the title
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.03, duration: 1500, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Background grid */}
      <View style={styles.grid} pointerEvents="none">
        {Array.from({ length: 18 }).map((_, i) => (
          <View key={i} style={[styles.gridH, { top: i * (700 / 18) }]} />
        ))}
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        {/* Logo + agent name */}
        <Animated.View style={{ transform: [{ scale: pulseAnim }], alignItems: 'center' }}>
          <Image source={require('../assets/icon.png')} style={styles.logo} resizeMode="contain" />
        </Animated.View>

        <Text style={styles.welcomeTag}>WELCOME BACK, {playerName.toUpperCase()}</Text>
        <View style={styles.statusRow}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>SECURE CHANNEL ACTIVE</Text>
        </View>

        {/* Main actions */}
        <View style={styles.menuSection}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('CaseSelect')}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryIcon}>🗺️</Text>
            <View style={styles.btnTextBlock}>
              <Text style={styles.primaryBtnTitle}>START GAME</Text>
              <Text style={styles.primaryBtnSub}>Select & begin a case</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('CaseSelect')}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryIcon}>📂</Text>
            <View style={styles.btnTextBlock}>
              <Text style={styles.primaryBtnTitle}>CASE FILES</Text>
              <Text style={styles.primaryBtnSub}>All 12 cases & progress</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('Intro', { playerName })}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryIcon}>📖</Text>
            <View style={styles.btnTextBlock}>
              <Text style={styles.primaryBtnTitle}>HOW TO PLAY</Text>
              <Text style={styles.primaryBtnSub}>Guides & tools tutorial</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          {/* Secondary row */}
          <View style={styles.secRow}>
            <TouchableOpacity style={styles.secBtn} onPress={() => setSoundOn(!soundOn)}>
              <Text style={styles.secIcon}>{soundOn ? '🔊' : '🔇'}</Text>
              <Text style={styles.secLabel}>{soundOn ? 'SOUND ON' : 'SOUND OFF'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secBtn} onPress={() => alert('THE LAST EVIDENCE\nVersion 1.0\nCyber Crime Unit — Field Operations\n\nA premium cyber forensics simulator.')}>
              <Text style={styles.secIcon}>ℹ️</Text>
              <Text style={styles.secLabel}>ABOUT</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secBtn} onPress={() => navigation.replace('NameInput')}>
              <Text style={styles.secIcon}>🚪</Text>
              <Text style={styles.secLabel}>EXIT</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      {/* Footer */}
      <Text style={styles.footer}>CCU FIELD OPERATIONS — CLASSIFIED</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  gridH: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: 'rgba(56,189,248,0.04)' },
  content: { flex: 1, alignItems: 'center', paddingHorizontal: 20, paddingTop: 50 },
  logo: { width: 110, height: 110, marginBottom: 8 },
  welcomeTag: {
    color: '#38BDF8', fontSize: 13, letterSpacing: 3,
    fontFamily: 'monospace', fontWeight: 'bold', marginBottom: 6,
  },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 32 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#00FF41' },
  statusText: { color: '#00FF41', fontSize: 10, fontFamily: 'monospace', letterSpacing: 2 },
  menuSection: { width: '100%', gap: 10 },
  primaryBtn: {
    backgroundColor: '#0F172A',
    borderWidth: 1, borderColor: '#1E3A5F',
    borderRadius: 14, padding: 18,
    flexDirection: 'row', alignItems: 'center', gap: 14,
    shadowColor: '#38BDF8', shadowOpacity: 0.1, shadowRadius: 10, elevation: 4,
  },
  primaryIcon: { fontSize: 28 },
  btnTextBlock: { flex: 1 },
  primaryBtnTitle: { color: '#F8FAFC', fontWeight: 'bold', fontSize: 15, letterSpacing: 1 },
  primaryBtnSub: { color: '#475569', fontSize: 11, marginTop: 2 },
  arrow: { color: '#38BDF8', fontSize: 24 },
  secRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  secBtn: {
    flex: 1, backgroundColor: '#0F172A',
    borderWidth: 1, borderColor: '#1E293B',
    borderRadius: 12, padding: 14, alignItems: 'center', gap: 6,
  },
  secIcon: { fontSize: 24 },
  secLabel: { color: '#475569', fontSize: 10, fontFamily: 'monospace', letterSpacing: 1 },
  footer: {
    textAlign: 'center', color: '#1E293B',
    fontSize: 9, fontFamily: 'monospace', letterSpacing: 2,
    paddingBottom: 16,
  },
});
