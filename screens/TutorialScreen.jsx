import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Dimensions
} from 'react-native';
import { TUTORIAL_STEPS, TOOL_EXPLANATIONS } from '../data/casesIndex';

const { width } = Dimensions.get('window');

/**
 * TutorialScreen — Guided walkthrough for new players
 * Shows step-by-step highlights of game mechanics + tool explanations
 */
const TutorialScreen = ({ navigation }) => {
  const [phase, setPhase] = useState('steps'); // 'steps' | 'tools' | 'done'
  const [stepIdx, setStepIdx] = useState(0);
  const [toolIdx, setToolIdx] = useState(0);
  const slideAnim = useRef(new Animated.Value(0)).current;

  const toolKeys = Object.keys(TOOL_EXPLANATIONS);

  const animIn = () => {
    slideAnim.setValue(50);
    Animated.timing(slideAnim, { toValue: 0, duration: 300, useNativeDriver: true }).start();
  };

  useEffect(() => { animIn(); }, [stepIdx, toolIdx, phase]);

  const handleNextStep = () => {
    if (stepIdx < TUTORIAL_STEPS.length - 1) setStepIdx(s => s + 1);
    else setPhase('tools');
  };

  const handleNextTool = () => {
    if (toolIdx < toolKeys.length - 1) setToolIdx(t => t + 1);
    else setPhase('done');
  };

  const handleStart = () => {
    navigation.replace('CaseSelect');
  };

  // ---- STEP PHASE ----
  if (phase === 'steps') {
    const step = TUTORIAL_STEPS[stepIdx];
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🕵️  HOW TO PLAY</Text>
          <Text style={styles.headerSub}>Step {stepIdx + 1} of {TUTORIAL_STEPS.length}</Text>
        </View>

        {/* Progress dots */}
        <View style={styles.dots}>
          {TUTORIAL_STEPS.map((_, i) => (
            <View key={i} style={[styles.dot, i <= stepIdx ? styles.dotActive : styles.dotInactive]} />
          ))}
        </View>

        <Animated.View style={[styles.card, { transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.cardIcon}>{step.icon}</Text>
          <Text style={styles.cardTitle}>{step.title}</Text>
          <Text style={styles.cardBody}>{step.body}</Text>

          {/* Visual hint based on step highlight */}
          {step.highlight === 'evidence' && (
            <View style={styles.mockCard}>
              <View style={styles.mockTypePill}><Text style={styles.mockTypeText}>EMAIL</Text></View>
              <Text style={styles.mockCardTitle}>Suspicious Email</Text>
              <Text style={styles.mockCardSub}>Tap to read ← tap this</Text>
            </View>
          )}
          {step.highlight === 'tools' && (
            <View style={styles.toolsRow}>
              {['🔍 URL Scanner', '🌐 WHOIS', '👤 Social'].map((t, i) => (
                <View key={i} style={styles.mockToolBtn}><Text style={styles.mockToolText}>{t}</Text></View>
              ))}
            </View>
          )}
          {step.highlight === 'progress' && (
            <View style={styles.progressMock}>
              <View style={[styles.progressFill, { width: '68%' }]} />
              <Text style={styles.progressLabel}>68% — need 75% to unlock arrest</Text>
            </View>
          )}
          {step.highlight === 'suspect' && (
            <View style={styles.mockSuspectRow}>
              {['👨‍💻 Marcus', '🧑‍🎓 Bilal', '👩‍💼 Sara'].map((s, i) => (
                <View key={i} style={styles.mockSuspect}><Text style={styles.mockSuspectText}>{s}</Text></View>
              ))}
            </View>
          )}
        </Animated.View>

        <TouchableOpacity style={styles.nextBtn} onPress={handleNextStep}>
          <Text style={styles.nextText}>
            {stepIdx < TUTORIAL_STEPS.length - 1 ? 'NEXT →' : 'SEE YOUR TOOLS →'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ---- TOOLS PHASE ----
  if (phase === 'tools') {
    const key = toolKeys[toolIdx];
    const tool = TOOL_EXPLANATIONS[key];
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🛠  YOUR TOOLS</Text>
          <Text style={styles.headerSub}>Tool {toolIdx + 1} of {toolKeys.length}</Text>
        </View>

        <View style={styles.dots}>
          {toolKeys.map((_, i) => (
            <View key={i} style={[styles.dot, i <= toolIdx ? styles.dotActive : styles.dotInactive]} />
          ))}
        </View>

        <Animated.View style={[styles.card, { transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.cardIcon}>{tool.icon}</Text>
          <Text style={styles.cardTitle}>{tool.name}</Text>

          <View style={styles.toolSection}>
            <Text style={styles.toolSectionLabel}>📌 WHAT IT DOES</Text>
            <Text style={styles.toolSectionText}>{tool.what}</Text>
          </View>
          <View style={styles.toolSection}>
            <Text style={styles.toolSectionLabel}>▶  HOW TO USE IT</Text>
            <Text style={styles.toolSectionText}>{tool.howTo}</Text>
          </View>
          <View style={[styles.toolSection, { borderLeftColor: '#F59E0B' }]}>
            <Text style={[styles.toolSectionLabel, { color: '#F59E0B' }]}>🌍 IN REAL LIFE</Text>
            <Text style={styles.toolSectionText}>{tool.realWorld}</Text>
          </View>
        </Animated.View>

        <TouchableOpacity style={styles.nextBtn} onPress={handleNextTool}>
          <Text style={styles.nextText}>
            {toolIdx < toolKeys.length - 1 ? 'NEXT TOOL →' : "I'M READY →"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ---- DONE PHASE ----
  return (
    <View style={styles.container}>
      <View style={styles.readyCard}>
        <Text style={styles.readyIcon}>🏆</Text>
        <Text style={styles.readyTitle}>YOU ARE READY, DETECTIVE</Text>
        <Text style={styles.readyBody}>
          You know the tools. You know the steps.{'\n'}Choose your first case and prove your skills.
        </Text>
        <View style={styles.reminderBox}>
          <Text style={styles.reminderTitle}>Quick Reminder:</Text>
          <Text style={styles.reminderLine}>📁 Read ≥3 evidence cards</Text>
          <Text style={styles.reminderLine}>🛠 Use ≥2 investigation tools</Text>
          <Text style={styles.reminderLine}>📊 Get to 75%+ progress</Text>
          <Text style={styles.reminderLine}>⚖️ Then analyze suspects</Text>
        </View>
        <TouchableOpacity style={styles.startBtn} onPress={handleStart}>
          <Text style={styles.startText}>⚡  CHOOSE YOUR FIRST CASE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  header: { backgroundColor: '#0F172A', padding: 16, borderBottomWidth: 1, borderBottomColor: '#1E293B', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: '#38BDF8', fontWeight: 'bold', fontSize: 18, letterSpacing: 2 },
  headerSub: { color: '#475569', fontSize: 13 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, paddingVertical: 10, backgroundColor: '#0A0F1E' },
  dot: { width: 10, height: 10, borderRadius: 5 },
  dotActive: { backgroundColor: '#38BDF8' },
  dotInactive: { backgroundColor: '#1E293B' },
  card: { flex: 1, margin: 16, backgroundColor: '#0F172A', borderRadius: 12, padding: 24, borderWidth: 1, borderColor: '#1E293B' },
  cardIcon: { fontSize: 48, textAlign: 'center', marginBottom: 12 },
  cardTitle: { color: '#38BDF8', fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  cardBody: { color: '#CBD5E1', fontSize: 16, lineHeight: 26, textAlign: 'center', marginBottom: 16 },
  // Mock evidence card
  mockCard: { backgroundColor: '#1E293B', borderRadius: 8, padding: 12, borderWidth: 1, borderColor: '#F59E0B', borderStyle: 'dashed', marginTop: 8 },
  mockTypePill: { backgroundColor: '#F59E0B22', borderRadius: 4, paddingHorizontal: 8, paddingVertical: 2, alignSelf: 'flex-start', marginBottom: 6, borderWidth: 1, borderColor: '#F59E0B' },
  mockTypeText: { color: '#F59E0B', fontSize: 11, fontWeight: 'bold' },
  mockCardTitle: { color: '#F8FAFC', fontWeight: 'bold', marginBottom: 2 },
  mockCardSub: { color: '#38BDF8', fontSize: 12, fontStyle: 'italic' },
  // Tools row mock
  toolsRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  mockToolBtn: { flex: 1, backgroundColor: '#1E293B', padding: 10, borderRadius: 6, alignItems: 'center', borderWidth: 1, borderColor: '#38BDF8' },
  mockToolText: { color: '#F8FAFC', fontSize: 11, textAlign: 'center' },
  // Progress mock
  progressMock: { backgroundColor: '#0A0F1E', borderRadius: 8, padding: 10, marginTop: 8, overflow: 'hidden' },
  progressFill: { height: 10, backgroundColor: '#F59E0B', borderRadius: 5, marginBottom: 8 },
  progressLabel: { color: '#94A3B8', fontSize: 12, textAlign: 'center' },
  // Suspect mock
  mockSuspectRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  mockSuspect: { flex: 1, backgroundColor: '#1E293B', padding: 10, borderRadius: 6, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  mockSuspectText: { color: '#F8FAFC', fontSize: 11, textAlign: 'center' },
  // Tool sections
  toolSection: { backgroundColor: '#0A0F1E', borderRadius: 6, padding: 12, marginBottom: 10, borderLeftWidth: 3, borderLeftColor: '#38BDF8' },
  toolSectionLabel: { color: '#38BDF8', fontSize: 11, fontWeight: 'bold', letterSpacing: 1, marginBottom: 6 },
  toolSectionText: { color: '#CBD5E1', fontSize: 14, lineHeight: 22 },
  // Navigation
  nextBtn: { backgroundColor: '#0EA5E9', margin: 16, marginTop: 0, padding: 16, borderRadius: 8, alignItems: 'center' },
  nextText: { color: '#020617', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
  // Done phase
  readyCard: { flex: 1, margin: 16, backgroundColor: '#0F172A', borderRadius: 12, padding: 24, borderWidth: 2, borderColor: '#10B981', alignItems: 'center', justifyContent: 'center' },
  readyIcon: { fontSize: 64, marginBottom: 16 },
  readyTitle: { color: '#10B981', fontSize: 22, fontWeight: 'bold', letterSpacing: 2, textAlign: 'center', marginBottom: 12 },
  readyBody: { color: '#94A3B8', fontSize: 15, lineHeight: 24, textAlign: 'center', marginBottom: 20 },
  reminderBox: { backgroundColor: '#0A1628', borderRadius: 8, padding: 16, width: '100%', marginBottom: 20, borderWidth: 1, borderColor: '#1E3A5F', gap: 6 },
  reminderTitle: { color: '#38BDF8', fontWeight: 'bold', marginBottom: 8 },
  reminderLine: { color: '#CBD5E1', fontSize: 14 },
  startBtn: { backgroundColor: '#10B981', paddingVertical: 16, paddingHorizontal: 32, borderRadius: 8 },
  startText: { color: '#020617', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
});

export default TutorialScreen;
