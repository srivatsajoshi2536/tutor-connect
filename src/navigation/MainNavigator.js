import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/theme';

// Student Screens
import StudentHomeScreen from '../screens/student/StudentHomeScreen';
import StudentProfileScreen from '../screens/student/StudentProfileScreen';
import TutorDetailScreen from '../screens/student/TutorDetailScreen';
import BrowseTutorsScreen from '../screens/student/BrowseTutorsScreen';
import FavoritesScreen from '../screens/student/FavoritesScreen';
import SettingsScreen from '../screens/SettingsScreen';

// Tutor Screens
import TutorHomeScreen from '../screens/tutor/TutorHomeScreen';
import TutorProfileScreen from '../screens/tutor/TutorProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function StudentTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: colors.borderWidth,
          borderTopColor: colors.border,
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontWeight: '900',
          letterSpacing: 1,
          fontSize: 11,
        },
        headerStyle: {
          backgroundColor: colors.primary,
          borderBottomWidth: colors.borderWidth,
          borderBottomColor: colors.border,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: '900',
          letterSpacing: 2,
          fontSize: 20,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={StudentHomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Browse"
        component={BrowseTutorsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={StudentProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function TutorTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: colors.borderWidth,
          borderTopColor: colors.border,
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontWeight: '900',
          letterSpacing: 1,
          fontSize: 11,
        },
        headerStyle: {
          backgroundColor: colors.primary,
          borderBottomWidth: colors.borderWidth,
          borderBottomColor: colors.border,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: '900',
          letterSpacing: 2,
          fontSize: 20,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={TutorHomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={TutorProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function MainNavigator() {
  const { userData } = useAuth();
  const isStudent = userData?.role === 'student';

  return (
    <Stack.Navigator>
      {isStudent ? (
        <>
          <Stack.Screen
            name="StudentMain"
            component={StudentTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="TutorDetail"
            component={TutorDetailScreen}
            options={{
              title: 'TUTOR DETAILS',
              headerStyle: { 
                backgroundColor: colors.primary,
                borderBottomWidth: colors.borderWidth,
                borderBottomColor: colors.border,
              },
              headerTintColor: colors.text,
              headerTitleStyle: {
                fontWeight: '900',
                letterSpacing: 2,
              },
            }}
          />
          <Stack.Screen
            name="Favorites"
            component={FavoritesScreen}
            options={{
              title: 'FAVORITE TUTORS',
              headerStyle: { 
                backgroundColor: colors.primary,
                borderBottomWidth: colors.borderWidth,
                borderBottomColor: colors.border,
              },
              headerTintColor: colors.text,
              headerTitleStyle: {
                fontWeight: '900',
                letterSpacing: 2,
              },
            }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="TutorMain"
            component={TutorTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              title: 'SETTINGS',
              headerStyle: { 
                backgroundColor: colors.primary,
                borderBottomWidth: colors.borderWidth,
                borderBottomColor: colors.border,
              },
              headerTintColor: colors.text,
              headerTitleStyle: {
                fontWeight: '900',
                letterSpacing: 2,
              },
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

