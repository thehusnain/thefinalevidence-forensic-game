const fs = require('fs');
const path = require('path');

const levelTemplate = (id) => `import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { getCaseData } from '../database/db';
import ClueCard from '../components/ClueCard';
import ToolButton from '../components/ToolButton';
import SuspectCard from '../components/SuspectCard';

export default function Level${id}({ route, navigation }) {
  const { levelId } = route.params || { levelId: ${id} };
  const [clues, setClues] = useState([]);
  const [suspects, setSuspects] = useState([]);
  const [logsAnalyzed, setLogsAnalyzed] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getCaseData(levelId);
    setClues(data.clues);
    setSuspects(data.suspects);
  };

  const useLogAnalyzer = () => {
    Alert.alert('Log Analyzer', 'Scanned server logs. Expanded search criteria.');
    setLogsAnalyzed(true);
  };

  const useOSINT = () => {
    Alert.alert('OSINT Tool', 'Scanned public records. Suspect backgrounds updated.');
  };

  const useNetworkScanner = () => {
    Alert.alert('Network Scanner', 'No active rogue connections found.');
  };

  const handleSuspectSelect = (suspect) => {
    const isCorrect = suspect.is_criminal === 1;
    navigation.replace('Result', { isCorrect, suspect, levelId });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>CASE ${id} INVESTIGATION</Text>
      
      <Text style={styles.sectionTitle}>EVIDENCE & CLUES</Text>
      {clues.map(clue => (
        <ClueCard key={clue.id} text={clue.text} unlocked={clue.unlocked === 1 || logsAnalyzed} />
      ))}

      <Text style={styles.sectionTitle}>INVESTIGATION TOOLS</Text>
      <ToolButton title="Run Log Analyzer" onPress={useLogAnalyzer} color="#00FFFF" />
      <ToolButton title="Use OSINT DB" onPress={useOSINT} color="#FF00FF" />
      <ToolButton title="Network Scan" onPress={useNetworkScanner} color="#00FF00" />

      <Text style={styles.sectionTitle}>SUSPECTS (Select to Accuse)</Text>
      {suspects.map(suspect => (
        <SuspectCard key={suspect.id} suspect={suspect} onSelect={handleSuspectSelect} />
      ))}
      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D', padding: 20 },
  header: { fontSize: 26, color: '#00FFFF', fontFamily: 'monospace', textAlign: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 18, color: '#FFF', fontFamily: 'monospace', marginTop: 20, marginBottom: 10 },
});
`;

for (let i = 1; i <= 12; i++) {
  fs.writeFileSync(path.join(__dirname, 'screens', 'Level' + i + '.js'), levelTemplate(i));
  console.log('Created Level' + i + '.js');
}
