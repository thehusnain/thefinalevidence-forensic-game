import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * MentorBubble
 * Displays a message from "Agent Wells" with a typewriter animation.
 * Props:
 *   message (string) - the text to animate
 *   onDone (function) - optional callback when typewriter finishes
 */
const MentorBubble = ({ message = '', onDone }) => {
  const [displayed, setDisplayed] = useState('');
  const indexRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    // Reset on new message
    setDisplayed('');
    indexRef.current = 0;

    timerRef.current = setInterval(() => {
      if (indexRef.current < message.length) {
        setDisplayed((prev) => prev + message[indexRef.current]);
        indexRef.current++;
      } else {
        clearInterval(timerRef.current);
        if (onDone) onDone();
      }
    }, 22); // 22ms per character — feels natural

    return () => clearInterval(timerRef.current);
  }, [message]);

  return (
    <View style={styles.bubble}>
      <View style={styles.header}>
        <Text style={styles.avatar}>🕵️</Text>
        <Text style={styles.name}>Agent Wells</Text>
      </View>
      <Text style={styles.message}>{displayed}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    backgroundColor: '#0C1A2E',
    borderWidth: 1,
    borderColor: '#38BDF8',
    borderRadius: 10,
    padding: 14,
    margin: 12,
    shadowColor: '#38BDF8',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    fontSize: 20,
    marginRight: 8,
  },
  name: {
    color: '#38BDF8',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  message: {
    color: '#CBD5E1',
    fontSize: 15,
    lineHeight: 22,
    fontStyle: 'italic',
  },
});

export default MentorBubble;
