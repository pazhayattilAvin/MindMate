import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MoodTrackerScreen from './screens/MoodTrackerScreen';
import BreathingScreen from './screens/BreathingScreen';
import JournalScreen from './screens/JournalScreen';
import PinLockScreen from './screens/PinLockScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="PinLock">
        <Stack.Screen name="PinLock" component={PinLockScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MoodTracker" component={MoodTrackerScreen} options={{ title: 'MindMate - Mood Tracker' }} />
        <Stack.Screen name="Breathing" component={BreathingScreen} />
        <Stack.Screen name="Journal" component={JournalScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
