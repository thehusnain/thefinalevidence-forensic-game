import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, Animated, Dimensions, Image
} from 'react-native';
import { savePlayerName, getPlayerName } from '../database/db';

const { width } = Dimensions.get('window');

export default function NameInputScreen({ navigation }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleSubmit = async () => {
    const trimmed = name.trim();
    if (!trimmed || trimmed.length < 2) {
      setError('Enter at least 2 characters for your agent name.');
      return;
    }
    await savePlayerName(trimmed);
    navigation.replace('Intro', { playerName: trimmed });
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.container}>
        {/* Background lines */}
        <View style={styles.bgLines} pointerEvents="none">
          {Array.from({ length: 15 }).map((_, i) => (
            <View key={i} style={[styles.bgLine, { top: i * (600 / 15) }]} />
          ))}
        </View>

        <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          {/* Logo */}
          <Image source={require('../assets/icon.png')} style={styles.logo} resizeMode="contain" />

          {/* Header */}
          <Text style={styles.unit}>CYBER CRIME UNIT</Text>
          <Text style={styles.title}>AGENT REGISTRATION</Text>
          <View style={styles.divider} />
          <Text style={styles.subtitle}>
            Assign yourself an agent codename to begin your investigation.
          </Text>

          {/* Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>{'> AGENT CODENAME'}</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Agent Hawk, ZeroX..."
              placeholderTextColor="#334155"
              value={name}
              onChangeText={t => { setName(t); setError(''); }}
              autoCapitalize="words"
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
          </View>
          {!!error && <Text style={styles.error}>{error}</Text>}

          {/* Submit */}
          <TouchableOpacity style={styles.btn} onPress={handleSubmit} activeOpacity={0.8}>
            <Text style={styles.btnText}>⟶  BEGIN MISSION</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#020617' },
  container: { flex: 1, backgroundColor: '#020617', alignItems: 'center', justifyContent: 'center', padding: 20 },
  bgLines: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  bgLine: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: 'rgba(56,189,248,0.04)' },
  card: {
    width: '100%', maxWidth: 420,
    backgroundColor: '#0A1628',
    borderRadius: 16, padding: 28,
    borderWidth: 1, borderColor: '#1E3A5F',
    alignItems: 'center',
    shadowColor: '#38BDF8', shadowOpacity: 0.3, shadowRadius: 20, elevation: 10,
  },
  logo: { width: 100, height: 100, marginBottom: 16 },
  unit: { color: '#38BDF8', fontSize: 11, letterSpacing: 3, fontFamily: 'monospace', marginBottom: 4 },
  title: { color: '#F8FAFC', fontSize: 22, fontWeight: 'bold', letterSpacing: 2, marginBottom: 12 },
  divider: { width: 60, height: 2, backgroundColor: '#38BDF8', borderRadius: 1, marginBottom: 12 },
  subtitle: { color: '#64748B', fontSize: 13, textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  inputWrapper: { width: '100%', marginBottom: 8 },
  inputLabel: { color: '#38BDF8', fontSize: 11, fontFamily: 'monospace', marginBottom: 8 },
  input: {
    backgroundColor: '#020617',
    color: '#00FF41',
    fontFamily: 'monospace',
    fontSize: 16,
    borderWidth: 1, borderColor: '#1E3A5F',
    borderRadius: 8, padding: 14,
    width: '100%',
  },
  error: { color: '#EF4444', fontSize: 12, marginBottom: 8, alignSelf: 'flex-start' },
  btn: {
    marginTop: 16,
    backgroundColor: '#38BDF8',
    borderRadius: 10, paddingVertical: 16,
    width: '100%', alignItems: 'center',
    shadowColor: '#38BDF8', shadowOpacity: 0.5, shadowRadius: 10, elevation: 8,
  },
  btnText: { color: '#020617', fontWeight: 'bold', fontSize: 15, letterSpacing: 2 },
});
