import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, RadioButton, Divider } from 'react-native-paper';
import Avatar from '../components/Avatar';
import { useGame } from '../game/GameContext';

const CustomizeScreen = ({ navigation }) => {
  const { player, updateAvatar, unlockItem } = useGame();
  const [tempAvatar, setTempAvatar] = useState({ ...player.avatar });

  const hairStyles = ['short', 'long', 'mohawk'];
  const outfits = ['hoodie', 'tshirt', 'jacket'];
  const accessories = [null, 'glasses', 'headphones', 'cap'];

  const isUnlocked = (item) => {
    return player.unlockedItems.includes(item) || item === null;
  };

  const handleSave = () => {
    updateAvatar(tempAvatar);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.previewContainer}>
        <Avatar size={200} {...tempAvatar} level={player.level} />
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Hair Style</Text>
          <RadioButton.Group
            value={tempAvatar.hairStyle}
            onValueChange={(value) => setTempAvatar({ ...tempAvatar, hairStyle: value })}
          >
            {hairStyles.map(style => (
              <View key={style} style={styles.option}>
                <RadioButton.Item
                  label={style.charAt(0).toUpperCase() + style.slice(1) + (isUnlocked(style) ? '' : ' 🔒')}
                  value={style}
                  disabled={!isUnlocked(style)}
                  labelStyle={styles.optionLabel}
                  color="#2196F3"
                />
              </View>
            ))}
          </RadioButton.Group>

          <Divider style={styles.divider} />

          <Text style={styles.sectionTitle}>Outfit</Text>
          <RadioButton.Group
            value={tempAvatar.outfit}
            onValueChange={(value) => setTempAvatar({ ...tempAvatar, outfit: value })}
          >
            {outfits.map(outfit => (
              <View key={outfit} style={styles.option}>
                <RadioButton.Item
                  label={outfit.charAt(0).toUpperCase() + outfit.slice(1) + (isUnlocked(outfit) ? '' : ' 🔒')}
                  value={outfit}
                  disabled={!isUnlocked(outfit)}
                  labelStyle={styles.optionLabel}
                  color="#2196F3"
                />
              </View>
            ))}
          </RadioButton.Group>

          <Divider style={styles.divider} />

          <Text style={styles.sectionTitle}>Accessory</Text>
          <RadioButton.Group
            value={tempAvatar.accessory}
            onValueChange={(value) => setTempAvatar({ ...tempAvatar, accessory: value })}
          >
            {accessories.map(accessory => (
              <View key={accessory || 'none'} style={styles.option}>
                <RadioButton.Item
                  label={(accessory ? accessory.charAt(0).toUpperCase() + accessory.slice(1) : 'None') + (isUnlocked(accessory) ? '' : ' 🔒')}
                  value={accessory}
                  disabled={!isUnlocked(accessory)}
                  labelStyle={styles.optionLabel}
                  color="#2196F3"
                />
              </View>
            ))}
          </RadioButton.Group>
        </Card.Content>
      </Card>

      <View style={styles.buttonContainer}>
        <Button mode="contained" onPress={handleSave} style={styles.button}>
          Save Changes
        </Button>
        <Button mode="outlined" onPress={() => navigation.goBack()} style={styles.button}>
          Cancel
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
  previewContainer: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#1a1f3a',
  },
  card: {
    margin: 15,
    backgroundColor: '#1a1f3a',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
    marginBottom: 10,
  },
  option: {
    backgroundColor: '#0a0e27',
    marginVertical: 3,
    borderRadius: 8,
  },
  optionLabel: {
    color: '#fff',
  },
  divider: {
    marginVertical: 15,
    backgroundColor: '#333',
  },
  buttonContainer: {
    padding: 15,
    paddingBottom: 30,
  },
  button: {
    marginBottom: 10,
  },
});

export default CustomizeScreen;
