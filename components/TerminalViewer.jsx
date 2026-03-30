import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

// A component that displays a realistic terminal/log block and allows users to tap specific interactive words
export default function TerminalViewer({ 
  logContent, 
  interactiveWords = [], 
  onWordDiscovered,
  discoveredWords = []
}) {
  // Parse the log string and replace interactive words with touchable components
  const renderLogText = () => {
    // If no interactive words, just return text
    if (!interactiveWords || interactiveWords.length === 0) {
      return <Text style={styles.logText}>{logContent}</Text>;
    }

    // Split logic to detect interactive words
    // We create a regex to safely split by exactly the words we're looking for
    const regex = new RegExp('(' + interactiveWords.join('|') + ')', 'g');
    const parts = logContent.split(regex);

    return parts.map((part, index) => {
      if (interactiveWords.includes(part)) {
        const isDiscovered = discoveredWords.includes(part);
        return (
          <TouchableOpacity 
            key={index} 
            onPress={() => onWordDiscovered(part)}
            style={[styles.interactiveBox, isDiscovered && styles.discoveredBox]}
          >
            <Text style={[styles.interactiveText, isDiscovered && styles.discoveredText]}>
              {part}
            </Text>
          </TouchableOpacity>
        );
      }
      return <Text key={index} style={styles.logText}>{part}</Text>;
    });
  };

  return (
    <View style={styles.terminalContainer}>
      <View style={styles.terminalHeader}>
        <View style={styles.windowControls}>
          <View style={[styles.dot, { backgroundColor: '#FF5F56' }]} />
          <View style={[styles.dot, { backgroundColor: '#FFBD2E' }]} />
          <View style={[styles.dot, { backgroundColor: '#27C93F' }]} />
        </View>
        <Text style={styles.terminalTitle}>root@forensics-suite:~</Text>
      </View>
      <ScrollView style={styles.terminalBody}>
        {renderLogText()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  terminalContainer: {
    backgroundColor: '#0A0A0A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    marginVertical: 15,
    overflow: 'hidden',
    shadowColor: '#00FFFF',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  terminalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  windowControls: {
    flexDirection: 'row',
    marginRight: 15,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  terminalTitle: {
    color: '#888',
    fontFamily: 'monospace',
    fontSize: 12,
  },
  terminalBody: {
    padding: 15,
    maxHeight: 250,
  },
  logText: {
    color: '#00FF00',
    fontFamily: 'monospace',
    fontSize: 14,
    lineHeight: 22,
  },
  interactiveBox: {
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
    borderBottomWidth: 1,
    borderBottomColor: '#00FFFF',
    paddingHorizontal: 2,
    borderRadius: 2,
  },
  discoveredBox: {
    backgroundColor: 'rgba(0, 255, 0, 0.3)',
    borderBottomColor: '#00FF00',
  },
  interactiveText: {
    color: '#00FFFF',
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: 'bold',
  },
  discoveredText: {
    color: '#00FF00',
  },
});
