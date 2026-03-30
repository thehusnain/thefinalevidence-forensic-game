import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView, TextInput, Alert, Animated, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';

const TOOLS = [
  { id: 'ip', name: 'IP Tracer', icon: '🌍' },
  { id: 'social', name: 'Sherlock (Social)', icon: '👤' },
  { id: 'scanner', name: 'URL Scanner', icon: '🔍' },
  { id: 'whois', name: 'WHOIS Record', icon: '🌐' },
];

export default function ToolModal({ visible, collectedEvidence, onClose, onRunTool }) {
  const [selectedTool, setSelectedTool] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, friction: 5, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true })
      ]).start();
    } else {
      scaleAnim.setValue(0.9);
      fadeAnim.setValue(0);
      setSelectedTool(null);
      setInputValue('');
      setIsScanning(false);
    }
  }, [visible]);

  const handleRun = () => {
    if (!selectedTool) {
      Alert.alert('Error', 'Select a tool first.');
      return;
    }
    if (!inputValue) {
      Alert.alert('Error', 'Provide an input from your collected evidence.');
      return;
    }

    // Simulate real-world OSINT delay with a scanning animation
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      const success = onRunTool(selectedTool.id, inputValue);
      if (!success) {
        // Parent already handles the alert for failure
      }
    }, 1500);
  };

  return (
    <Modal visible={visible} transparent={true} animationType="none">
      <KeyboardAvoidingView 
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Animated.View style={[styles.modalContent, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
          <View style={styles.header}>
            <Text style={styles.title}>FORENSIC TOOLS</Text>
            <TouchableOpacity onPress={onClose}><Text style={styles.closeBtn}>X</Text></TouchableOpacity>
          </View>
          
          <ScrollView style={styles.body}>
            <Text style={styles.instruction}>Select a tool to analyze your evidence:</Text>
            <View style={styles.toolGrid}>
              {TOOLS.map((t) => (
                <TouchableOpacity 
                  key={t.id} 
                  style={[styles.toolCard, selectedTool?.id === t.id && styles.toolSelected]}
                  onPress={() => setSelectedTool(t)}
                >
                  <Text style={styles.toolIcon}>{t.icon}</Text>
                  <Text style={styles.toolName}>{t.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {selectedTool && (
              <View style={styles.inputSection}>
                <Text style={styles.inputLabel}>Target Input:</Text>
                <TextInput 
                  style={styles.inputBox}
                  placeholder="Paste collected evidence here..."
                  placeholderTextColor="#555"
                  value={inputValue}
                  onChangeText={setInputValue}
                  editable={!isScanning}
                />
                
                {collectedEvidence.length > 0 && !isScanning && (
                  <View style={styles.quickFill}>
                    <Text style={styles.quickFillLabel}>Quick Fill:</Text>
                    {collectedEvidence.map((ev, i) => (
                      <TouchableOpacity key={i} style={styles.pill} onPress={() => setInputValue(ev)}>
                        <Text style={styles.pillText}>{ev}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {isScanning ? (
                  <View style={styles.scanningWrap}>
                    <ActivityIndicator size="large" color="#00FFFF" />
                    <Text style={styles.scanningText}>Querying global databases...</Text>
                  </View>
                ) : (
                  <TouchableOpacity style={styles.runBtn} onPress={handleRun}>
                    <Text style={styles.runBtnText}>[ EXECUTE QUERY ]</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '90%', height: '80%', backgroundColor: '#0A0A0A', borderWidth: 2, borderColor: '#00FFFF', borderRadius: 15, shadowColor: '#00FFFF', shadowOpacity: 0.5, shadowRadius: 20, elevation: 15 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: '#333' },
  title: { color: '#00FFFF', fontSize: 20, fontFamily: 'monospace', fontWeight: 'bold' },
  closeBtn: { color: '#FF0000', fontSize: 20, fontWeight: 'bold' },
  body: { padding: 20 },
  instruction: { color: '#888', marginBottom: 15, fontFamily: 'monospace' },
  toolGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  toolCard: { width: '48%', backgroundColor: '#1A1A1A', padding: 15, marginBottom: 10, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  toolSelected: { borderColor: '#00FF00', backgroundColor: 'rgba(0, 255, 0, 0.1)' },
  toolIcon: { fontSize: 30, marginBottom: 5 },
  toolName: { color: '#FFF', fontFamily: 'monospace', fontSize: 12, textAlign: 'center' },
  inputSection: { marginTop: 30, backgroundColor: 'rgba(0, 255, 255, 0.05)', padding: 15, borderRadius: 8, borderWidth: 1, borderColor: '#00FFFF' },
  inputLabel: { color: '#00FFFF', fontFamily: 'monospace', marginBottom: 10 },
  inputBox: { backgroundColor: '#000', color: '#00FF00', borderColor: '#333', borderWidth: 1, padding: 12, fontFamily: 'monospace', borderRadius: 4 },
  quickFill: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 15, alignItems: 'center' },
  quickFillLabel: { color: '#888', fontSize: 12, marginRight: 10, fontFamily: 'monospace' },
  pill: { backgroundColor: '#111', borderColor: '#00FF00', borderWidth: 1, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, marginRight: 5, marginBottom: 5 },
  pillText: { color: '#00FF00', fontSize: 10, fontFamily: 'monospace' },
  runBtn: { backgroundColor: '#00FFFF', padding: 15, alignItems: 'center', marginTop: 25, borderRadius: 4 },
  runBtnText: { color: '#000', fontWeight: 'bold', fontFamily: 'monospace', fontSize: 16 },
  scanningWrap: { alignItems: 'center', marginTop: 25, padding: 10 },
  scanningText: { color: '#00FFFF', marginTop: 15, fontFamily: 'monospace', fontSize: 12 },
});
