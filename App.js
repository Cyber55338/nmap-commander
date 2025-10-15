import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider, MD3DarkTheme } from 'react-native-paper';
import { GameProvider } from './src/game/GameContext';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import MissionsScreen from './src/screens/MissionsScreen';
import TerminalScreen from './src/screens/TerminalScreen';
import CustomizeScreen from './src/screens/CustomizeScreen';
import ReferenceScreen from './src/screens/ReferenceScreen';
import TrainingScreen from './src/screens/TrainingScreen';

const Stack = createNativeStackNavigator();

const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#2196F3',
    background: '#0a0e27',
    surface: '#1a1f3a',
  },
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <GameProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerStyle: {
                backgroundColor: '#1a1f3a',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          >
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: 'Nmap Commander' }}
            />
            <Stack.Screen
              name="Missions"
              component={MissionsScreen}
              options={{ title: 'Missions' }}
            />
            <Stack.Screen
              name="Terminal"
              component={TerminalScreen}
              options={{ title: 'Terminal' }}
            />
            <Stack.Screen
              name="Customize"
              component={CustomizeScreen}
              options={{ title: 'Customize Avatar' }}
            />
            <Stack.Screen
              name="Reference"
              component={ReferenceScreen}
              options={{ title: 'Command Reference' }}
            />
            <Stack.Screen
              name="Training"
              component={TrainingScreen}
              options={{ title: 'Training Mode' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </GameProvider>
    </PaperProvider>
  );
}
