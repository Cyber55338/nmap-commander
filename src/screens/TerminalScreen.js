import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { useGame } from '../game/GameContext';
import { validateMissionCommand } from '../game/nmapEngine';

const TerminalScreen = ({ route, navigation }) => {
  const { mission } = route.params;
  const { player, completeMission, recordCommand, takeDamage, gainXP } = useGame();

  const [command, setCommand] = useState('');
  const [output, setOutput] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const scrollViewRef = useRef();

  useEffect(() => {
    // Welcome message
    setOutput([
      { type: 'info', text: '=== NMAP COMMANDER TERMINAL ===' },
      { type: 'info', text: `Mission: ${mission.title}` },
      { type: 'info', text: `Objective: ${mission.description}` },
      { type: 'hint', text: `Hint: ${mission.hint}` },
      { type: 'info', text: '\nType your nmap command below:\n' },
    ]);
  }, []);

  const handleSubmit = () => {
    if (!command.trim()) return;

    // Add command to output
    setOutput(prev => [...prev, { type: 'command', text: `$ ${command}` }]);

    // Validate command
    const result = validateMissionCommand(command, mission);

    setAttempts(prev => prev + 1);
    recordCommand(result.correct);

    if (result.correct) {
      // Success!
      setOutput(prev => [
        ...prev,
        { type: 'output', text: result.output },
        { type: 'success', text: '\n✓ ' + result.feedback },
        { type: 'success', text: `\n+${mission.rewards.xp} XP` },
        { type: 'success', text: `+${mission.rewards.gold} Gold` },
      ]);

      setTimeout(() => {
        Alert.alert(
          'Mission Complete!',
          `You earned ${mission.rewards.xp} XP and ${mission.rewards.gold} Gold!`,
          [
            {
              text: 'Continue',
              onPress: () => {
                completeMission(mission.id, mission.rewards);
                navigation.goBack();
              }
            }
          ]
        );
      }, 500);
    } else {
      // Wrong command
      const damage = 10;
      takeDamage(damage);

      setOutput(prev => [
        ...prev,
        { type: 'error', text: '✗ ' + result.feedback },
        { type: 'error', text: `\n-${damage} Health` },
        { type: 'hint', text: '\nTry again! Type "help" for guidance.\n' },
      ]);

      // Small XP for trying
      gainXP(5);
    }

    setCommand('');

    // Scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleHelp = () => {
    setOutput(prev => [
      ...prev,
      { type: 'command', text: '$ help' },
      { type: 'info', text: '\nMission Objective:' },
      { type: 'info', text: mission.description },
      { type: 'hint', text: '\nHint: ' + mission.hint },
      { type: 'info', text: '\nCommon nmap flags:' },
      { type: 'info', text: '-sT   TCP Connect scan' },
      { type: 'info', text: '-sS   SYN stealth scan' },
      { type: 'info', text: '-sV   Service version detection' },
      { type: 'info', text: '-O    OS detection' },
      { type: 'info', text: '-A    Aggressive scan' },
      { type: 'info', text: '-p    Specify ports\n' },
    ]);

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const getLineStyle = (type) => {
    switch (type) {
      case 'command': return styles.commandText;
      case 'output': return styles.outputText;
      case 'error': return styles.errorText;
      case 'success': return styles.successText;
      case 'hint': return styles.hintText;
      default: return styles.infoText;
    }
  };

  return (
    <View style={styles.container}>
      {/* Mission Info Header */}
      <Card style={styles.headerCard}>
        <Card.Content style={styles.headerContent}>
          <View style={styles.headerRow}>
            <View style={styles.missionInfo}>
              <Text style={styles.missionTitle}>{mission.title}</Text>
              <Text style={styles.attempts}>Attempts: {attempts}</Text>
            </View>
            <View style={styles.playerInfo}>
              <Text style={styles.healthText}>
                HP: {player.health}/{player.maxHealth}
              </Text>
              <Text style={styles.levelText}>Lvl {player.level}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Terminal Output */}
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

      {/* Input Area */}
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
            onSubmitEditing={handleSubmit}
          />
        </View>

        <View style={styles.buttonRow}>
          <Button
            mode="contained"
            onPress={handleSubmit}
            style={styles.submitButton}
            disabled={!command.trim()}
          >
            Execute
          </Button>

          <Button
            mode="outlined"
            onPress={handleHelp}
            style={styles.helpButton}
          >
            Help
          </Button>

          <Button
            mode="text"
            onPress={() => navigation.goBack()}
            style={styles.exitButton}
            textColor="#F44336"
          >
            Exit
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
  headerCard: {
    margin: 10,
    backgroundColor: '#1a1f3a',
  },
  headerContent: {
    paddingVertical: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  missionInfo: {
    flex: 1,
  },
  missionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  attempts: {
    fontSize: 14,
    color: '#aaa',
    marginTop: 4,
  },
  playerInfo: {
    alignItems: 'flex-end',
  },
  healthText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  levelText: {
    fontSize: 14,
    color: '#FFD700',
    marginTop: 4,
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
  successText: {
    color: '#4CAF50',
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: 'bold',
  },
  hintText: {
    color: '#FFD700',
    fontFamily: 'monospace',
    fontSize: 14,
    fontStyle: 'italic',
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
  submitButton: {
    flex: 2,
  },
  helpButton: {
    flex: 1,
  },
  exitButton: {
    flex: 1,
  },
});

export default TerminalScreen;
