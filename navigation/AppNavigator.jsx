import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../screens/SplashScreen';
import NameInputScreen from '../screens/NameInputScreen';
import IntroScreen from '../screens/IntroScreen';
import MenuScreen from '../screens/MenuScreen';
import CaseSelectScreen from '../screens/CaseSelectScreen';
import CaseIntroScreen from '../screens/CaseIntroScreen';
import InteractiveLevelScreen from '../components/InteractiveLevelScreen';
import ResultScreen from '../screens/ResultScreen';
import TutorialScreen from '../screens/TutorialScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#020617' },
        animation: 'fade_from_bottom',
      }}
    >
      {/* Boot sequence */}
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="NameInput" component={NameInputScreen} />
      <Stack.Screen name="Intro" component={IntroScreen} />

      {/* Hub */}
      <Stack.Screen name="Menu" component={MenuScreen} />

      {/* Cases */}
      <Stack.Screen name="CaseSelect" component={CaseSelectScreen} />
      <Stack.Screen name="CaseIntro" component={CaseIntroScreen} />

      {/* Puzzle engine */}
      <Stack.Screen name="LevelScreen" component={InteractiveLevelScreen} />

      {/* Post-level */}
      <Stack.Screen name="Result" component={ResultScreen} />

      {/* Reachable from Menu → HOW TO PLAY */}
      <Stack.Screen name="Tutorial" component={TutorialScreen} />
    </Stack.Navigator>
  );
}
