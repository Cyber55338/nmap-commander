import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card, Button, Chip } from 'react-native-paper';
import { useGame } from '../game/GameContext';
import { getAvailableMissions, getDifficultyColor } from '../data/missions';

const MissionsScreen = ({ navigation }) => {
  const { player, completedMissions, setCurrentMission } = useGame();
  const availableMissions = getAvailableMissions(player.level, completedMissions);

  const handleStartMission = (mission) => {
    setCurrentMission(mission);
    navigation.navigate('Terminal', { mission });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Available Missions</Text>
        <Text style={styles.subheaderText}>
          Level {player.level} - {availableMissions.length} missions available
        </Text>
      </View>

      {availableMissions.length === 0 ? (
        <Card style={styles.emptyCard}>
          <Card.Content>
            <Text style={styles.emptyText}>
              No missions available at your level!
            </Text>
            <Text style={styles.emptySubtext}>
              Complete current missions to unlock more.
            </Text>
          </Card.Content>
        </Card>
      ) : (
        availableMissions.map((mission) => (
          <Card key={mission.id} style={styles.missionCard}>
            <Card.Content>
              <View style={styles.missionHeader}>
                <Text style={styles.missionTitle}>{mission.title}</Text>
                <Chip
                  style={[
                    styles.difficultyChip,
                    { backgroundColor: getDifficultyColor(mission.difficulty) }
                  ]}
                  textStyle={styles.chipText}
                >
                  {mission.difficulty}
                </Chip>
              </View>

              <Text style={styles.missionStory}>{mission.story}</Text>

              <View style={styles.rewardsContainer}>
                <Text style={styles.rewardsTitle}>Rewards:</Text>
                <View style={styles.rewardsRow}>
                  <Text style={styles.rewardText}>+{mission.rewards.xp} XP</Text>
                  <Text style={styles.rewardText}>+{mission.rewards.gold} Gold</Text>
                  {mission.rewards.unlockItem && (
                    <Text style={styles.rewardText}>+Item</Text>
                  )}
                </View>
              </View>

              <Button
                mode="contained"
                onPress={() => handleStartMission(mission)}
                style={styles.startButton}
              >
                Start Mission
              </Button>
            </Card.Content>
          </Card>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e27',
  },
  header: {
    padding: 20,
    backgroundColor: '#1a1f3a',
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  subheaderText: {
    fontSize: 16,
    color: '#aaa',
    marginTop: 5,
  },
  missionCard: {
    margin: 15,
    marginTop: 10,
    backgroundColor: '#1a1f3a',
  },
  missionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  missionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  difficultyChip: {
    marginLeft: 10,
  },
  chipText: {
    color: '#fff',
    fontSize: 12,
  },
  missionStory: {
    fontSize: 15,
    color: '#ccc',
    lineHeight: 22,
    marginBottom: 15,
  },
  rewardsContainer: {
    backgroundColor: '#0a0e27',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  rewardsTitle: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  rewardsRow: {
    flexDirection: 'row',
    gap: 15,
  },
  rewardText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  startButton: {
    marginTop: 5,
  },
  emptyCard: {
    margin: 15,
    backgroundColor: '#1a1f3a',
  },
  emptyText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
  },
});

export default MissionsScreen;
