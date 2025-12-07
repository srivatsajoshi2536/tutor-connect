import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';

import AuthNavigator from './src/navigation/AuthNavigator';
import MainNavigator from './src/navigation/MainNavigator';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { FavoritesProvider } from './src/context/FavoritesContext';
import { theme } from './src/theme/theme';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { user, userData, loading } = useAuth();

  if (loading) {
    return null; // You can add a loading screen here
  }

  // Navigation logic:
  // - If user exists AND userData exists -> Profile complete -> Go to Main
  // - If user exists but userData is null -> Profile incomplete -> Stay in Auth (RoleSelection)
  // - If no user -> Not authenticated -> Stay in Auth (Login/Signup)
  const hasCompleteProfile = user && userData;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {hasCompleteProfile ? (
          <Stack.Screen name="Main" component={MainNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <FavoritesProvider>
          <AppNavigator />
          <StatusBar style="auto" />
        </FavoritesProvider>
      </AuthProvider>
    </PaperProvider>
  );
}

