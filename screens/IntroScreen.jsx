import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Animated, Dimensions
} from 'react-native';
import * as Clipboard from 'expo-clipboard';

const { width } = Dimensions.get('window');

const INTRO_SLIDES = [
  {
    id: 1,
    emoji: '🕵️',
    title: 'WELCOME, DETECTIVE',
    body: 'You are now a field operative of the Cyber Crime Unit (CCU). Your job is to investigate digital crimes around the world and bring cybercriminals to justice.',
    copyableText: null,
    tip: null,
  },
  {
    id: 2,
    emoji: '📁',
    title: 'STEP 1 — READ THE LOGS',
    body: 'Every case starts with a crime scene. Open the terminal and type:\n\nls — to list files\ncat filename — to read a file\n\nLogs are short. Read them carefully. Tap on highlighted words to collect them as clues.',
    copyableText: 'ls',
    tip: 'Try typing "ls" first to see what files are on the server.',
  },
  {
    id: 3,
    emoji: '🔍',
    title: 'STEP 2 — COLLECT CLUES',
    body: 'When you see a suspicious IP address, domain name, or username highlighted in the terminal output, tap on it. It will be added to your Evidence collection automatically.',
    copyableText: null,
    tip: 'Clues glow in cyan. Tap them to capture.',
  },
  {
    id: 4,
    emoji: '⚒️',
    title: 'STEP 3 — USE OSINT TOOLS',
    body: 'After collecting a clue, tap the TOOLS button and choose the right tool:\n\n🌐 WHOIS — Who owns this domain?\n🌍 IP Tracer — Where is this server?\n👤 Sherlock — Who is this username?\n🔍 URL Scanner — Is this link malicious?',
    copyableText: null,
    tip: 'Paste the clue you copied into the tool input field.',
  },
  {
    id: 5,
    emoji: '👤',
    title: 'STEP 4 — ARREST THE SUSPECT',
    body: 'Once you have all the evidence, tap SUSPECTS to view the lineup. Read the profiles, alibis, and contradictions carefully. Make the right arrest!',
    copyableText: null,
    tip: 'Wrong arrest = mission failed.',
  },
  {
    id: 6,
    emoji: '⭐',
    title: 'EARN STARS',
    body: 'Each case awards up to 3 stars:\n\n⭐ Complete the investigation\n⭐⭐ Finish under time limit\n⭐⭐⭐ No hints used + correct arrest',
    copyableText: null,
    tip: 'Hard cases unlock only after you solve easier ones.',
  },
];

export default function IntroScreen({ route, navigation }) {
  const { playerName } = route.params || {};
  const [slide, setSlide] = useState(0);
  const [copied, setCopied] = useState(false);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const current = INTRO_SLIDES[slide];

  const animateTransition = (nextSlide) => {
    Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      setSlide(nextSlide);
      setCopied(false);
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
    });
  };

  const handleNext = () => {
    if (slide < INTRO_SLIDES.length - 1) animateTransition(slide + 1);
    else navigation.replace('Menu', { playerName });
  };

  const handleCopy = async () => {
    if (current.copyableText) {
      await Clipboard.setStringAsync(current.copyableText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSkip = () => navigation.replace('Menu', { playerName });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerLabel}>AGENT BRIEFING</Text>
        <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
          <Text style={styles.skipText}>SKIP ›</Text>
        </TouchableOpacity>
      </View>

      {/* Progress dots */}
      <View style={styles.dots}>
        {INTRO_SLIDES.map((_, i) => (
          <View key={i} style={[styles.dot, i === slide && styles.dotActive, i < slide && styles.dotDone]} />
        ))}
      </View>

      {/* Slide content */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
          {/* Icon */}
          <Text style={styles.emoji}>{current.emoji}</Text>
          <Text style={styles.slideNum}>{slide + 1} / {INTRO_SLIDES.length}</Text>
          <Text style={styles.slideTitle}>{current.title}</Text>
          <View style={styles.divider} />

          {/* Body text */}
          <Text style={styles.body}>{current.body}</Text>

          {/* Copyable text block */}
          {current.copyableText && (
            <View style={styles.copyBlock}>
              <View style={styles.terminalPreview}>
                <Text style={styles.terminalText}>{'> '}{current.copyableText}</Text>
              </View>
              <TouchableOpacity style={[styles.copyBtn, copied && styles.copiedBtn]} onPress={handleCopy}>
                <Text style={styles.copyBtnText}>{copied ? '✓ COPIED!' : '⎘  TAP TO COPY'}</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Tip */}
          {current.tip && (
            <View style={styles.tipBox}>
              <Text style={styles.tipLabel}>💡 TIP</Text>
              <Text style={styles.tipText}>{current.tip}</Text>
            </View>
          )}
        </Animated.View>
      </ScrollView>

      {/* Navigation */}
      <View style={styles.navRow}>
        <TouchableOpacity
          style={[styles.navBtn, slide === 0 && styles.navBtnDisabled]}
          onPress={() => slide > 0 && animateTransition(slide - 1)}
          disabled={slide === 0}
        >
          <Text style={[styles.navBtnText, slide === 0 && styles.navBtnTextDisabled]}>‹ BACK</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextBtnText}>
            {slide < INTRO_SLIDES.length - 1 ? 'NEXT ›' : '⟶  START GAME'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 50, paddingBottom: 12,
    backgroundColor: '#0A1628', borderBottomWidth: 1, borderBottomColor: '#1E293B',
  },
  headerLabel: { color: '#38BDF8', fontSize: 12, letterSpacing: 3, fontFamily: 'monospace', fontWeight: 'bold' },
  skipBtn: { padding: 8 },
  skipText: { color: '#475569', fontSize: 14 },
  dots: {
    flexDirection: 'row', justifyContent: 'center', gap: 8,
    paddingVertical: 12, backgroundColor: '#0A1628',
  },
  dot: { width: 28, height: 3, borderRadius: 2, backgroundColor: '#1E293B' },
  dotActive: { backgroundColor: '#38BDF8', width: 40 },
  dotDone: { backgroundColor: '#0EA5E9' },
  scrollContent: { padding: 20, paddingBottom: 8 },
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 16, padding: 24,
    borderWidth: 1, borderColor: '#1E3A5F',
    alignItems: 'center',
    shadowColor: '#38BDF8', shadowOpacity: 0.15, shadowRadius: 15, elevation: 8,
  },
  emoji: { fontSize: 56, marginBottom: 8 },
  slideNum: { color: '#475569', fontSize: 11, fontFamily: 'monospace', marginBottom: 8 },
  slideTitle: { color: '#F8FAFC', fontSize: 20, fontWeight: 'bold', letterSpacing: 2, textAlign: 'center', marginBottom: 12 },
  divider: { width: 50, height: 2, backgroundColor: '#38BDF8', borderRadius: 1, marginBottom: 16 },
  body: { color: '#CBD5E1', fontSize: 15, lineHeight: 26, textAlign: 'center', fontFamily: 'monospace' },
  copyBlock: { width: '100%', marginTop: 20, alignItems: 'center' },
  terminalPreview: {
    backgroundColor: '#020617',
    borderWidth: 1, borderColor: '#334155',
    borderRadius: 8, padding: 14,
    width: '100%', marginBottom: 10,
  },
  terminalText: { color: '#00FF41', fontFamily: 'monospace', fontSize: 16 },
  copyBtn: {
    backgroundColor: '#1E293B', borderWidth: 1, borderColor: '#38BDF8',
    borderRadius: 8, paddingVertical: 10, paddingHorizontal: 20,
  },
  copiedBtn: { backgroundColor: '#0C2A1A', borderColor: '#00FF41' },
  copyBtnText: { color: '#38BDF8', fontFamily: 'monospace', fontSize: 13, fontWeight: 'bold' },
  tipBox: {
    marginTop: 20, width: '100%',
    backgroundColor: '#0C1A2E', borderRadius: 10,
    borderLeftWidth: 3, borderLeftColor: '#F59E0B',
    padding: 14,
  },
  tipLabel: { color: '#F59E0B', fontSize: 11, fontWeight: 'bold', letterSpacing: 2, marginBottom: 4 },
  tipText: { color: '#94A3B8', fontSize: 13, lineHeight: 20 },
  navRow: {
    flexDirection: 'row', padding: 20, gap: 12,
    backgroundColor: '#0A1628', borderTopWidth: 1, borderTopColor: '#1E293B',
  },
  navBtn: {
    flex: 1, backgroundColor: '#0F172A', borderRadius: 10,
    padding: 16, alignItems: 'center',
    borderWidth: 1, borderColor: '#1E293B',
  },
  navBtnDisabled: { opacity: 0.3 },
  navBtnText: { color: '#38BDF8', fontWeight: 'bold', fontSize: 14 },
  navBtnTextDisabled: { color: '#334155' },
  nextBtn: {
    flex: 2, backgroundColor: '#38BDF8',
    borderRadius: 10, padding: 16, alignItems: 'center',
    shadowColor: '#38BDF8', shadowOpacity: 0.4, shadowRadius: 10, elevation: 6,
  },
  nextBtnText: { color: '#020617', fontWeight: 'bold', fontSize: 15, letterSpacing: 1 },
});
