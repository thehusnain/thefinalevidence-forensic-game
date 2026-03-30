import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Modal, Animated, Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');

/**
 * GameAlert — Beautiful in-game popup replacing default Alert.alert()
 * 
 * Props:
 *   visible:   boolean
 *   type:      'success' | 'info' | 'error' | 'copy'
 *   title:     string
 *   message:   string
 *   onClose:   () => void
 *   btnLabel:  string (optional, default: 'OK')
 */
export default function GameAlert({ visible, type = 'success', title, message, onClose, btnLabel = 'OK' }) {
  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1, tension: 80, friction: 8, useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1, duration: 200, useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnim.setValue(0.7);
      opacityAnim.setValue(0);
    }
  }, [visible]);

  const config = {
    success: {
      icon: '✅',
      accent: '#00FF41',
      bg: '#0C2A1A',
      border: '#00FF41',
      label: 'STAGE COMPLETE',
    },
    info: {
      icon: '🔍',
      accent: '#38BDF8',
      bg: '#0C1A2E',
      border: '#38BDF8',
      label: 'EVIDENCE COLLECTED',
    },
    error: {
      icon: '⚠️',
      accent: '#EF4444',
      bg: '#1A0A0A',
      border: '#EF4444',
      label: 'ANALYSIS FAILED',
    },
    copy: {
      icon: '📋',
      accent: '#A78BFA',
      bg: '#1A0A2E',
      border: '#A78BFA',
      label: 'COPIED',
    },
  }[type] || {};

  if (!visible) return null;

  return (
    <Modal transparent animationType="none" visible={visible} onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Animated.View
          style={[
            styles.card,
            {
              borderColor: config.border,
              backgroundColor: '#0A1628',
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
            },
          ]}
        >
          {/* Top accent bar */}
          <View style={[styles.accentBar, { backgroundColor: config.accent }]} />

          {/* Icon + header tag */}
          <View style={styles.iconRow}>
            <Text style={styles.icon}>{config.icon}</Text>
            <View style={[styles.labelBadge, { backgroundColor: config.bg, borderColor: config.border }]}>
              <Text style={[styles.labelText, { color: config.accent }]}>{config.label}</Text>
            </View>
          </View>

          {/* Title */}
          {!!title && (
            <Text style={[styles.title, { color: config.accent }]}>{title}</Text>
          )}

          {/* Divider */}
          <View style={[styles.divider, { backgroundColor: config.border + '44' }]} />

          {/* Message */}
          {!!message && (
            <Text style={styles.message}>{message}</Text>
          )}

          {/* Button */}
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: config.bg, borderColor: config.accent }]}
            onPress={onClose}
            activeOpacity={0.8}
          >
            <Text style={[styles.btnText, { color: config.accent }]}>
              {btnLabel}
            </Text>
          </TouchableOpacity>

          {/* Bottom scan-line decoration */}
          <View style={[styles.scanDot, { backgroundColor: config.accent }]} />
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#38BDF8',
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 20,
  },
  accentBar: {
    height: 3,
    width: '100%',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 20,
    paddingBottom: 12,
  },
  icon: { fontSize: 36 },
  labelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  labelText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    fontFamily: 'monospace',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    paddingBottom: 12,
    fontFamily: 'monospace',
    lineHeight: 28,
  },
  divider: {
    height: 1,
    marginHorizontal: 20,
    marginBottom: 14,
  },
  message: {
    color: '#CBD5E1',
    fontSize: 14,
    lineHeight: 22,
    paddingHorizontal: 20,
    paddingBottom: 20,
    fontFamily: 'monospace',
  },
  btn: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 10,
    borderWidth: 1,
    padding: 14,
    alignItems: 'center',
  },
  btnText: {
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 2,
    fontFamily: 'monospace',
  },
  scanDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 14,
    opacity: 0.5,
  },
});
