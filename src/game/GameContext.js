import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

// XP calculation: exponential curve
const getXPForLevel = (level) => {
  return Math.floor(100 * Math.pow(1.5, level - 1));
};

const getMaxHealth = (level) => {
  return 100 + (level - 1) * 10;
};

export const GameProvider = ({ children }) => {
  const [player, setPlayer] = useState({
    level: 1,
    xp: 0,
    health: 100,
    maxHealth: 100,
    gold: 0,
    avatar: {
      skinTone: '#FFD1A3',
      hairStyle: 'short',
      hairColor: '#2C1810',
      outfit: 'hoodie',
      outfitColor: '#1a1a1a',
      accessory: null,
    },
    inventory: [],
    unlockedItems: ['hoodie', 'tshirt', 'short'],
    stats: {
      commandsExecuted: 0,
      missionsCompleted: 0,
      correctCommands: 0,
      incorrectCommands: 0,
    }
  });

  const [currentMission, setCurrentMission] = useState(null);
  const [completedMissions, setCompletedMissions] = useState([]);

  // Load saved game on mount
  useEffect(() => {
    loadGame();
  }, []);

  // Save game whenever player state changes
  useEffect(() => {
    saveGame();
  }, [player, completedMissions]);

  const loadGame = async () => {
    try {
      const savedPlayer = await AsyncStorage.getItem('player');
      const savedMissions = await AsyncStorage.getItem('completedMissions');

      if (savedPlayer) {
        setPlayer(JSON.parse(savedPlayer));
      }
      if (savedMissions) {
        setCompletedMissions(JSON.parse(savedMissions));
      }
    } catch (error) {
      console.error('Error loading game:', error);
    }
  };

  const saveGame = async () => {
    try {
      await AsyncStorage.setItem('player', JSON.stringify(player));
      await AsyncStorage.setItem('completedMissions', JSON.stringify(completedMissions));
    } catch (error) {
      console.error('Error saving game:', error);
    }
  };

  const resetGame = async () => {
    try {
      await AsyncStorage.clear();
      setPlayer({
        level: 1,
        xp: 0,
        health: 100,
        maxHealth: 100,
        gold: 0,
        avatar: {
          skinTone: '#FFD1A3',
          hairStyle: 'short',
          hairColor: '#2C1810',
          outfit: 'hoodie',
          outfitColor: '#1a1a1a',
          accessory: null,
        },
        inventory: [],
        unlockedItems: ['hoodie', 'tshirt', 'short'],
        stats: {
          commandsExecuted: 0,
          missionsCompleted: 0,
          correctCommands: 0,
          incorrectCommands: 0,
        }
      });
      setCompletedMissions([]);
      setCurrentMission(null);
    } catch (error) {
      console.error('Error resetting game:', error);
    }
  };

  const gainXP = (amount) => {
    setPlayer(prev => {
      const newXP = prev.xp + amount;
      const xpNeeded = getXPForLevel(prev.level);

      if (newXP >= xpNeeded) {
        // Level up!
        const newLevel = prev.level + 1;
        const newMaxHealth = getMaxHealth(newLevel);

        return {
          ...prev,
          level: newLevel,
          xp: newXP - xpNeeded,
          health: newMaxHealth, // Restore health on level up
          maxHealth: newMaxHealth,
        };
      }

      return { ...prev, xp: newXP };
    });
  };

  const takeDamage = (amount) => {
    setPlayer(prev => ({
      ...prev,
      health: Math.max(0, prev.health - amount)
    }));
  };

  const heal = (amount) => {
    setPlayer(prev => ({
      ...prev,
      health: Math.min(prev.maxHealth, prev.health + amount)
    }));
  };

  const addGold = (amount) => {
    setPlayer(prev => ({
      ...prev,
      gold: prev.gold + amount
    }));
  };

  const updateAvatar = (updates) => {
    setPlayer(prev => ({
      ...prev,
      avatar: { ...prev.avatar, ...updates }
    }));
  };

  const unlockItem = (itemId) => {
    setPlayer(prev => {
      if (prev.unlockedItems.includes(itemId)) {
        return prev;
      }
      return {
        ...prev,
        unlockedItems: [...prev.unlockedItems, itemId]
      };
    });
  };

  const addToInventory = (item) => {
    setPlayer(prev => ({
      ...prev,
      inventory: [...prev.inventory, item]
    }));
  };

  const updateStats = (statUpdates) => {
    setPlayer(prev => ({
      ...prev,
      stats: { ...prev.stats, ...statUpdates }
    }));
  };

  const completeMission = (missionId, rewards) => {
    setCompletedMissions(prev => [...prev, missionId]);

    // Apply rewards
    if (rewards.xp) gainXP(rewards.xp);
    if (rewards.gold) addGold(rewards.gold);
    if (rewards.unlockItem) unlockItem(rewards.unlockItem);
    if (rewards.heal) heal(rewards.heal);

    updateStats({
      missionsCompleted: player.stats.missionsCompleted + 1
    });
  };

  const recordCommand = (isCorrect) => {
    updateStats({
      commandsExecuted: player.stats.commandsExecuted + 1,
      correctCommands: isCorrect ? player.stats.correctCommands + 1 : player.stats.correctCommands,
      incorrectCommands: !isCorrect ? player.stats.incorrectCommands + 1 : player.stats.incorrectCommands,
    });
  };

  return (
    <GameContext.Provider value={{
      player,
      currentMission,
      completedMissions,
      setCurrentMission,
      gainXP,
      takeDamage,
      heal,
      addGold,
      updateAvatar,
      unlockItem,
      addToInventory,
      completeMission,
      recordCommand,
      resetGame,
      getXPForLevel,
    }}>
      {children}
    </GameContext.Provider>
  );
};
