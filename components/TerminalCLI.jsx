import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, ScrollView,
  TouchableOpacity
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import GameAlert from './GameAlert';

/**
 * TerminalCLI — Interactive hacker terminal
 * - ls: list files
 * - cat <filename>: read file → highlighted clues appear
 * - clear: clear screen
 * - Tap highlighted words to collect as evidence
 * - Long-press any terminal line to copy it
 */
export default function TerminalCLI({
  fileSystem = [],
  interactiveWords = [],
  onWordDiscovered,
  discoveredWords = [],
}) {
  const BOOT_LINES = [
    { id: 'b0', type: 'system', text: 'ForensicsOS v2.0 — CCU Field Terminal' },
    { id: 'b1', type: 'system', text: 'Type  ls  to list files.' },
    { id: 'b2', type: 'system', text: 'Type  cat <filename>  to read a file.' },
    { id: 'b3', type: 'system', text: 'Tap glowing words to collect evidence.' },
    { id: 'b4', type: 'output', text: '─────────────────────────────────────────' },
  ];

  const [copyAlert, setCopyAlert] = useState(false);
  const [copiedText, setCopiedText] = useState('');
  const [history, setHistory] = useState(BOOT_LINES);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);
  const lineId = useRef(100);

  const nextId = () => { lineId.current += 1; return lineId.current; };

  const addLine = (type, text) => {
    setHistory(prev => [...prev, { id: nextId(), type, text: String(text || '') }]);
  };

  const handleCommand = () => {
    const cmd = input.trim();
    if (!cmd) return;
    addLine('input', '$ ' + cmd);
    setInput('');

    const parts = cmd.split(' ');
    const root = parts[0].toLowerCase();

    if (root === 'ls') {
      if (fileSystem.length === 0) {
        addLine('output', 'drwxr-xr-x   /var/logs  (empty)');
      } else {
        fileSystem.forEach(f => addLine('output', `-rw-r--r--   ${f.name}`));
      }
    } else if (root === 'cat') {
      const filename = parts.slice(1).join(' ');
      if (!filename) {
        addLine('error', 'cat: missing operand. Usage: cat <filename>');
        return;
      }
      const file = fileSystem.find(f => f.name === filename);
      if (file) {
        // Split content by newline, add each line separately so highlighting works per-line
        const lines = (file.content || '').split('\\n');
        lines.forEach(l => addLine('log', l));
      } else {
        addLine('error', `cat: ${filename}: No such file or directory`);
      }
    } else if (root === 'clear') {
      setHistory(BOOT_LINES);
    } else if (root === 'help') {
      addLine('system', 'Commands: ls | cat <file> | clear | help');
    } else if (root === 'pwd') {
      addLine('output', '/var/logs/case');
    } else if (root === 'whoami') {
      addLine('output', 'detective@ccu-terminal');
    } else {
      addLine('error', `bash: ${root}: command not found`);
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [history]);

  // Renders a log line with interactive (tappable) highlighted words
  const renderLogLine = (line) => {
    const text = line.text || '';
    if (!interactiveWords || interactiveWords.length === 0) {
      return (
        <TouchableOpacity key={line.id} onLongPress={() => copyText(text)} activeOpacity={0.7}>
          <Text selectable style={styles.logText}>{text}</Text>
        </TouchableOpacity>
      );
    }

    // Build regex to split on interactive words
    const escaped = interactiveWords.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'g');
    const parts = text.split(regex);

    return (
      <TouchableOpacity key={line.id} onLongPress={() => copyText(text)} activeOpacity={0.7}>
        <Text selectable style={styles.logText}>
          {parts.map((part, i) => {
            if (interactiveWords.includes(part)) {
              const done = discoveredWords.includes(part);
              return (
                <Text
                  key={i}
                  onPress={() => onWordDiscovered && onWordDiscovered(part)}
                  style={done ? styles.discoveredWord : styles.highlight}
                >
                  {part}
                </Text>
              );
            }
            return <Text key={i}>{part}</Text>;
          })}
        </Text>
      </TouchableOpacity>
    );
  };

  const copyText = async (text) => {
    await Clipboard.setStringAsync(text);
    const preview = text.length > 40 ? text.substring(0, 40) + '...' : text;
    setCopiedText(preview);
    setCopyAlert(true);
  };

  const getLineStyle = (type) => {
    switch (type) {
      case 'input':  return styles.inputLine;
      case 'error':  return styles.errorLine;
      case 'system': return styles.systemLine;
      case 'log':    return styles.logText;
      default:       return styles.outputLine;
    }
  };

  return (
    <View style={styles.container}>
      <GameAlert
        visible={copyAlert}
        type="copy"
        title="COPIED TO CLIPBOARD"
        message={`"${copiedText}"`}
        onClose={() => setCopyAlert(false)}
        btnLabel="OK"
      />
      {/* Terminal title bar */}
      <View style={styles.titleBar}>
        <View style={styles.dots}>
          <View style={[styles.dot, { backgroundColor: '#FF5F56' }]} />
          <View style={[styles.dot, { backgroundColor: '#FFBD2E' }]} />
          <View style={[styles.dot, { backgroundColor: '#27C93F' }]} />
        </View>
        <Text style={styles.titleText}>bash — detective@ccu:~</Text>
      </View>

      {/* Output area */}
      <ScrollView
        ref={scrollRef}
        style={styles.output}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="always"
      >
        {history.map(line =>
          line.type === 'log'
            ? renderLogLine(line)
            : (
              <TouchableOpacity key={line.id} onLongPress={() => copyText(line.text)} activeOpacity={0.7}>
                <Text selectable style={getLineStyle(line.type)}>{line.text}</Text>
              </TouchableOpacity>
            )
        )}
        {/* Blinking cursor placeholder */}
        <Text style={styles.cursor}>▌</Text>
      </ScrollView>

      {/* Input row */}
      <View style={styles.inputRow}>
        <Text style={styles.prompt}>{'$'}</Text>
        <TextInput
          style={styles.textInput}
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleCommand}
          placeholder="type command..."
          placeholderTextColor="#1E3A5F"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="ascii-capable"
          returnKeyType="done"
          blurOnSubmit={false}
        />
        <TouchableOpacity style={styles.enterBtn} onPress={handleCommand}>
          <Text style={styles.enterText}>ENTER</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1E3A5F',
    overflow: 'hidden',
    minHeight: 280,
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  dots: { flexDirection: 'row', gap: 6, marginRight: 12 },
  dot: { width: 11, height: 11, borderRadius: 6 },
  titleText: { color: '#475569', fontFamily: 'monospace', fontSize: 12 },
  output: {
    flex: 1,
    padding: 12,
  },
  inputLine:  { color: '#38BDF8',  fontFamily: 'monospace', fontSize: 13, lineHeight: 22, marginBottom: 2 },
  outputLine: { color: '#94A3B8',  fontFamily: 'monospace', fontSize: 13, lineHeight: 22, marginBottom: 2 },
  systemLine: { color: '#7C3AED',  fontFamily: 'monospace', fontSize: 13, lineHeight: 22, marginBottom: 2 },
  errorLine:  { color: '#EF4444',  fontFamily: 'monospace', fontSize: 13, lineHeight: 22, marginBottom: 2 },
  logText:    { color: '#00FF41',  fontFamily: 'monospace', fontSize: 13, lineHeight: 22, marginBottom: 2 },
  highlight: {
    backgroundColor: 'rgba(56,189,248,0.22)',
    color: '#38BDF8',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  discoveredWord: {
    color: '#00FF41',
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
  cursor: { color: '#38BDF8', fontSize: 14, opacity: 0.7 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
    backgroundColor: '#0A0A0A',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  prompt: { color: '#00FF41', fontFamily: 'monospace', fontSize: 16, marginRight: 6 },
  textInput: {
    flex: 1,
    color: '#00FF41',
    fontFamily: 'monospace',
    fontSize: 14,
    height: 40,
    paddingVertical: 0,
  },
  enterBtn: {
    backgroundColor: '#0C2A1A',
    borderWidth: 1,
    borderColor: '#00FF41',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginLeft: 6,
  },
  enterText: { color: '#00FF41', fontFamily: 'monospace', fontSize: 12, fontWeight: 'bold' },
});
