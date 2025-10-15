import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Button, Card, ProgressBar } from 'react-native-paper';
import Avatar from '../components/Avatar';
import { useGame } from '../game/GameContext';

const HomeScreen = ({ navigation }) => {
  const { player, getXPForLevel } = useGame();

  const xpNeeded = getXPForLevel(player.level);
  const xpProgress = player.xp / xpNeeded;
  const healthProgress = player.health / player.maxHealth;

  return (
    <ScrollView style={styles.container}>
      {/* Header with Avatar */}
      <View style={styles.header}>
        <Avatar
          size={180}
          {...player.avatar}
          level={player.level}
        />
      </View>

      {/* Stats Card */}
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.levelText}>Level {player.level} Hacker</Text>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Health</Text>
            <Text style={styles.statValue}>{player.health}/{player.maxHealth}</Text>
          </View>
          <ProgressBar
            progress={healthProgress}
            color="#4CAF50"
            style={styles.progressBar}
          />

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Experience</Text>
            <Text style={styles.statValue}>{player.xp}/{xpNeeded}</Text>
          </View>
          <ProgressBar
            progress={xpProgress}
            color="#2196F3"
            style={styles.progressBar}
          />

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Gold</Text>
            <Text style={styles.statValue}>{player.gold}</Text>
          </View>
        </Card.Content>
      </Card>

      {/* Stats Summary */}
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Your Journey</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{player.stats.missionsCompleted}</Text>
              <Text style={styles.statText}>Missions</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{player.stats.commandsExecuted}</Text>
              <Text style={styles.statText}>Commands</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{player.stats.correctCommands}</Text>
              <Text style={styles.statText}>Correct</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>
                {player.stats.commandsExecuted > 0
                  ? Math.round((player.stats.correctCommands / player.stats.commandsExecuted) * 100)
                  : 0}%
              </Text>
              <Text style={styles.statText}>Accuracy</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('Missions')}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Start Mission
        </Button>

        <Button
          mode="outlined"
          onPress={() => navigation.navigate('Training')}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Training Mode
        </Button>

        <Button
          mode="outlined"
          onPress={() => navigation.navigate('Customize')}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Customize Avatar
        </Button>

        <Button
          mode="outlined"
          onPress={() => navigation.navigate('Reference')}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Command Reference
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e27',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#1a1f3a',
  },
  card: {
    margin: 15,
    backgroundColor: '#1a1f3a',
  },
  levelText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: 20,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 16,
    color: '#ccc',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  progressBar: {
    height: 10,
    borderRadius: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statBox: {
    width: '48%',
    padding: 15,
    backgroundColor: '#0a0e27',
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statText: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 5,
  },
  buttonContainer: {
    padding: 15,
    paddingBottom: 30,
  },
  button: {
    marginBottom: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});

export default HomeScreen;
