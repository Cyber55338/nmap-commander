import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { parseNmapCommand, simulateScan } from '../game/nmapEngine';

const TrainingScreen = () => {
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState([
    { type: 'info', text: '=== TRAINING MODE ===' },
    { type: 'info', text: 'Practice nmap commands without consequences.' },
    { type: 'info', text: 'No health loss, no XP gain - just pure learning!\n' },
  ]);
  const scrollViewRef = useRef();

  const handleExecute = () => {
    if (!command.trim()) return;

    setOutput(prev => [...prev, { type: 'command', text: `$ ${command}` }]);

    const parsed = parseNmapCommand(command);

    if (!parsed.valid) {
      setOutput(prev => [
        ...prev,
        { type: 'error', text: `Error: ${parsed.error}\n` },
      ]);
    } else {
      const scanOutput = simulateScan(parsed);
      setOutput(prev => [
        ...prev,
        { type: 'output', text: scanOutput + '\n' },
      ]);
    }

    setCommand('');

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleClear = () => {
    setOutput([
      { type: 'info', text: '=== TRAINING MODE ===' },
      { type: 'info', text: 'Terminal cleared.\n' },
    ]);
  };

  const getLineStyle = (type) => {
    switch (type) {
      case 'command': return styles.commandText;
      case 'output': return styles.outputText;
      case 'error': return styles.errorText;
      default: return styles.infoText;
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.infoCard}>
        <Card.Content>
          <Text style={styles.infoTitle}>Free Practice Mode</Text>
          <Text style={styles.infoText}>
            Try any nmap command! Scan any target. No penalties, just learning.
          </Text>
        </Card.Content>
      </Card>

      <ScrollView
        ref={scrollViewRef}
        style={styles.terminal}
        contentContainerStyle={styles.terminalContent}
      >
        {output.map((line, index) => (
          <Text key={index} style={getLineStyle(line.type)}>
            {line.text}
          </Text>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <View style={styles.inputRow}>
          <Text style={styles.prompt}>$</Text>
          <TextInput
            style={styles.input}
            value={command}
            onChangeText={setCommand}
            placeholder="nmap ..."
            placeholderTextColor="#666"
            autoCapitalize="none"
            autoCorrect={false}
            onSubmitEditing={handleExecute}
          />
        </View>

        <View style={styles.buttonRow}>
          <Button
            mode="contained"
            onPress={handleExecute}
            style={styles.button}
            disabled={!command.trim()}
          >
            Execute
          </Button>

          <Button
            mode="outlined"
            onPress={handleClear}
            style={styles.button}
          >
            Clear
          </Button>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e27',
  },
  infoCard: {
    margin: 10,
    backgroundColor: '#1a1f3a',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#aaa',
  },
  terminal: {
    flex: 1,
    backgroundColor: '#000',
    padding: 15,
  },
  terminalContent: {
    paddingBottom: 20,
  },
  commandText: {
    color: '#4CAF50',
    fontFamily: 'monospace',
    fontSize: 14,
    marginTop: 8,
  },
  outputText: {
    color: '#ccc',
    fontFamily: 'monospace',
    fontSize: 13,
    lineHeight: 18,
  },
  errorText: {
    color: '#F44336',
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: 'bold',
  },
  infoText: {
    color: '#2196F3',
    fontFamily: 'monospace',
    fontSize: 14,
  },
  inputContainer: {
    backgroundColor: '#1a1f3a',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  prompt: {
    color: '#4CAF50',
    fontSize: 18,
    fontFamily: 'monospace',
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontFamily: 'monospace',
    fontSize: 16,
    paddingVertical: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
  },
});

export default TrainingScreen;
