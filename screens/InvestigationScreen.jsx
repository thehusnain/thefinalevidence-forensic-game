import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Alert, Modal, Animated
} from 'react-native';
import { getCaseById } from '../data/casesIndex';
import EvidenceCard from '../components/EvidenceCard';
import ProgressBar from '../components/ProgressBar';
import ToolModal from '../components/ToolModal';
import HintModal from '../components/HintModal';

/**
 * InvestigationScreen — Core gated gameplay
 *
 * LOGIC GATES:
 *  1. Evidence cards start locked if revealStep > cluesRead
 *  2. All tools require "RUN ANALYSIS" to count as used
 *  3. Arrest button only visible when progress >= 75
 *  4. Confirmation modal shown before navigating to SuspectAnalysis
 */
const TOTAL_HINTS = 3;

const InvestigationScreen = ({ route, navigation }) => {
  const { caseId } = route.params;
  const caseInfo = getCaseById(caseId);

  // --- State ---
  const [selectedEvidence, setSelectedEvidence] = useState(null);
  const [readEvidence, setReadEvidence] = useState(new Set());     // IDs of read evidence
  const [usedTools, setUsedTools] = useState(new Set());           // Tool IDs used at least once

  const [toolVisible, setToolVisible] = useState(false);
  const [activeTool, setActiveTool] = useState(null);

  const [hintVisible, setHintVisible] = useState(false);
  const [hintsRemaining, setHintsRemaining] = useState(TOTAL_HINTS);
  const [currentHint, setCurrentHint] = useState('');
  const [showHintText, setShowHintText] = useState(false);

  const [confirmVisible, setConfirmVisible] = useState(false);

  // Track time started (for star calculation)
  const startTime = useRef(Date.now());

  if (!caseInfo) return null;

  // --- Progress Calculation ---
  // CluseRead: up to 50% (10% per clue, max 5 clues)
  // ToolsUsed: up to 50% (25% per required tool)
  const clueProgress = Math.min((readEvidence.size / caseInfo.requiredCluesRead) * 50, 50);
  const toolProgress = (() => {
    const req = caseInfo.requiredTools;
    const used = req.filter((t) => usedTools.has(t)).length;
    return Math.min((used / req.length) * 50, 50);
  })();
  const progress = clueProgress + toolProgress;
  const canArrest = progress >= 75;

  // --- Evidence unlock: visible if revealStep <= cluesRead so far ---
  const cluesRead = readEvidence.size;
  const visibleEvidence = caseInfo.evidence.filter(
    (ev) => ev.revealStep <= cluesRead
  );

  const handleSelectEvidence = (ev) => {
    setSelectedEvidence(ev);
    if (!readEvidence.has(ev.id)) {
      setReadEvidence((prev) => new Set([...prev, ev.id]));
    }
  };

  const handleOpenTool = (toolId, toolName) => {
    setActiveTool({ id: toolId, name: toolName });
    setToolVisible(true);
  };

  const handleToolUsed = (toolId) => {
    setUsedTools((prev) => new Set([...prev, toolId]));
  };

  const handleUseHint = () => {
    if (hintsRemaining <= 0) return;
    const hint = selectedEvidence?.hint || "Look at each piece of evidence carefully — pay attention to domain names and registration dates.";
    setCurrentHint(hint);
    setHintsRemaining((prev) => prev - 1);
    setShowHintText(true);
  };

  const handleArrestPress = () => {
    if (!canArrest) {
      Alert.alert(
        'Insufficient Evidence',
        'You need to analyze more evidence and use the investigation tools before you can make an arrest.'
      );
      return;
    }
    setConfirmVisible(true);
  };

  const handleConfirmArrest = () => {
    setConfirmVisible(false);
    const elapsed = Math.floor((Date.now() - startTime.current) / 1000); // seconds
    navigation.navigate('SuspectAnalysis', {
      caseId,
      hintsUsed: TOTAL_HINTS - hintsRemaining,
      timeTaken: elapsed,
    });
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>{'‹ BACK'}</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.caseLabel}>CASE #0{caseId}</Text>
          <Text style={styles.headerTitle}>{caseInfo.title}</Text>
        </View>
        <TouchableOpacity
          style={styles.hintBtn}
          onPress={() => { setShowHintText(false); setHintVisible(true); }}
        >
          <Text style={styles.hintText}>💡 {hintsRemaining}</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <ProgressBar progress={progress} />

      {/* Status bar showing gate status */}
      <View style={styles.statusBar}>
        <Text style={[styles.statusItem, readEvidence.size >= caseInfo.requiredCluesRead ? styles.statusDone : styles.statusPending]}>
          {readEvidence.size >= caseInfo.requiredCluesRead ? '✔' : '○'} Evidence ({readEvidence.size}/{caseInfo.requiredCluesRead})
        </Text>
        {caseInfo.requiredTools.map((toolId) => (
          <Text
            key={toolId}
            style={[styles.statusItem, usedTools.has(toolId) ? styles.statusDone : styles.statusPending]}
          >
            {usedTools.has(toolId) ? '✔' : '○'} {toolId.toUpperCase()}
          </Text>
        ))}
        {canArrest && (
          <Text style={styles.statusReady}>🔴 READY TO ARREST</Text>
        )}
      </View>

      {/* Main Layout */}
      <View style={styles.mainLayout}>
        {/* Evidence Board */}
        <View style={styles.evidencePanel}>
          <Text style={styles.panelTitle}>
            📁 EVIDENCE BOARD
            {visibleEvidence.length < caseInfo.evidence.length && (
              <Text style={styles.panelSubtitle}>  (more unlocks as you investigate)</Text>
            )}
          </Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            {visibleEvidence.map((item) => (
              <EvidenceCard
                key={item.id}
                evidence={item}
                isSelected={selectedEvidence?.id === item.id}
                isRead={readEvidence.has(item.id)}
                onPress={handleSelectEvidence}
              />
            ))}
            {/* Locked evidence placeholders */}
            {caseInfo.evidence
              .filter((ev) => ev.revealStep > cluesRead)
              .map((ev) => (
                <View key={ev.id} style={styles.lockedCard}>
                  <Text style={styles.lockedIcon}>🔒</Text>
                  <Text style={styles.lockedText}>
                    Locked — investigate more evidence to unlock
                  </Text>
                </View>
              ))}
          </ScrollView>

          {/* Evidence Detail pane */}
          {selectedEvidence && (
            <View style={styles.detailPane}>
              <Text style={styles.detailType}>[{selectedEvidence.type}]</Text>
              <Text style={styles.detailTitle}>{selectedEvidence.title}</Text>
              <ScrollView style={{ maxHeight: 90 }}>
                <Text style={styles.detailDescription}>{selectedEvidence.description}</Text>
              </ScrollView>
            </View>
          )}
        </View>

        {/* Right Panel: Tools + Arrest */}
        <View style={styles.rightPanel}>
          {/* Tools */}
          <Text style={styles.panelTitle}>🛠  TOOLS</Text>
          {[
            { id: 'scanner', name: 'URL Scanner', icon: '🔍' },
            { id: 'whois', name: 'WHOIS Lookup', icon: '🌐' },
            { id: 'social', name: 'Social Analyzer', icon: '👤' },
          ].map((tool) => (
            <TouchableOpacity
              key={tool.id}
              style={[styles.toolBtn, usedTools.has(tool.id) && styles.toolBtnUsed]}
              onPress={() => handleOpenTool(tool.id, tool.name)}
            >
              <Text style={styles.toolIcon}>{tool.icon}</Text>
              <View>
                <Text style={styles.toolName}>{tool.name}</Text>
                {usedTools.has(tool.id) && (
                  <Text style={styles.toolUsedBadge}>✔ analyzed</Text>
                )}
              </View>
            </TouchableOpacity>
          ))}

          <View style={styles.separator} />

          {/* Arrest Button */}
          <TouchableOpacity
            style={[styles.arrestBtn, !canArrest && styles.arrestBtnLocked]}
            onPress={handleArrestPress}
          >
            <Text style={styles.arrestIcon}>{canArrest ? '⚖️' : '🔒'}</Text>
            <Text style={styles.arrestText}>
              {canArrest ? 'ANALYZE SUSPECTS' : `LOCKED (${Math.round(progress)}%)`}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tool Modal */}
      <ToolModal
        visible={toolVisible}
        tool={activeTool}
        evidence={selectedEvidence}
        alreadyUsed={activeTool ? usedTools.has(activeTool.id) : false}
        onToolUsed={handleToolUsed}
        onClose={() => setToolVisible(false)}
      />

      {/* Hint Modal */}
      <HintModal
        visible={hintVisible}
        hint={currentHint}
        hintsRemaining={showHintText ? 0 : hintsRemaining}
        onUseHint={handleUseHint}
        onClose={() => { setHintVisible(false); setShowHintText(false); }}
      />

      {/* Confirmation Modal */}
      <Modal visible={confirmVisible} transparent animationType="fade">
        <View style={styles.confirmOverlay}>
          <View style={styles.confirmBox}>
            <Text style={styles.confirmTitle}>⚖️  FINALIZE CASE?</Text>
            <Text style={styles.confirmText}>
              You are about to proceed to suspect analysis. Make sure you have reviewed all evidence.
            </Text>
            <Text style={styles.confirmWarn}>
              "This will close the investigation phase. Are you certain?"
            </Text>
            <View style={styles.confirmBtns}>
              <TouchableOpacity
                style={styles.confirmCancel}
                onPress={() => setConfirmVisible(false)}
              >
                <Text style={styles.confirmCancelText}>CONTINUE INVESTIGATING</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmProceed} onPress={handleConfirmArrest}>
                <Text style={styles.confirmProceedText}>PROCEED →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: '#0F172A',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  backBtn: { padding: 8 },
  backText: { color: '#38BDF8', fontSize: 16, fontWeight: 'bold' },
  headerCenter: { flex: 1, alignItems: 'center' },
  caseLabel: { color: '#475569', fontSize: 11, letterSpacing: 2, fontWeight: 'bold' },
  headerTitle: { color: '#F8FAFC', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
  hintBtn: {
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#F59E0B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  hintText: { color: '#F59E0B', fontWeight: 'bold' },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#0A0F1E',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  statusItem: { fontSize: 11, fontWeight: 'bold' },
  statusDone: { color: '#10B981' },
  statusPending: { color: '#475569' },
  statusReady: { color: '#EF4444', fontWeight: 'bold', fontSize: 11, marginLeft: 'auto' },
  mainLayout: { flex: 1, flexDirection: 'row', padding: 10, gap: 10 },
  evidencePanel: {
    flex: 3,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  rightPanel: {
    flex: 1.2,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  panelTitle: {
    color: '#38BDF8',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 8,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  panelSubtitle: { color: '#475569', fontSize: 11, fontWeight: 'normal' },
  lockedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0A0F1E',
    borderRadius: 6,
    padding: 10,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: '#1E293B',
    borderStyle: 'dashed',
    gap: 8,
  },
  lockedIcon: { fontSize: 18 },
  lockedText: { color: '#334155', fontSize: 13, fontStyle: 'italic' },
  detailPane: {
    backgroundColor: '#0A0F1E',
    borderRadius: 6,
    padding: 10,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#334155',
    borderLeftWidth: 3,
    borderLeftColor: '#38BDF8',
  },
  detailType: { color: '#38BDF8', fontSize: 11, fontWeight: 'bold' },
  detailTitle: { color: '#F8FAFC', fontWeight: 'bold', marginVertical: 2 },
  detailDescription: { color: '#94A3B8', fontSize: 12, lineHeight: 18 },
  toolBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#334155',
    gap: 10,
  },
  toolBtnUsed: { borderColor: '#10B981' },
  toolIcon: { fontSize: 20 },
  toolName: { color: '#F8FAFC', fontSize: 13, fontWeight: 'bold' },
  toolUsedBadge: { color: '#10B981', fontSize: 11 },
  separator: { height: 1, backgroundColor: '#1E293B', marginVertical: 12 },
  arrestBtn: {
    backgroundColor: '#7C3AED',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#6D28D9',
    gap: 4,
  },
  arrestBtnLocked: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  arrestIcon: { fontSize: 22 },
  arrestText: {
    color: '#EDE9FE',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
    letterSpacing: 1,
  },
  confirmOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  confirmBox: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#7C3AED',
    padding: 24,
    width: '60%',
  },
  confirmTitle: {
    color: '#EDE9FE',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  confirmText: { color: '#94A3B8', lineHeight: 24, fontSize: 15, marginBottom: 12 },
  confirmWarn: {
    color: '#F59E0B',
    fontStyle: 'italic',
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'center',
  },
  confirmBtns: { flexDirection: 'row', gap: 12 },
  confirmCancel: {
    flex: 1,
    backgroundColor: '#1E293B',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  confirmCancelText: { color: '#94A3B8', fontSize: 12, fontWeight: 'bold' },
  confirmProceed: {
    flex: 1,
    backgroundColor: '#7C3AED',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  confirmProceedText: { color: '#EDE9FE', fontWeight: 'bold', fontSize: 14 },
});

export default InvestigationScreen;
