import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ClueCard({ text, unlocked }) {
  if (!unlocked) return null;
  return (
    <View style={styles.card}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1A1A1A',
    borderColor: '#00FFFF',
    borderWidth: 1,
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    shadowColor: '#00FFFF',
    shadowOpacity: 0.8,
    shadowRadius: 5,
    elevation: 5,
  },
  text: {
    color: '#00FFFF',
    fontSize: 16,
    fontFamily: 'monospace',
  },
});
