import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';

/**
 * HintModal
 * Shows a contextual hint from Agent Wells.
 * Props:
 *   visible (bool)
 *   hint (string) - hint text to display
 *   hintsRemaining (number) - how many hints are left
 *   onUseHint (fn) - consume a hint
 *   onClose (fn)
 */
const HintModal = ({ visible, hint, hintsRemaining, onUseHint, onClose }) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.avatar}>🕵️</Text>
            <View>
              <Text style={styles.title}>Agent Wells</Text>
              <Text style={styles.subtitle}>Secure Channel — Encrypted</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body}>
            {hintsRemaining > 0 ? (
              <>
                <Text style={styles.hintNote}>
                  ⚠  Each hint reduces your final star rating. Use wisely.
                </Text>
                <Text style={styles.question}>
                  "Ask Agent Wells for guidance on the current evidence?"
                </Text>
                <TouchableOpacity style={styles.useBtn} onPress={onUseHint}>
                  <Text style={styles.useBtnText}>
                    USE HINT ({hintsRemaining} remaining)
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={styles.hintText}>{hint}</Text>
              </>
            )}
            {hintsRemaining === 0 && !hint && (
              <Text style={styles.noHints}>
                No more hints available. You're on your own, Detective.
              </Text>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#0C1A2E',
    width: '60%',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#38BDF8',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F2744',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1E3A5F',
    gap: 12,
  },
  avatar: { fontSize: 28 },
  title: { color: '#38BDF8', fontWeight: 'bold', fontSize: 16 },
  subtitle: { color: '#475569', fontSize: 11, fontStyle: 'italic' },
  closeBtn: { marginLeft: 'auto', padding: 6 },
  closeText: { color: '#EF4444', fontSize: 18, fontWeight: 'bold' },
  body: { padding: 16 },
  hintNote: {
    color: '#F59E0B',
    fontSize: 13,
    fontStyle: 'italic',
    marginBottom: 12,
  },
  question: {
    color: '#CBD5E1',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
    fontStyle: 'italic',
  },
  useBtn: {
    backgroundColor: '#1E40AF',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  useBtnText: {
    color: '#DBEAFE',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  hintText: {
    color: '#7DD3FC',
    fontSize: 16,
    lineHeight: 26,
    fontStyle: 'italic',
    padding: 4,
  },
  noHints: {
    color: '#EF4444',
    fontSize: 15,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default HintModal;
