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
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';
import { DEMO_MODE } from '../../config/demoMode';
import { colors } from '../../theme/theme';

export default function LoginScreen({ navigation }) {
  const { demoLogin, isDemoMode } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      if (isDemoMode || DEMO_MODE) {
        // Demo mode: Navigate to role selection
        navigation.navigate('RoleSelection', { email, password });
      } else {
        // Check if auth is available before using Firebase
        if (!auth) {
          Alert.alert('Error', 'Firebase Auth is not configured. Please enable Firebase or use Demo Mode.');
          setLoading(false);
          return;
        }
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error) {
      Alert.alert('Login Failed', error.message);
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
                TUTOR
              </Text>
              <Text variant="displaySmall" style={styles.titleAccentGreen}>
                CONNECT
            </Text>
            </View>
            <Text variant="bodyLarge" style={styles.subtitle}>
              CONNECT WITH THE BEST TUTORS
            </Text>
            {DEMO_MODE && (
              <View style={styles.demoBadge}>
                <Text variant="bodySmall" style={styles.demoText}>
                  🎮 DEMO MODE - NO FIREBASE REQUIRED
                </Text>
              </View>
            )}
          </View>

          <View style={styles.surface}>
            <View style={styles.formHeader}>
            <Text variant="headlineSmall" style={styles.formTitle}>
                WELCOME BACK
            </Text>
            <Text variant="bodyMedium" style={styles.formSubtitle}>
                SIGN IN TO CONTINUE
            </Text>
            </View>

            {DEMO_MODE && (
              <View style={styles.demoHintBox}>
              <Text variant="bodySmall" style={styles.demoHint}>
                  💡 DEMO MODE: USE ANY EMAIL/PASSWORD TO TEST
              </Text>
              </View>
            )}
            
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

            <View style={styles.buttonContainer}>
            <Button
              mode="contained"
              onPress={handleLogin}
              loading={loading}
              disabled={loading}
              style={styles.button}
              contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
            >
                SIGN IN
            </Button>
            </View>

            <View style={styles.footer}>
              <Text variant="bodyMedium" style={styles.footerText}>
                DON'T HAVE AN ACCOUNT?{' '}
              </Text>
              <Text
                variant="bodyMedium"
                style={styles.link}
                onPress={() => navigation.navigate('Signup')}
              >
                SIGN UP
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
  },
  title: {
    color: colors.text,
    fontWeight: '900',
    fontSize: 42,
    letterSpacing: 2,
  },
  titleAccentGreen: {
    color: colors.primary, // Neon Green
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
  demoHintBox: {
    marginBottom: 20,
    padding: 12,
    backgroundColor: colors.tertiary,
    borderWidth: 3,
    borderColor: colors.border,
  },
  demoHint: {
    color: colors.text,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.5,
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
  demoBadge: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.primary,
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    shadowColor: colors.border,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  demoText: {
    color: colors.text,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
  },
});

