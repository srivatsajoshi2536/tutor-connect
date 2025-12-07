import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import { Text, Surface, List, Divider, Button } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { DEMO_MODE } from '../config/demoMode';
import { colors } from '../theme/theme';

export default function SettingsScreen() {
  const { user, userData, signOut } = useAuth();
  const { clearFavorites, clearRecent, favorites } = useFavorites();

  const handleClearFavorites = () => {
    Alert.alert(
      'Clear Favorites',
      'Are you sure you want to remove all favorite tutors?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: clearFavorites,
        },
      ]
    );
  };

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: signOut,
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.primary, colors.secondary]}
        style={styles.header}
      >
        <Text variant="headlineMedium" style={styles.headerTitle}>
          Settings
        </Text>
        {DEMO_MODE && (
          <View style={styles.demoBadge}>
            <Text variant="bodySmall" style={styles.demoText}>
              🎮 Demo Mode Active
            </Text>
          </View>
        )}
      </LinearGradient>

      <ScrollView style={styles.content}>
        <Surface style={styles.surface} elevation={2}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Account
          </Text>
          <Divider style={styles.divider} />
          <List.Item
            title="Name"
            description={userData?.name || 'Not set'}
            left={(props) => <List.Icon {...props} icon="account" />}
          />
          <List.Item
            title="Email"
            description={user?.email || 'Not set'}
            left={(props) => <List.Icon {...props} icon="email" />}
          />
          <List.Item
            title="Role"
            description={userData?.role === 'student' ? 'Student' : 'Tutor'}
            left={(props) => <List.Icon {...props} icon="account-circle" />}
          />
        </Surface>

        <Surface style={styles.surface} elevation={2}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Data Management
          </Text>
          <Divider style={styles.divider} />
          <List.Item
            title="Clear Favorites"
            description={`Remove all ${favorites.length} favorite tutors`}
            left={(props) => <List.Icon {...props} icon="heart-off" />}
            onPress={handleClearFavorites}
            disabled={favorites.length === 0}
          />
          <List.Item
            title="Clear Recent History"
            description="Remove recently viewed tutors"
            left={(props) => <List.Icon {...props} icon="history" />}
            onPress={clearRecent}
          />
        </Surface>

        <Surface style={styles.surface} elevation={2}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            About
          </Text>
          <Divider style={styles.divider} />
          <List.Item
            title="App Version"
            description="1.0.0"
            left={(props) => <List.Icon {...props} icon="information" />}
          />
          <List.Item
            title="About TutorConnect"
            description="Connect students with tutors"
            left={(props) => <List.Icon {...props} icon="school" />}
          />
        </Surface>

        <Button
          mode="outlined"
          onPress={handleSignOut}
          style={styles.signOutButton}
          textColor={colors.error}
          icon="logout"
        >
          Sign Out
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  demoBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  demoText: {
    color: '#fff',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  surface: {
    margin: 16,
    marginBottom: 0,
    padding: 8,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontWeight: 'bold',
    margin: 16,
    marginBottom: 8,
    color: colors.text,
  },
  divider: {
    marginHorizontal: 16,
    marginBottom: 8,
  },
  signOutButton: {
    margin: 16,
    marginTop: 8,
    marginBottom: 32,
    borderColor: colors.error,
  },
});

