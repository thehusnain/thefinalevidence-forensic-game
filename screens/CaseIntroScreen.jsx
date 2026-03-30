import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

/**
 * CaseIntroScreen — Comic-style story panels, matching the attachment style.
 * Panels are shown one at a time with speech bubbles and character avatars.
 * Navigation params: { caseId, comicScenes }
 */
const CaseIntroScreen = ({ route, navigation }) => {
  const { caseId, comicScenes } = route.params;
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const timerRef = useRef(null);
  const idxRef = useRef(0);

  const scene = comicScenes[idx];

  useEffect(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(30);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start();
  }, [idx]);

  const handleTap = () => {
    if (idx < comicScenes.length - 1) setIdx(i => i + 1);
    else navigation.replace('LevelScreen', { levelId: caseId });
  };

  return (
    <View style={[styles.container, { backgroundColor: scene.bg }]}>
      {/* Decorative scan-line */}
      <View style={styles.scanOverlay} pointerEvents="none" />

      {/* Top bar — timestamp + case ID */}
      <View style={styles.topBar}>
        <View style={styles.timestampBadge}>
          <Text style={styles.timestamp}>{scene.panelTime}</Text>
        </View>
        <Text style={styles.caseTag}>CASE #{caseId.toString().padStart(2, '0')}</Text>
        <TouchableOpacity onPress={() => navigation.replace('LevelScreen', { levelId: caseId })} style={styles.skipBtn}>
          <Text style={styles.skipText}>SKIP »</Text>
        </TouchableOpacity>
      </View>

      {/* Panel counter dots */}
      <View style={styles.dotsRow}>
        {comicScenes.map((_, i) => (
          <View key={i} style={[styles.panelDot, i === idx ? styles.dotCurrent : i < idx ? styles.dotDone : styles.dotFuture]} />
        ))}
      </View>

      {/* Comic panel body */}
      <TouchableOpacity style={styles.panelArea} onPress={handleTap} activeOpacity={1}>
        <Animated.View style={[styles.panel, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          {/* Speaker avatar + name */}
          <View style={styles.speakerRow}>
            <View style={[styles.avatarCircle, scene.speaker === 'Agent Wells' ? styles.agentCircle : styles.detectiveCircle]}>
              <Text style={styles.avatarText}>{scene.avatar}</Text>
            </View>
            <View>
              <Text style={[styles.speakerName, scene.speaker === 'Agent Wells' ? styles.agentName : styles.detectiveName]}>
                {scene.speaker}
              </Text>
              <Text style={styles.speakerRole}>
                {scene.speaker === 'Agent Wells' ? 'Senior Field Agent — CCU' : 'You — Field Detective'}
              </Text>
            </View>
          </View>

          {/* Speech bubble */}
          <View style={[styles.bubble, scene.speaker === 'Agent Wells' ? styles.agentBubble : styles.detectiveBubble]}>
            <Text style={styles.bubbleText}>{scene.text}</Text>
          </View>
        </Animated.View>
      </TouchableOpacity>

      {/* Next button */}
      <TouchableOpacity style={styles.nextBtn} onPress={handleTap}>
        <Text style={styles.nextText}>
          {idx < comicScenes.length - 1 ? '▶  NEXT PANEL' : '🔍  BEGIN INVESTIGATION'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scanOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.03, backgroundColor: '#38BDF8' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 10, backgroundColor: 'rgba(0,0,0,0.6)' },
  timestampBadge: { backgroundColor: '#1E3A5F', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 4, borderWidth: 1, borderColor: '#38BDF8' },
  timestamp: { color: '#38BDF8', fontWeight: 'bold', fontSize: 13, fontFamily: 'monospace' },
  caseTag: { color: '#475569', fontWeight: 'bold', fontSize: 13, letterSpacing: 2 },
  skipBtn: { padding: 6 },
  skipText: { color: '#64748B', fontSize: 13 },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, paddingVertical: 8, backgroundColor: 'rgba(0,0,0,0.4)' },
  panelDot: { width: 32, height: 4, borderRadius: 2 },
  dotCurrent: { backgroundColor: '#38BDF8' },
  dotDone: { backgroundColor: '#10B981' },
  dotFuture: { backgroundColor: '#1E293B' },
  panelArea: { flex: 1, justifyContent: 'center', padding: 20 },
  panel: { backgroundColor: 'rgba(0,0,0,0.72)', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: 'rgba(56,189,248,0.3)' },
  speakerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  avatarCircle: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', borderWidth: 2 },
  agentCircle: { backgroundColor: '#0C1A2E', borderColor: '#38BDF8' },
  detectiveCircle: { backgroundColor: '#1A0A0A', borderColor: '#EF4444' },
  avatarText: { fontSize: 26 },
  speakerName: { fontWeight: 'bold', fontSize: 16 },
  agentName: { color: '#38BDF8' },
  detectiveName: { color: '#F87171' },
  speakerRole: { color: '#475569', fontSize: 11 },
  bubble: { borderRadius: 12, padding: 16, borderWidth: 1 },
  agentBubble: { backgroundColor: '#0C1A2E', borderColor: '#1E3A5F' },
  detectiveBubble: { backgroundColor: '#1A0A0A', borderColor: '#3B1515' },
  bubbleText: { color: '#E2E8F0', fontSize: 17, lineHeight: 28, fontFamily: 'monospace' },
  cursor: { color: '#38BDF8', fontSize: 18 },
  nextBtn: { backgroundColor: '#0EA5E9', margin: 16, marginTop: 0, padding: 15, borderRadius: 10, alignItems: 'center', shadowColor: '#38BDF8', shadowOpacity: 0.4, shadowRadius: 6, elevation: 4 },
  nextBtnWait: { backgroundColor: '#1E293B', shadowOpacity: 0 },
  nextText: { color: '#020617', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
});

export default CaseIntroScreen;
