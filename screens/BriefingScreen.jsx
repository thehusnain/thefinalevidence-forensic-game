import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { getCaseById } from '../data/casesIndex';
import MentorBubble from '../components/MentorBubble';

const BriefingScreen = ({ route, navigation }) => {
  const { caseId } = route.params;
  const caseInfo = getCaseById(caseId);
  const [mentorDone, setMentorDone] = useState(false);

  if (!caseInfo) return null;
  const { briefing, category } = caseInfo;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.topHeader}>
          <Text style={styles.cityFlag}>{caseInfo.country} {caseInfo.city}</Text>
          <View style={styles.catBadge}><Text style={styles.catText}>{category}</Text></View>
        </View>
        <Text style={styles.caseTitle}>{caseInfo.title}</Text>
        <View style={styles.divider} />

        {/* Info Row */}
        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>📍 LOCATION</Text>
            <Text style={styles.infoVal}>{briefing.location}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>🎯 DIFFICULTY</Text>
            <Text style={styles.infoVal}>{'◆'.repeat(caseInfo.difficulty)}{'◇'.repeat(7 - caseInfo.difficulty)}</Text>
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summaryBox}>
          <Text style={styles.sectionLabel}>📋 INCIDENT SUMMARY</Text>
          <Text style={styles.summaryText}>{briefing.summary}</Text>
        </View>

        {/* Your mission checklist */}
        <View style={styles.checklistBox}>
          <Text style={styles.checklistTitle}>✅ YOUR MISSION</Text>
          {['Read all evidence cards carefully','Use investigation tools on evidence','Check each suspect\'s profile, alibi, and contradictions','Reach 75%+ progress, then issue arrest warrant'].map((t, i) => (
            <View key={i} style={styles.checkItem}>
              <Text style={styles.checkNum}>{i + 1}</Text>
              <Text style={styles.checkText}>{t}</Text>
            </View>
          ))}
        </View>

        {/* Agent Wells advice */}
        <MentorBubble message={briefing.mentorQuote} onDone={() => setMentorDone(true)} />
      </ScrollView>

      <TouchableOpacity
        style={[styles.beginBtn, !mentorDone && styles.beginBtnDisabled]}
        onPress={() => navigation.replace('Investigation', { caseId })}
        disabled={!mentorDone}
      >
        <Text style={styles.beginText}>
          {mentorDone ? '🔍  START INVESTIGATION' : 'Agent Wells is briefing you...'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  scroll: { padding: 16 },
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cityFlag: { color: '#38BDF8', fontWeight: 'bold', fontSize: 18 },
  catBadge: { backgroundColor: '#1E3A5F', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  catText: { color: '#7DD3FC', fontSize: 12, fontWeight: 'bold' },
  caseTitle: { color: '#F8FAFC', fontSize: 26, fontWeight: 'bold', letterSpacing: 2, marginBottom: 10, textShadowColor: '#38BDF8', textShadowRadius: 8, textShadowOffset: { width: 0, height: 0 } },
  divider: { height: 1, backgroundColor: '#1E293B', marginBottom: 14 },
  infoRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  infoCard: { flex: 1, backgroundColor: '#0F172A', borderRadius: 8, padding: 12, borderWidth: 1, borderColor: '#1E293B' },
  infoLabel: { color: '#64748B', fontSize: 11, fontWeight: 'bold', marginBottom: 4 },
  infoVal: { color: '#F8FAFC', fontSize: 14 },
  summaryBox: { backgroundColor: '#0F172A', borderRadius: 8, padding: 14, borderLeftWidth: 3, borderLeftColor: '#38BDF8', borderWidth: 1, borderColor: '#1E293B', marginBottom: 12 },
  sectionLabel: { color: '#64748B', fontSize: 11, fontWeight: 'bold', letterSpacing: 1, marginBottom: 8 },
  summaryText: { color: '#CBD5E1', lineHeight: 22, fontSize: 14 },
  checklistBox: { backgroundColor: '#0F172A', borderRadius: 8, padding: 14, borderWidth: 1, borderColor: '#1E293B', marginBottom: 12 },
  checklistTitle: { color: '#10B981', fontWeight: 'bold', fontSize: 13, letterSpacing: 1, marginBottom: 10 },
  checkItem: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  checkNum: { color: '#020617', backgroundColor: '#38BDF8', width: 22, height: 22, borderRadius: 11, textAlign: 'center', fontWeight: 'bold', fontSize: 12, lineHeight: 22 },
  checkText: { color: '#94A3B8', fontSize: 13, flex: 1 },
  beginBtn: { backgroundColor: '#10B981', margin: 14, padding: 16, borderRadius: 10, alignItems: 'center', shadowColor: '#10B981', shadowOpacity: 0.35, shadowRadius: 8, elevation: 5 },
  beginBtnDisabled: { backgroundColor: '#1E293B', shadowOpacity: 0 },
  beginText: { color: '#020617', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
});

export default BriefingScreen;
