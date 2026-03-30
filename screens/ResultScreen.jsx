import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Animated, ScrollView
} from 'react-native';
import { unlockNextLevel, saveCaseResult } from '../database/db';

export default function ResultScreen({ route, navigation }) {
  const { isCorrect, suspect, levelId, educationalTip } = route.params;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();

    // Mark as solved in the DB immediately on load
    if (isCorrect) {
      saveCaseResult(levelId, 3, 0, 0).catch(console.warn);
    }
  }, []);

  const handleMainMenu = async () => {
    if (isCorrect) await unlockNextLevel(levelId);
    navigation.reset({ index: 0, routes: [{ name: 'Menu' }] });
  };

  const handleNextLevel = async () => {
    if (isCorrect) await unlockNextLevel(levelId);
    if (levelId >= 12) {
      navigation.reset({ index: 0, routes: [{ name: 'Menu' }] });
    } else {
      navigation.replace('CaseIntro', { levelId: levelId + 1 });
    }
  };

  const handleRetry = () => {
    navigation.replace('CaseIntro', { levelId });
  };

  const tip = educationalTip || { emoji: '🛡️', title: 'Stay Safe', lesson: 'Always verify your digital evidence carefully.' };

  return (
    <View style={styles.container}>
      {/* Background */}
      <View style={[styles.bg, { backgroundColor: isCorrect ? 'rgba(0,255,65,0.03)' : 'rgba(239,68,68,0.03)' }]} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }], opacity: opacityAnim }]}>
          {/* Result icon */}
          <Text style={styles.resultIcon}>{isCorrect ? '🏆' : '💀'}</Text>

          <Text style={[styles.resultTitle, { color: isCorrect ? '#00FF41' : '#EF4444' }]}>
            {isCorrect ? 'CASE SOLVED!' : 'WRONG ARREST'}
          </Text>

          <View style={styles.divider} />

          {/* Suspect info */}
          <Text style={styles.subtitle}>
            {isCorrect
              ? `Outstanding work, Detective! You correctly identified:`
              : `Incorrect. You arrested:`}
          </Text>
          <View style={styles.suspectBox}>
            <Text style={styles.suspectName}>{suspect?.name || 'Unknown'}</Text>
            <Text style={styles.suspectRole}>{suspect?.role || suspect?.bio || ''}</Text>
          </View>

          {!isCorrect && (
            <Text style={styles.missText}>The real culprit is still out there. Study the evidence more carefully next time.</Text>
          )}

          {/* Stars (only on correct) */}
          {isCorrect && (
            <View style={styles.starsRow}>
              {['⭐', '⭐', '⭐'].map((s, i) => (
                <Text key={i} style={[styles.star, i >= 2 && styles.starDim]}>{s}</Text>
              ))}
            </View>
          )}

          {/* Educational tip */}
          <View style={styles.tipBox}>
            <Text style={styles.tipEmoji}>{tip.emoji}</Text>
            <Text style={styles.tipTitle}>{tip.title}</Text>
            <Text style={styles.tipText}>{tip.lesson}</Text>
          </View>
        </Animated.View>

        {/* Actions */}
        <View style={styles.actions}>
          {!isCorrect ? (
            <>
              <TouchableOpacity style={styles.retryBtn} onPress={handleRetry}>
                <Text style={styles.retryText}>↩  TRY AGAIN</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuBtn} onPress={handleMainMenu}>
                <Text style={styles.menuText}>MAIN MENU</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.successActions}>
              <TouchableOpacity style={styles.menuBtnHalf} onPress={handleMainMenu}>
                <Text style={styles.menuText}>MAIN MENU</Text>
              </TouchableOpacity>
              
              {levelId < 12 && (
                <TouchableOpacity style={styles.nextBtnHalf} onPress={handleNextLevel}>
                  <Text style={styles.nextText}>NEXT LEVEL ⟶</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  scrollContent: { padding: 20, flexGrow: 1, justifyContent: 'center' },
  bg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  card: {
    backgroundColor: '#0F172A', borderRadius: 20, padding: 24,
    borderWidth: 1, borderColor: '#1E3A5F', marginBottom: 20,
    shadowColor: '#38BDF8', shadowOpacity: 0.15, shadowRadius: 20, elevation: 10,
  },
  resultIcon: { fontSize: 60, textAlign: 'center', marginBottom: 8 },
  resultTitle: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', letterSpacing: 3, fontFamily: 'monospace' },
  divider: { width: 60, height: 2, backgroundColor: '#1E3A5F', borderRadius: 1, alignSelf: 'center', margin: 16 },
  subtitle: { color: '#64748B', fontSize: 13, textAlign: 'center', marginBottom: 12 },
  suspectBox: {
    backgroundColor: '#020617', borderRadius: 10,
    borderWidth: 1, borderColor: '#1E293B', padding: 14,
    alignItems: 'center', marginBottom: 12,
  },
  suspectName: { color: '#F8FAFC', fontSize: 18, fontWeight: 'bold' },
  suspectRole: { color: '#475569', fontSize: 12, marginTop: 4 },
  missText: { color: '#EF4444', textAlign: 'center', fontSize: 13, lineHeight: 20, marginBottom: 12 },
  starsRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 16 },
  star: { fontSize: 32 },
  starDim: { opacity: 0.3 },
  tipBox: {
    backgroundColor: '#0C1A2E', borderRadius: 10,
    borderLeftWidth: 3, borderLeftColor: '#38BDF8',
    padding: 14, marginTop: 4, alignItems: 'center',
  },
  tipEmoji: { fontSize: 28, marginBottom: 6 },
  tipTitle: { color: '#38BDF8', fontWeight: 'bold', fontSize: 14, letterSpacing: 1, marginBottom: 6 },
  tipText: { color: '#94A3B8', fontSize: 12, lineHeight: 20, textAlign: 'center', fontFamily: 'monospace' },
  actions: { marginTop: 10, gap: 10 },
  retryBtn: {
    backgroundColor: '#1A0A0A', borderRadius: 10,
    borderWidth: 1, borderColor: '#EF4444',
    padding: 16, alignItems: 'center',
  },
  retryText: { color: '#EF4444', fontWeight: 'bold', fontSize: 14 },
  menuBtn: {
    backgroundColor: '#1E293B', borderRadius: 10,
    padding: 16, alignItems: 'center',
  },
  menuText: { color: '#94A3B8', fontWeight: 'bold', fontSize: 14, letterSpacing: 1 },
  successActions: {
    flexDirection: 'row', gap: 10,
  },
  menuBtnHalf: {
    flex: 1, backgroundColor: '#1E293B', 
    borderRadius: 10, padding: 16, alignItems: 'center',
  },
  nextBtnHalf: {
    flex: 1, backgroundColor: '#38BDF8', 
    borderRadius: 10, padding: 16, alignItems: 'center',
  },
  nextText: { color: '#020617', fontWeight: 'bold', fontSize: 14, letterSpacing: 1 },
});
