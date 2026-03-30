import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView } from 'react-native';

const InvestigationTools = ({ visible, tool, data, onClose }) => {
  if (!visible || !tool) return null;

  return (
    <Modal visible={visible} transparent={true} animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.title}>{tool.name}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>X</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body}>
            {tool.id === 'scanner' && (
              <View>
                <Text style={styles.label}>Scanning Target:</Text>
                <Text style={styles.value}>{data?.target || 'None'}</Text>
                <Text style={styles.label}>Result:</Text>
                <Text style={[styles.value, { color: data?.isSuspicious ? '#EF4444' : '#10B981' }]}>
                  {data?.isSuspicious ? 'DANGER: Suspicious Activity Detected' : 'SAFE: No issues found'}
                </Text>
                {data?.details && <Text style={styles.details}>{data.details}</Text>}
              </View>
            )}

            {tool.id === 'whois' && (
              <View>
                <Text style={styles.label}>Domain:</Text>
                <Text style={styles.value}>{data?.domain || 'None'}</Text>
                <Text style={styles.label}>Registered:</Text>
                <Text style={styles.value}>{data?.registered || 'Unknown'}</Text>
                <Text style={styles.label}>Registrar:</Text>
                <Text style={styles.value}>{data?.registrar || 'Unknown'}</Text>
                {data?.details && <Text style={styles.details}>{data.details}</Text>}
              </View>
            )}

            {tool.id === 'social' && (
              <View>
                <Text style={styles.label}>Profile:</Text>
                <Text style={styles.value}>{data?.profile || 'None'}</Text>
                <Text style={styles.label}>Recent Activity:</Text>
                <Text style={styles.value}>{data?.activity || 'None'}</Text>
                {data?.details && <Text style={styles.details}>{data.details}</Text>}
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#0F172A',
    width: '80%',
    maxHeight: '80%',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#38BDF8',
    overflow: 'hidden',
  },
  header: {
    backgroundColor: '#1E293B',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  title: {
    color: '#38BDF8',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  closeBtn: {
    padding: 8,
  },
  closeText: {
    color: '#EF4444',
    fontSize: 18,
    fontWeight: 'bold',
  },
  body: {
    padding: 16,
  },
  label: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 4,
    marginTop: 12,
  },
  value: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '500',
  },
  details: {
    color: '#CBD5E1',
    fontSize: 14,
    marginTop: 16,
    fontStyle: 'italic',
    padding: 12,
    backgroundColor: '#1E293B',
    borderRadius: 6,
  },
});

export default InvestigationTools;
