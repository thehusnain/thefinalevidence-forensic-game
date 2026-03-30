import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, Image } from 'react-native';

export default function SuspectCard({ suspect, onSelect }) {
  // Use provided avatar or fallback to a default silhouette
  const avatarUri = suspect.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80';

  return (
    <TouchableOpacity style={styles.card} onPress={() => onSelect(suspect)}>
      <Image source={{ uri: avatarUri }} style={styles.avatar} />
      
      <View style={styles.info}>
        <View style={styles.headerRow}>
          <Text style={styles.name}>{suspect.name}</Text>
          <Text style={styles.idTag}>ID: {suspect.id}</Text>
        </View>
        <Text style={styles.bio} numberOfLines={2}>{suspect.bio}</Text>
        <Text style={styles.hintText}>TAP TO ACCUSE</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    borderColor: '#38BDF8',
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#38BDF8',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#38BDF8',
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  name: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  idTag: {
    color: '#0EA5E9',
    fontSize: 10,
    fontFamily: 'monospace',
    fontWeight: 'bold',
  },
  bio: {
    color: '#94A3B8',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 6,
  },
  hintText: {
    color: '#10B981',
    fontSize: 10,
    fontFamily: 'monospace',
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
});
