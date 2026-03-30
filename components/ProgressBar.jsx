import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useEffect, useRef } from 'react';

/**
 * ProgressBar
 * Displays the investigation completion percentage with animated fill.
 * Props:
 *   progress (0–100) - current completion level
 */
const ProgressBar = ({ progress = 0 }) => {
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: progress,
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const widthInterpolated = widthAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  // Color shifts from gray → amber → green based on progress
  const getBarColor = () => {
    if (progress >= 75) return '#10B981'; // Green: ready to arrest
    if (progress >= 40) return '#F59E0B'; // Amber: investigating
    return '#38BDF8'; // Blue: just started
  };

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>INVESTIGATION PROGRESS</Text>
        <Text style={[styles.percent, { color: getBarColor() }]}>{Math.round(progress)}%</Text>
      </View>
      <View style={styles.track}>
        <Animated.View
          style={[styles.fill, { width: widthInterpolated, backgroundColor: getBarColor() }]}
        />
      </View>
      {progress >= 75 && (
        <Text style={styles.readyText}>✔ Sufficient evidence gathered — suspects unlocked</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#0F172A',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    color: '#64748B',
    fontSize: 11,
    letterSpacing: 1,
    fontWeight: 'bold',
  },
  percent: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  track: {
    height: 6,
    backgroundColor: '#1E293B',
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
  },
  readyText: {
    color: '#10B981',
    fontSize: 11,
    marginTop: 5,
    fontStyle: 'italic',
  },
});

export default ProgressBar;
