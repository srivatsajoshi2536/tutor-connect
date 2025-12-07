import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Text, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';
import { DEMO_MODE } from '../../config/demoMode';
import { colors } from '../../theme/theme';

export default function RoleSelectionScreen({ route, navigation }) {
  const { demoSignup, demoLogin, isDemoMode, refreshUserData } = useAuth();
  const { name, email, password } = route.params || {};
  const [selectedRole, setSelectedRole] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRoleSelection = async () => {
    if (!selectedRole) {
      Alert.alert('Error', 'Please select a role');
      return;
    }

    setLoading(true);
    try {
      if (isDemoMode || DEMO_MODE) {
        // Demo mode: Use mock authentication
        if (password) {
          // Coming from signup
          await demoSignup(name, email, password, selectedRole);
        } else {
          // Coming from login
          await demoLogin(email, password, selectedRole);
        }
        // Navigation will happen automatically via AuthContext
      } else {
        // Real Firebase mode
        if (!auth || !db) {
          Alert.alert('Error', 'Firebase is not properly configured. Please check your Firebase setup.');
          setLoading(false);
          return;
        }

        const user = auth.currentUser;
        if (!user) {
          Alert.alert('Error', 'User not authenticated. Please try signing up again.');
          setLoading(false);
          return;
        }

        try {
          // Save user profile to Firestore
          const userProfile = {
            name: name || user.displayName || 'User',
            email: email || user.email || user.email,
            role: selectedRole,
            createdAt: new Date().toISOString(),
            // Initialize empty fields based on role
            ...(selectedRole === 'student' ? {
              class: '',
              institution: '',
              subjects: [],
              phone: '',
              location: '',
            } : {
              qualifications: '',
              experience: 0,
              hourlyRate: 0,
              subjects: [],
              phone: '',
              email: email || user.email,
              location: '',
              bio: '',
            }),
          };

          await setDoc(doc(db, 'users', user.uid), userProfile);
          console.log('Profile saved successfully to Firestore');
          
          // Refresh user data in AuthContext to trigger navigation
          if (refreshUserData) {
            await refreshUserData();
          }
          
          // Small delay to ensure AuthContext updates
          setTimeout(() => {
          // Navigation will happen automatically via AuthContext
            // when userData is set
          }, 500);
        } catch (firestoreError) {
          console.error('Firestore error:', firestoreError);
          Alert.alert(
            'Error Saving Profile',
            firestoreError.message || 'Failed to save profile. Please try again.',
            [
              { text: 'OK', onPress: () => {} }
            ]
          );
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to save role. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text variant="displaySmall" style={styles.title}>
            CHOOSE YOUR ROLE
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            SELECT HOW YOU WANT TO USE TUTORCONNECT
          </Text>
        </View>

        <View style={styles.optionsContainer}>
          <TouchableOpacity
            onPress={() => setSelectedRole('student')}
            style={[
              styles.optionCard,
              selectedRole === 'student' && styles.optionCardSelected,
            ]}
          >
            <View
              style={[
                styles.card,
                selectedRole === 'student' && styles.cardSelected,
              ]}
            >
              <Ionicons
                name="school"
                size={64}
                color={selectedRole === 'student' ? colors.text : colors.textSecondary}
              />
              <Text variant="headlineSmall" style={styles.cardTitle}>
                STUDENT
              </Text>
              <Text variant="bodyMedium" style={styles.cardDescription}>
                FIND TUTORS FOR YOUR SUBJECTS AND GET PERSONALIZED LEARNING
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSelectedRole('tutor')}
            style={[
              styles.optionCard,
              selectedRole === 'tutor' && styles.optionCardSelected,
            ]}
          >
            <View
              style={[
                styles.card,
                selectedRole === 'tutor' && styles.cardSelected,
              ]}
            >
              <Ionicons
                name="person"
                size={64}
                color={selectedRole === 'tutor' ? colors.text : colors.textSecondary}
              />
              <Text variant="headlineSmall" style={styles.cardTitle}>
                TUTOR
              </Text>
              <Text variant="bodyMedium" style={styles.cardDescription}>
                SHARE YOUR KNOWLEDGE AND HELP STUDENTS ACHIEVE THEIR GOALS
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          onPress={handleRoleSelection}
          loading={loading}
          disabled={loading || !selectedRole}
          style={styles.button}
          contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
        >
            CONTINUE
        </Button>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    color: colors.text,
    fontWeight: '900',
    marginBottom: 10,
    textAlign: 'center',
    letterSpacing: 2,
    fontSize: 36,
  },
  subtitle: {
    color: colors.textSecondary,
    textAlign: 'center',
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  optionsContainer: {
    marginBottom: 32,
  },
  optionCard: {
    marginBottom: 24,
  },
  optionCardSelected: {
    transform: [{ scale: 1.02 }],
  },
  card: {
    padding: 32,
    backgroundColor: colors.surface,
    alignItems: 'center',
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    shadowColor: colors.border,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
  },
  cardSelected: {
    borderWidth: colors.borderWidth + 2,
    backgroundColor: colors.primary, // Neon Green when selected
    shadowOffset: { width: 8, height: 8 },
  },
  cardTitle: {
    fontWeight: '900',
    marginTop: 16,
    marginBottom: 8,
    color: colors.text,
    letterSpacing: 2,
    fontSize: 24,
  },
  cardDescription: {
    textAlign: 'center',
    color: colors.text,
    lineHeight: 22,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  buttonContainer: {
    marginTop: 12,
  },
  button: {
    backgroundColor: colors.primary,
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    shadowColor: colors.border,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
  },
  buttonContent: {
    paddingVertical: 12,
  },
  buttonLabel: {
    fontWeight: '900',
    letterSpacing: 2,
    fontSize: 16,
    color: colors.text,
  },
});

