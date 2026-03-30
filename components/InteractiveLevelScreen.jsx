import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ImageBackground, Animated, KeyboardAvoidingView, Platform
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import TerminalCLI from './TerminalCLI';
import ToolModal from './ToolModal';
import SuspectCard from './SuspectCard';
import GameAlert from './GameAlert';
import { getCaseById } from '../data/casesIndex';

export default function InteractiveLevelScreen({ route, navigation }) {
  const { levelId } = route.params;
  const [caseData, setCaseData] = useState(null);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [collectedEvidence, setCollectedEvidence] = useState([]);
  const [showToolModal, setShowToolModal] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // GameAlert state
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertConfig, setAlertConfig] = useState({ type: 'success', title: '', message: '', onClose: null });

  const showAlert = (type, title, message, onClose) => {
    setAlertConfig({ type, title, message, onClose });
    setAlertVisible(true);
  };

  const handleAlertClose = () => {
    setAlertVisible(false);
    if (alertConfig.onClose) alertConfig.onClose();
  };

  useEffect(() => {
    const data = getCaseById(levelId);
    setCaseData(data);
  }, [levelId]);

  const hasPuzzleStages = caseData?.puzzleStages && caseData.puzzleStages.length > 0;
  const isFinished = hasPuzzleStages && currentStageIndex >= caseData.puzzleStages.length;

  useEffect(() => {
    if (isFinished) {
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
    }
  }, [isFinished]);

  if (!caseData) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>LOADING CASE FILE...</Text>
      </View>
    );
  }

  const currentStage = caseData.puzzleStages?.[currentStageIndex];
  const progress = hasPuzzleStages
    ? Math.round((currentStageIndex / caseData.puzzleStages.length) * 100)
    : 0;

  const handleWordDiscovered = async (word) => {
    if (collectedEvidence.includes(word)) return; // already collected
    const newEvidence = [...collectedEvidence, word];
    setCollectedEvidence(newEvidence);
    await Clipboard.setStringAsync(word);

    const isStageWord = currentStage?.type === 'TERMINAL' &&
      currentStage.interactiveWords?.includes(word);

    if (isStageWord && !currentStage.requiredTool) {
      // Stage completion
      showAlert(
        'success',
        'STAGE COMPLETE',
        `${currentStage.successMessage || 'You found: ' + word}\n\n[Copied to clipboard: ${word}]`,
        () => setCurrentStageIndex(i => i + 1)
      );
    } else {
      // Just evidence collected
      showAlert(
        'info',
        'EVIDENCE COLLECTED',
        `Captured and copied to clipboard:\n\n${word}`,
        null
      );
    }
  };

  const handleToolRun = async (toolId, inputVal) => {
    const match = currentStage?.type === 'TOOL_USAGE' &&
      currentStage.requiredTool === toolId &&
      currentStage.expectedInput === inputVal;

    if (match) {
      const discovered = currentStage.discoveredEvidence || [];
      let extraMsg = '';
      
      if (discovered.length > 0) {
        setCollectedEvidence(prev => [...prev, ...discovered]);
        await Clipboard.setStringAsync(discovered[0]); // auto copy the first new evidence
        extraMsg = `\n\n[New Evidence Collected & Copied: ${discovered[0]}]`;
      }

      showAlert(
        'success',
        'TOOL ANALYSIS COMPLETE',
        (currentStage.successMessage || 'Analysis successful! Moving to next stage.') + extraMsg,
        () => {
          setCurrentStageIndex(i => i + 1);
          setShowToolModal(false);
        }
      );
      return true;
    } else {
      showAlert(
        'error',
        'ANALYSIS FAILED',
        'This input did not yield new results.\nCheck your evidence inventory and try again.',
        null
      );
      return false;
    }
  };

  const handleAccuse = (suspect) => {
    navigation.navigate('Result', {
      levelId,
      isCorrect: suspect.isTarget === true || suspect.is_criminal === 1,
      suspect,
      educationalTip: caseData?.educationalTip || null,
    });
  };

  const bgImg = caseData?.bgImage ||
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop';

  return (
    <ImageBackground source={{ uri: bgImg }} style={styles.root} resizeMode="cover">
      <KeyboardAvoidingView
        style={styles.root}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.overlay}>

          {/* Header */}
          <View style={styles.topBar}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Text style={styles.backText}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.caseTitle} numberOfLines={1}>{caseData.title}</Text>
            <TouchableOpacity onPress={() => setShowToolModal(true)} style={styles.toolBtn}>
              <Text style={styles.toolBtnText}>⚙️ TOOLS</Text>
            </TouchableOpacity>
          </View>

          {/* Progress bar */}
          {hasPuzzleStages && !isFinished && (
            <View style={styles.progressWrap}>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.progressLabel}>
                STAGE {currentStageIndex + 1} / {caseData.puzzleStages.length} — {progress}%
              </Text>
            </View>
          )}

          {/* Main content */}
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}
          >
            {isFinished ? (
              /* Suspect selection */
              <Animated.View style={[styles.finishBox, { opacity: fadeAnim }]}>
                <Text style={styles.finishIcon}>🏆</Text>
                <Text style={styles.finishTitle}>INVESTIGATION COMPLETE</Text>
                <Text style={styles.finishSub}>
                  You've uncovered all the clues. Study the suspects carefully and make your arrest.
                </Text>
                <View style={styles.suspectList}>
                  {caseData.suspects.map(s => (
                    <View key={s.id} style={styles.suspectItem}>
                      <SuspectCard suspect={s} onSelect={handleAccuse} />
                    </View>
                  ))}
                </View>
              </Animated.View>
            ) : (
              <>
                {/* Instruction */}
                <View style={styles.instructionBox}>
                  <Text style={styles.instructionNum}>STEP {currentStageIndex + 1}</Text>
                  <Text style={styles.instructionText}>{currentStage?.instruction}</Text>
                </View>

                {/* Terminal stage */}
                {currentStage?.type === 'TERMINAL' && (
                  <View style={styles.terminalWrap}>
                    <TerminalCLI
                      fileSystem={
                        currentStage.fileSystem ||
                        [{ name: 'syslog.txt', content: currentStage.logText || '' }]
                      }
                      interactiveWords={currentStage.interactiveWords || []}
                      discoveredWords={collectedEvidence}
                      onWordDiscovered={handleWordDiscovered}
                    />
                  </View>
                )}

                {/* Tool usage stage */}
                {currentStage?.type === 'TOOL_USAGE' && (
                  <View style={styles.toolStageBox}>
                    <Text style={styles.toolHint}>
                      📌 Open your TOOLS (top right corner) and analyze your collected evidence.
                    </Text>
                    {collectedEvidence.length > 0 && (
                      <Text style={styles.toolHintSub}>
                        You have: {collectedEvidence.join(', ')}
                      </Text>
                    )}
                  </View>
                )}
              </>
            )}

            {/* Evidence inventory */}
            <View style={styles.inventory}>
              <Text style={styles.inventoryTitle}>📦 COLLECTED EVIDENCE</Text>
              {collectedEvidence.length === 0 ? (
                <Text style={styles.inventoryEmpty}>None yet — use the terminal to find clues.</Text>
              ) : (
                <View style={styles.pillRow}>
                  {collectedEvidence.map((ev, i) => (
                    <View key={i} style={styles.pill}>
                      <Text style={styles.pillText}>{ev}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>

      {/* Tool modal */}
      {showToolModal && (
        <ToolModal
          visible={showToolModal}
          collectedEvidence={collectedEvidence}
          onClose={() => setShowToolModal(false)}
          onRunTool={handleToolRun}
        />
      )}

      {/* Beautiful alert */}
      <GameAlert
        visible={alertVisible}
        type={alertConfig.type}
        title={alertConfig.title}
        message={alertConfig.message}
        onClose={handleAlertClose}
        btnLabel={alertConfig.type === 'success' ? '▶  CONTINUE' : 'GOT IT'}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#020617' },
  loading: { flex: 1, backgroundColor: '#020617', justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#38BDF8', fontFamily: 'monospace', fontSize: 16, letterSpacing: 3 },
  overlay: { flex: 1, backgroundColor: 'rgba(2,6,23,0.82)' },

  // Header
  topBar: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 48, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: '#1E293B',
    backgroundColor: 'rgba(10,22,40,0.9)',
  },
  backBtn: { padding: 8, marginRight: 8 },
  backText: { color: '#38BDF8', fontSize: 26, fontWeight: 'bold' },
  caseTitle: {
    flex: 1, color: '#F8FAFC',
    fontSize: 16, fontWeight: 'bold',
    fontFamily: 'monospace', letterSpacing: 1,
  },
  toolBtn: {
    backgroundColor: '#020617',
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 20, borderWidth: 1.5, borderColor: '#00FF41',
  },
  toolBtnText: { color: '#00FF41', fontWeight: 'bold', fontSize: 13 },

  // Progress
  progressWrap: {
    paddingHorizontal: 16, paddingVertical: 10,
    backgroundColor: 'rgba(10,22,40,0.8)',
    borderBottomWidth: 1, borderBottomColor: '#1E293B',
  },
  progressTrack: {
    height: 3, backgroundColor: '#1E293B',
    borderRadius: 2, overflow: 'hidden', marginBottom: 4,
  },
  progressFill: { height: '100%', backgroundColor: '#38BDF8', borderRadius: 2 },
  progressLabel: { color: '#475569', fontSize: 10, fontFamily: 'monospace', letterSpacing: 1 },

  // Content
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 32 },

  // Instruction
  instructionBox: {
    backgroundColor: 'rgba(10,22,40,0.85)',
    borderRadius: 12, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: '#1E3A5F',
  },
  instructionNum: { color: '#38BDF8', fontSize: 10, fontFamily: 'monospace', letterSpacing: 3, marginBottom: 6 },
  instructionText: { color: '#E2E8F0', fontSize: 15, lineHeight: 24, fontFamily: 'monospace' },

  // Terminal
  terminalWrap: { flex: 1, minHeight: 300, marginBottom: 12 },

  // Tool stage hint
  toolStageBox: {
    backgroundColor: 'rgba(10,22,40,0.85)',
    borderRadius: 12, padding: 20, marginBottom: 12,
    borderWidth: 1, borderColor: '#7C3AED',
    alignItems: 'center',
  },
  toolHint: { color: '#A78BFA', fontFamily: 'monospace', fontSize: 14, lineHeight: 22, textAlign: 'center' },
  toolHintSub: { color: '#38BDF8', fontFamily: 'monospace', fontSize: 12, marginTop: 10, textAlign: 'center' },

  // Finish screen
  finishBox: {
    backgroundColor: 'rgba(10,22,40,0.92)',
    borderRadius: 16, padding: 24, marginBottom: 16,
    borderWidth: 1, borderColor: '#00FF41',
    alignItems: 'center',
  },
  finishIcon: { fontSize: 52, marginBottom: 10 },
  finishTitle: { color: '#00FF41', fontSize: 20, fontWeight: 'bold', fontFamily: 'monospace', letterSpacing: 2, marginBottom: 8 },
  finishSub: { color: '#94A3B8', textAlign: 'center', fontFamily: 'monospace', fontSize: 13, lineHeight: 22, marginBottom: 20 },
  suspectList: { width: '100%', gap: 12 },
  suspectItem: { width: '100%' },

  // Inventory
  inventory: {
    backgroundColor: 'rgba(10,22,40,0.8)',
    borderRadius: 12, padding: 14, marginTop: 8,
    borderWidth: 1, borderColor: '#1E293B',
  },
  inventoryTitle: { color: '#38BDF8', fontFamily: 'monospace', fontSize: 12, letterSpacing: 2, marginBottom: 10 },
  inventoryEmpty: { color: '#334155', fontFamily: 'monospace', fontSize: 12 },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pill: {
    backgroundColor: '#0C1A2E',
    borderRadius: 20, borderWidth: 1, borderColor: '#38BDF8',
    paddingHorizontal: 12, paddingVertical: 5,
  },
  pillText: { color: '#38BDF8', fontFamily: 'monospace', fontSize: 11 },
});
