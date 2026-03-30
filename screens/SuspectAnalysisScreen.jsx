import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal
} from 'react-native';
import { getCaseById } from '../data/casesIndex';

/**
 * SuspectAnalysisScreen
 * Detailed suspect review with tabbed details (Profile / Alibi / Behavior / Contradictions)
 * Player selects the suspect and confirms the final accusation.
 *
 * Navigation params: { caseId, hintsUsed, timeTaken }
 */
const TABS = ['Profile', 'Alibi', 'Behavior', 'Contradictions'];

const SuspectAnalysisScreen = ({ route, navigation }) => {
  const { caseId, hintsUsed, timeTaken } = route.params;
  const caseInfo = getCaseById(caseId);

  const [selectedSuspect, setSelectedSuspect] = useState(null);
  const [activeTab, setActiveTab] = useState('Profile');
  const [finalConfirm, setFinalConfirm] = useState(false);

  if (!caseInfo) return null;

  const getTabContent = (suspect) => {
    switch (activeTab) {
      case 'Profile': return suspect.profile;
      case 'Alibi': return suspect.alibi;
      case 'Behavior': return suspect.behavior;
      case 'Contradictions': return suspect.contradiction;
      default: return '';
    }
  };

  const getTabColor = (tab) => {
    if (tab === 'Contradictions') return '#EF4444';
    if (tab === 'Alibi') return '#10B981';
    return '#38BDF8';
  };

  const handleFinalAccuse = () => {
    if (!selectedSuspect) return;
    setFinalConfirm(false);

    const isCorrect = selectedSuspect.id === caseInfo.correctSuspect;

    // Star calculation:
    // 3 stars = correct + no hints + under 8 minutes
    // 2 stars = correct + hints ≤ 2 or over 8 min
    // 1 star  = correct but used many hints / took very long
    // 0 stars = wrong
    let stars = 0;
    if (isCorrect) {
      if (hintsUsed === 0 && timeTaken < 480) stars = 3;
      else if (hintsUsed <= 2 && timeTaken < 900) stars = 2;
      else stars = 1;
    }

    navigation.replace('Result', {
      caseId,
      isCorrect,
      stars,
      suspectName: selectedSuspect.name,
      hintsUsed,
      timeTaken,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>{'‹ BACK'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SUSPECT ANALYSIS</Text>
        <View style={{ width: 60 }} />
      </View>

      <Text style={styles.instruction}>
        Review each suspect's full profile. Select the one you believe is responsible.
      </Text>

      <View style={styles.mainLayout}>
        {/* Suspects list */}
        <View style={styles.listPanel}>
          <Text style={styles.panelTitle}>PERSONS OF INTEREST</Text>
          <ScrollView>
            {caseInfo.suspects.map((s) => (
              <TouchableOpacity
                key={s.id}
                style={[styles.suspectItem, selectedSuspect?.id === s.id && styles.suspectItemSelected]}
                onPress={() => { setSelectedSuspect(s); setActiveTab('Profile'); }}
              >
                <Text style={styles.suspectAvatar}>{s.avatar}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.suspectName}>{s.name}</Text>
                  <Text style={styles.suspectRole}>{s.role}</Text>
                </View>
                {selectedSuspect?.id === s.id && (
                  <Text style={styles.selectedBadge}>●</Text>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Detail Panel */}
        <View style={styles.detailPanel}>
          {selectedSuspect ? (
            <>
              {/* Tab bar */}
              <View style={styles.tabBar}>
                {TABS.map((tab) => (
                  <TouchableOpacity
                    key={tab}
                    style={[styles.tab, activeTab === tab && { borderBottomColor: getTabColor(tab), borderBottomWidth: 2 }]}
                    onPress={() => setActiveTab(tab)}
                  >
                    <Text style={[styles.tabText, activeTab === tab && { color: getTabColor(tab) }]}>
                      {tab}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Tab content */}
              <ScrollView style={styles.tabContent}>
                <Text style={styles.suspectDetailName}>
                  {selectedSuspect.avatar}  {selectedSuspect.name}
                </Text>
                <Text style={styles.suspectDetailText}>
                  {getTabContent(selectedSuspect)}
                </Text>
              </ScrollView>

              {/* Accuse Button */}
              <TouchableOpacity
                style={styles.accuseBtn}
                onPress={() => setFinalConfirm(true)}
              >
                <Text style={styles.accuseText}>🔴  ACCUSE {selectedSuspect.name.toUpperCase()}</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.noSelectionPlaceholder}>
              <Text style={styles.noSelectionIcon}>👁</Text>
              <Text style={styles.noSelectionText}>
                Select a suspect from the left panel to view their full profile.
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Final Confirmation Modal */}
      <Modal visible={finalConfirm} transparent animationType="fade">
        <View style={styles.confirmOverlay}>
          <View style={styles.confirmBox}>
            <Text style={styles.confirmTitle}>⚠️  FINAL WARNING</Text>
            <Text style={styles.confirmText}>
              You are about to issue an arrest warrant for:
            </Text>
            <Text style={styles.confirmSuspect}>
              {selectedSuspect?.avatar}  {selectedSuspect?.name}
            </Text>
            <Text style={styles.confirmWarn}>
              "This action is irreversible. Are you certain this is the perpetrator?"
            </Text>
            <View style={styles.confirmBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setFinalConfirm(false)}>
                <Text style={styles.cancelText}>RECONSIDER</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.proceedBtn} onPress={handleFinalAccuse}>
                <Text style={styles.proceedText}>ISSUE WARRANT</Text>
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
    padding: 12,
    backgroundColor: '#0F172A',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  backBtn: { padding: 8 },
  backText: { color: '#38BDF8', fontSize: 16, fontWeight: 'bold' },
  headerTitle: { color: '#F8FAFC', fontSize: 20, fontWeight: 'bold', letterSpacing: 2 },
  instruction: {
    color: '#64748B',
    fontSize: 13,
    textAlign: 'center',
    padding: 10,
    backgroundColor: '#0A0F1E',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    fontStyle: 'italic',
  },
  mainLayout: { flex: 1, flexDirection: 'row', gap: 10, padding: 10 },
  listPanel: {
    flex: 1,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  panelTitle: {
    color: '#38BDF8',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 10,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  suspectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
  },
  suspectItemSelected: { borderColor: '#EF4444', backgroundColor: '#1A0A0A' },
  suspectAvatar: { fontSize: 28 },
  suspectName: { color: '#F8FAFC', fontWeight: 'bold', fontSize: 15 },
  suspectRole: { color: '#64748B', fontSize: 12, marginTop: 2 },
  selectedBadge: { color: '#EF4444', fontSize: 20 },
  detailPanel: {
    flex: 2.5,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
    overflow: 'hidden',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#0A0F1E',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabText: { color: '#475569', fontWeight: 'bold', fontSize: 13 },
  tabContent: { flex: 1, padding: 16 },
  suspectDetailName: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  suspectDetailText: {
    color: '#CBD5E1',
    fontSize: 15,
    lineHeight: 26,
    fontFamily: 'monospace',
  },
  accuseBtn: {
    backgroundColor: '#EF4444',
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#7F1D1D',
  },
  accuseText: {
    color: '#FEF2F2',
    fontWeight: 'bold',
    fontSize: 15,
    letterSpacing: 1,
  },
  noSelectionPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    padding: 20,
  },
  noSelectionIcon: { fontSize: 48, opacity: 0.3 },
  noSelectionText: {
    color: '#334155',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    fontStyle: 'italic',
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
    borderColor: '#EF4444',
    padding: 28,
    width: '60%',
    alignItems: 'center',
  },
  confirmTitle: {
    color: '#F87171',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  confirmText: { color: '#94A3B8', fontSize: 15, marginBottom: 8 },
  confirmSuspect: {
    color: '#FCD34D',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  confirmWarn: {
    color: '#F59E0B',
    fontStyle: 'italic',
    fontSize: 14,
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 22,
  },
  confirmBtns: { flexDirection: 'row', gap: 12, width: '100%' },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#1E293B',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  cancelText: { color: '#94A3B8', fontWeight: 'bold' },
  proceedBtn: {
    flex: 1,
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  proceedText: { color: '#FEF2F2', fontWeight: 'bold' },
});

export default SuspectAnalysisScreen;
