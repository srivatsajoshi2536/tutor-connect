import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';
import { DEMO_MODE } from '../../config/demoMode';
import { colors } from '../../theme/theme';

export default function SignupScreen({ navigation }) {
  const { isDemoMode } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      if (isDemoMode || DEMO_MODE) {
        // Demo mode: Skip Firebase, go directly to role selection
        navigation.navigate('RoleSelection', { name, email, password });
      } else {
        // Check if auth is available before using Firebase
        if (!auth) {
          Alert.alert(
            'Firebase Not Configured',
            'Firebase Auth is not initialized. Please enable Demo Mode in demoMode.js or check your Firebase configuration.',
            [
              { text: 'OK', onPress: () => {} }
            ]
          );
          setLoading(false);
          return;
        }
        try {
        await createUserWithEmailAndPassword(auth, email, password);
        navigation.navigate('RoleSelection', { name, email });
        } catch (firebaseError) {
          // Handle specific Firebase errors
          if (firebaseError.code === 'auth/configuration-not-found' || 
              firebaseError.message?.includes('config not found')) {
            Alert.alert(
              'Firebase Configuration Error',
              'Firebase Auth is not properly configured. Please check your Firebase setup or enable Demo Mode.',
              [
                { text: 'OK', onPress: () => {} }
              ]
            );
          } else {
            throw firebaseError; // Re-throw other errors
          }
        }
      }
    } catch (error) {
      Alert.alert('Signup Failed', error.message || 'An error occurred during signup');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View style={styles.titleContainer}>
            <Text variant="displaySmall" style={styles.title}>
                JOIN
              </Text>
              <Text variant="displaySmall" style={styles.titleAccentPink}>
                TUTOR
              </Text>
              <Text variant="displaySmall" style={styles.titleAccentCyan}>
                CONNECT
            </Text>
            </View>
            <Text variant="bodyLarge" style={styles.subtitle}>
              START YOUR LEARNING JOURNEY
            </Text>
          </View>

          <View style={styles.surface}>
            <View style={styles.formHeader}>
            <Text variant="headlineSmall" style={styles.formTitle}>
                CREATE ACCOUNT
            </Text>
            <Text variant="bodyMedium" style={styles.formSubtitle}>
                SIGN UP TO GET STARTED
            </Text>
            </View>

            <View style={styles.inputContainer}>
            <TextInput
                label="FULL NAME"
              value={name}
              onChangeText={setName}
                mode="flat"
              style={styles.input}
                contentStyle={styles.inputContent}
                underlineColor="transparent"
                activeUnderlineColor={colors.border}
              left={<TextInput.Icon icon="account" />}
            />
            </View>

            <View style={styles.inputContainer}>
            <TextInput
                label="EMAIL"
              value={email}
              onChangeText={setEmail}
                mode="flat"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
                contentStyle={styles.inputContent}
                underlineColor="transparent"
                activeUnderlineColor={colors.border}
              left={<TextInput.Icon icon="email" />}
            />
            </View>

            <View style={styles.inputContainer}>
            <TextInput
                label="PASSWORD"
              value={password}
              onChangeText={setPassword}
                mode="flat"
              secureTextEntry={!showPassword}
              style={styles.input}
                contentStyle={styles.inputContent}
                underlineColor="transparent"
                activeUnderlineColor={colors.border}
              left={<TextInput.Icon icon="lock" />}
              right={
                <TextInput.Icon
                  icon={showPassword ? 'eye-off' : 'eye'}
                  onPress={() => setShowPassword(!showPassword)}
                />
              }
            />
            </View>

            <View style={styles.inputContainer}>
            <TextInput
                label="CONFIRM PASSWORD"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
                mode="flat"
              secureTextEntry={!showConfirmPassword}
              style={styles.input}
                contentStyle={styles.inputContent}
                underlineColor="transparent"
                activeUnderlineColor={colors.border}
              left={<TextInput.Icon icon="lock-check" />}
              right={
                <TextInput.Icon
                  icon={showConfirmPassword ? 'eye-off' : 'eye'}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                />
              }
            />
            </View>

            <View style={styles.buttonContainer}>
            <Button
              mode="contained"
              onPress={handleSignup}
              loading={loading}
              disabled={loading}
              style={styles.button}
              contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
            >
                SIGN UP
            </Button>
            </View>

            <View style={styles.footer}>
              <Text variant="bodyMedium" style={styles.footerText}>
                ALREADY HAVE AN ACCOUNT?{' '}
              </Text>
              <Text
                variant="bodyMedium"
                style={styles.link}
                onPress={() => navigation.navigate('Login')}
              >
                SIGN IN
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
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
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  title: {
    color: colors.text,
    fontWeight: '900',
    fontSize: 42,
    letterSpacing: 2,
  },
  titleAccentPink: {
    color: colors.secondary, // Neon Pink
    fontWeight: '900',
    fontSize: 42,
    letterSpacing: 2,
    textShadowColor: colors.border,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  titleAccentCyan: {
    color: colors.tertiary, // Neon Cyan
    fontWeight: '900',
    fontSize: 42,
    letterSpacing: 2,
    textShadowColor: colors.border,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  subtitle: {
    color: colors.textSecondary,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  surface: {
    padding: 28,
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    shadowColor: colors.border,
    shadowOffset: { width: 8, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
  },
  formHeader: {
    marginBottom: 24,
    borderLeftWidth: 6,
    borderLeftColor: colors.primary,
    paddingLeft: 16,
  },
  formTitle: {
    fontWeight: '900',
    marginBottom: 8,
    color: colors.text,
    letterSpacing: 2,
    fontSize: 28,
  },
  formSubtitle: {
    color: colors.textSecondary,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  inputContainer: {
    marginBottom: 20,
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 0,
  },
  inputContent: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  buttonContainer: {
    marginTop: 12,
    marginBottom: 8,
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    flexWrap: 'wrap',
  },
  footerText: {
    color: colors.text,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  link: {
    color: colors.primary,
    fontWeight: '900',
    textDecorationLine: 'underline',
    letterSpacing: 1,
  },
});

