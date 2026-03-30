import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function LevelCard({ level, onPress }) {
  const isUnlocked = level.unlocked === 1;
  return (
    <TouchableOpacity
      style={[styles.card, !isUnlocked && styles.lockedCard]}
      onPress={isUnlocked ? onPress : null}
      disabled={!isUnlocked}
    >
      <Text style={[styles.title, !isUnlocked && styles.lockedText]}>
        {level.title}
      </Text>
      <Text style={[styles.difficulty, !isUnlocked && styles.lockedText]}>
        {level.difficulty}
      </Text>
      {!isUnlocked && <Text style={styles.lockIcon}>🔒 Lcked</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#111',
    borderColor: '#00FF00',
    borderWidth: 1,
    padding: 20,
    marginVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: '45%',
    shadowColor: '#00FF00',
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  lockedCard: {
    borderColor: '#555',
    shadowOpacity: 0,
  },
  title: {
    color: '#00FF00',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  difficulty: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 5,
  },
  lockedText: {
    color: '#555',
  },
  lockIcon: {
    color: '#555',
    marginTop: 10,
    fontSize: 16,
  },
});
