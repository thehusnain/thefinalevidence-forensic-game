import React, { useEffect, useState, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Animated, Image, Dimensions
} from 'react-native';
import { getCases } from '../database/db';
import { getCaseById } from '../data/casesIndex';

const { width, height } = Dimensions.get('window');

// Premium city images from Unsplash (all valid links)
const CITY_IMAGES = {
  'Karachi':      'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=400',
  'London':       'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400',
  'Dubai':        'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400',
  'Berlin':       'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400',
  'Singapore':    'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400',
  'Istanbul':     'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400',
  'Tokyo':        'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
  'Cairo':        'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=400',
  'Paris':        'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400',
  'New York':     'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=400',
  'Mumbai':       'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=400',
  'Sydney':       'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400',
  'Academyville': 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
};

const DIFFICULTY_COLORS = {
  EASY:   { bg: '#0C2A1A', border: '#10B981', text: '#10B981' },
  MEDIUM: { bg: '#1A1A0A', border: '#F59E0B', text: '#F59E0B' },
  HARD:   { bg: '#1A0A0A', border: '#EF4444', text: '#EF4444' },
  ULTRA:  { bg: '#1A0A2E', border: '#8B5CF6', text: '#8B5CF6' },
};

const CATEGORY_COLORS = {
  'Phishing Attack':       '#F59E0B',
  'Ransomware Attack':     '#EF4444',
  'Social Engineering':    '#8B5CF6',
  'Identity Theft':        '#EC4899',
  'Cryptojacking':         '#10B981',
  'Deepfake Fraud':        '#3B82F6',
  'Data Breach':           '#06B6D4',
  'Insider Threat':        '#84CC16',
  'Supply Chain Attack':   '#DC2626',
  'Evil Twin Wi-Fi Attack':'#A855F7',
  'AI Voice Scam':         '#14B8A6',
  'SIM Swap Attack':       '#F97316',
};

export default function CaseSelectScreen({ navigation }) {
  const [cases, setCases] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await getCases(); // already filtered id > 0
      setCases(data);
    };
    const unsub = navigation.addListener('focus', load);
    return unsub;
  }, [navigation]);

  const handlePress = (item) => {
    if (!item.unlocked) {
      alert('🔒 This case is locked. Complete previous cases to unlock it.');
      return;
    }
    const fullCase = getCaseById(item.id);
    if (!fullCase) {
      alert(`Case data not found for ID ${item.id}. Please restart.`);
      return;
    }
    // Always show comic intro first, then the puzzle level
    navigation.navigate('CaseIntro', { caseId: item.id, comicScenes: fullCase.comicScenes });
  };

  const renderItem = ({ item }) => {
    const fullCase = getCaseById(item.id);
    const isUnlocked = item.unlocked === 1;
    const diff = item.difficulty || 'EASY';
    const diffStyle = DIFFICULTY_COLORS[diff] || DIFFICULTY_COLORS.EASY;
    const category = fullCase?.category || 'Investigation';
    const catColor = CATEGORY_COLORS[category] || '#38BDF8';
    const cityImg = CITY_IMAGES[item.city];

    return (
      <TouchableOpacity
        style={[styles.card, !isUnlocked && styles.cardLocked]}
        onPress={() => handlePress(item)}
        activeOpacity={isUnlocked ? 0.85 : 0.6}
      >
        {/* City image */}
        {isUnlocked && cityImg ? (
          <Image source={{ uri: cityImg }} style={styles.cityImg} resizeMode="cover" />
        ) : (
          <View style={styles.cityImgPlaceholder}>
            <Text style={styles.lockIcon}>🔒</Text>
          </View>
        )}

        {/* Overlay */}
        <View style={[styles.imgOverlay, !isUnlocked && styles.imgOverlayLocked]} />

        {/* Content */}
        <View style={styles.cardContent}>
          {/* Top row */}
          <View style={styles.cardTop}>
            <View style={[styles.numBadge, { backgroundColor: isUnlocked ? catColor + '22' : '#0F172A', borderColor: catColor }]}>
              <Text style={[styles.numText, { color: isUnlocked ? catColor : '#334155' }]}>
                #{item.id.toString().padStart(2, '0')}
              </Text>
            </View>
            {isUnlocked && (
              <View style={[styles.diffBadge, { backgroundColor: diffStyle.bg, borderColor: diffStyle.border }]}>
                <Text style={[styles.diffText, { color: diffStyle.text }]}>{diff}</Text>
              </View>
            )}
          </View>

          {/* Title + city */}
          <Text style={[styles.caseTitle, !isUnlocked && styles.lockedText]} numberOfLines={2}>
            {isUnlocked ? item.title : '[ CLASSIFIED ]'}
          </Text>
          <Text style={[styles.caseCity, !isUnlocked && styles.lockedText]}>
            {isUnlocked ? `📍 ${item.city}` : '📍 ???'}
          </Text>

          {/* Category chip */}
          {isUnlocked && fullCase && (
            <View style={[styles.catChip, { backgroundColor: catColor + '22', borderColor: catColor }]}>
              <Text style={[styles.catText, { color: catColor }]}>{category.toUpperCase()}</Text>
            </View>
          )}

          {/* Stars */}
          <View style={styles.starsRow}>
            {[1, 2, 3].map(i => (
              <Text key={i} style={{ fontSize: 16, color: i <= (item.stars || 0) ? '#FCD34D' : '#1E293B' }}>★</Text>
            ))}
            {item.stars > 0 && <Text style={styles.solvedTag}>SOLVED</Text>}
          </View>

          {/* Action button */}
          {isUnlocked ? (
            <View style={styles.playBtn}>
              <Text style={styles.playText}>▶  INVESTIGATE</Text>
            </View>
          ) : (
            <View style={styles.lockedBtn}>
              <Text style={styles.lockedBtnText}>🔒  Complete previous case</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const solved = cases.filter(c => c.stars > 0).length;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>‹ HQ</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>CASE FILES</Text>
          <Text style={styles.headerSub}>{solved} / {cases.length} SOLVED</Text>
        </View>
        <View style={{ width: 50 }} />
      </View>

      {/* List */}
      <FlatList
        data={cases}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Loading cases...</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 48, paddingBottom: 12,
    backgroundColor: '#0A1628', borderBottomWidth: 1, borderBottomColor: '#1E293B',
  },
  backBtn: { padding: 8 },
  backText: { color: '#38BDF8', fontSize: 18, fontWeight: 'bold' },
  headerCenter: { alignItems: 'center' },
  headerTitle: { color: '#F8FAFC', fontSize: 18, fontWeight: 'bold', letterSpacing: 3 },
  headerSub: { color: '#475569', fontSize: 11, fontFamily: 'monospace' },
  list: { padding: 16, gap: 16 },
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 16, overflow: 'hidden',
    borderWidth: 1, borderColor: '#1E3A5F',
    shadowColor: '#38BDF8', shadowOpacity: 0.15, shadowRadius: 12, elevation: 6,
  },
  cardLocked: { borderColor: '#0F172A', opacity: 0.7 },
  cityImg: { width: '100%', height: 160 },
  cityImgPlaceholder: {
    width: '100%', height: 140,
    backgroundColor: '#0A1628', alignItems: 'center', justifyContent: 'center',
  },
  lockIcon: { fontSize: 48 },
  imgOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, height: 160,
    backgroundColor: 'rgba(2,6,23,0.45)',
  },
  imgOverlayLocked: { backgroundColor: 'rgba(2,6,23,0.75)' },
  cardContent: { padding: 16 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  numBadge: {
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 6, borderWidth: 1,
  },
  numText: { fontSize: 12, fontWeight: 'bold', fontFamily: 'monospace' },
  diffBadge: {
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 6, borderWidth: 1,
  },
  diffText: { fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  caseTitle: {
    color: '#F8FAFC', fontSize: 18,
    fontWeight: 'bold', marginBottom: 4, lineHeight: 24,
  },
  caseCity: { color: '#38BDF8', fontSize: 13, marginBottom: 10 },
  lockedText: { color: '#334155' },
  catChip: {
    alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 4, borderWidth: 1, marginBottom: 10,
  },
  catText: { fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  starsRow: { flexDirection: 'row', gap: 4, alignItems: 'center', marginBottom: 12 },
  solvedTag: {
    marginLeft: 8, color: '#10B981',
    fontSize: 10, fontWeight: 'bold', letterSpacing: 2,
  },
  playBtn: {
    backgroundColor: '#0EA5E9', borderRadius: 10,
    paddingVertical: 12, alignItems: 'center',
  },
  playText: { color: '#020617', fontWeight: 'bold', fontSize: 14, letterSpacing: 1 },
  lockedBtn: {
    backgroundColor: '#0F172A', borderRadius: 10,
    borderWidth: 1, borderColor: '#1E293B',
    paddingVertical: 12, alignItems: 'center',
  },
  lockedBtnText: { color: '#334155', fontSize: 12 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyText: { color: '#475569', fontFamily: 'monospace', fontSize: 14 },
});
