import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

/**
 * EvidenceCard
 * Displays a single piece of evidence.
 * Props:
 *   evidence (object) - the evidence data
 *   isSelected (bool) - currently selected
 *   isRead (bool) - already opened by the player
 *   onPress (fn) - tap handler
 */
const EvidenceCard = ({ evidence, onPress, isSelected, isRead }) => {
  const typeColors = {
    EMAIL: '#F59E0B',
    URL: '#38BDF8',
    WHOIS: '#A78BFA',
    IP: '#34D399',
    SOCIAL: '#F472B6',
  };
  const typeColor = typeColors[evidence.type] || '#94A3B8';

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isSelected && styles.selectedCard,
        !isRead && styles.unreadCard,
      ]}
      onPress={() => onPress(evidence)}
      activeOpacity={0.8}
    >
      {/* Unread indicator dot */}
      {!isRead && <View style={styles.unreadDot} />}

      <View style={styles.header}>
        <View style={[styles.typePill, { backgroundColor: typeColor + '22', borderColor: typeColor }]}>
          <Text style={[styles.type, { color: typeColor }]}>{evidence.type}</Text>
        </View>
        {isRead && <Text style={styles.readBadge}>✔ READ</Text>}
      </View>
      <Text style={styles.title}>{evidence.title}</Text>
      <Text style={styles.preview} numberOfLines={1}>{evidence.preview}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E293B',
    padding: 12,
    marginVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    position: 'relative',
    overflow: 'hidden',
  },
  selectedCard: {
    borderColor: '#38BDF8',
    backgroundColor: '#0A1628',
    shadowColor: '#38BDF8',
    shadowRadius: 6,
    shadowOpacity: 0.5,
    elevation: 5,
  },
  unreadCard: {
    borderColor: '#F59E0B',
    borderStyle: 'dashed',
  },
  unreadDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F59E0B',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  typePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
  },
  type: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  readBadge: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: 'bold',
  },
  title: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  preview: {
    color: '#64748B',
    fontSize: 12,
    fontFamily: 'monospace',
  },
});

export default EvidenceCard;
