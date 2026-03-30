import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function ToolButton({ title, onPress, color = '#00FFFF' }) {
  return (
    <TouchableOpacity style={[styles.button, { borderColor: color, shadowColor: color }]} onPress={onPress}>
      <Text style={[styles.text, { color }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#0D0D0D',
    borderWidth: 2,
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    textTransform: 'uppercase',
  },
});
