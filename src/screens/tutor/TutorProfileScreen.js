import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Surface,
  Chip,
  Divider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { DEMO_MODE } from '../../config/demoMode';
import { colors } from '../../theme/theme';

const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Computer Science',
  'History',
  'Geography',
  'Economics',
  'Business Studies',
  'Psychology',
  'Other',
];

export default function TutorProfileScreen() {
  const { user, userData, setUserData, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(userData?.name || '');
  const [qualifications, setQualifications] = useState(
    userData?.qualifications || ''
  );
  const [selectedSubjects, setSelectedSubjects] = useState(
    userData?.subjects || []
  );
  const [phone, setPhone] = useState(userData?.phone || '');
  const [email, setEmail] = useState(userData?.email || user?.email || '');
  const [location, setLocation] = useState(userData?.location || '');
  const [experience, setExperience] = useState(
    userData?.experience?.toString() || ''
  );
  const [hourlyRate, setHourlyRate] = useState(
    userData?.hourlyRate?.toString() || ''
  );
  const [bio, setBio] = useState(userData?.bio || '');

  const toggleSubject = (subject) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    if (selectedSubjects.length === 0) {
      Alert.alert('Error', 'Please select at least one subject');
      return;
    }

    setLoading(true);
    try {
      const updatedData = {
        name: name.trim(),
        qualifications: qualifications.trim(),
        subjects: selectedSubjects,
        phone: phone.trim(),
        email: email.trim(),
        location: location.trim(),
        experience: experience ? parseInt(experience) : null,
        hourlyRate: hourlyRate ? parseFloat(hourlyRate) : null,
        bio: bio.trim(),
        updatedAt: new Date().toISOString(),
      };

      if (DEMO_MODE) {
        // Demo mode: Just update local state
        setUserData({ ...userData, ...updatedData });
        Alert.alert('Success', 'Profile updated successfully! (Demo Mode)');
      } else {
        // Real Firebase mode
        await updateDoc(doc(db, 'users', user.uid), updatedData);
        setUserData({ ...userData, ...updatedData });
        Alert.alert('Success', 'Profile updated successfully!');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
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
          My Profile
        </Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <Surface style={styles.surface} elevation={2}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={48} color={colors.primary} />
            </View>
            <Text variant="titleLarge" style={styles.name}>
              {userData?.name || 'Tutor'}
            </Text>
            <Text variant="bodyMedium" style={styles.email}>
              {user?.email}
            </Text>
          </View>
        </Surface>

        <Surface style={styles.surface} elevation={2}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Personal Information
          </Text>
          <Divider style={styles.divider} />

          <TextInput
            label="Full Name"
            value={name}
            onChangeText={setName}
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="account" />}
          />

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            left={<TextInput.Icon icon="email" />}
          />

          <TextInput
            label="Phone Number"
            value={phone}
            onChangeText={setPhone}
            mode="outlined"
            keyboardType="phone-pad"
            style={styles.input}
            left={<TextInput.Icon icon="phone" />}
          />

          <TextInput
            label="Location"
            value={location}
            onChangeText={setLocation}
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="map-marker" />}
          />
        </Surface>

        <Surface style={styles.surface} elevation={2}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Professional Details
          </Text>
          <Divider style={styles.divider} />

          <TextInput
            label="Qualifications"
            value={qualifications}
            onChangeText={setQualifications}
            mode="outlined"
            style={styles.input}
            placeholder="e.g., B.Tech, M.Sc, Ph.D"
            left={<TextInput.Icon icon="school" />}
          />

          <TextInput
            label="Years of Experience"
            value={experience}
            onChangeText={setExperience}
            mode="outlined"
            keyboardType="numeric"
            style={styles.input}
            left={<TextInput.Icon icon="calendar-clock" />}
          />

          <TextInput
            label="Hourly Rate (₹)"
            value={hourlyRate}
            onChangeText={setHourlyRate}
            mode="outlined"
            keyboardType="numeric"
            style={styles.input}
            left={<TextInput.Icon icon="cash" />}
          />

          <TextInput
            label="Bio/About Me"
            value={bio}
            onChangeText={setBio}
            mode="outlined"
            multiline
            numberOfLines={4}
            style={styles.input}
            placeholder="Tell students about yourself, your teaching style, etc."
          />
        </Surface>

        <Surface style={styles.surface} elevation={2}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Subjects You Teach
          </Text>
          <Divider style={styles.divider} />
          <Text variant="bodySmall" style={styles.hint}>
            Select all subjects you can teach
          </Text>
          <View style={styles.chipContainer}>
            {SUBJECTS.map((subject) => (
              <Chip
                key={subject}
                selected={selectedSubjects.includes(subject)}
                onPress={() => toggleSubject(subject)}
                style={styles.chip}
                mode={selectedSubjects.includes(subject) ? 'flat' : 'outlined'}
              >
                {subject}
              </Chip>
            ))}
          </View>
        </Surface>

        <Button
          mode="contained"
          onPress={handleSave}
          loading={loading}
          disabled={loading}
          style={styles.saveButton}
          contentStyle={styles.buttonContent}
        >
          Save Changes
        </Button>

        <Button
          mode="outlined"
          onPress={handleSignOut}
          style={styles.signOutButton}
          textColor={colors.error}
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
  },
  content: {
    flex: 1,
  },
  surface: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  name: {
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  email: {
    color: colors.textSecondary,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
    color: colors.text,
  },
  divider: {
    marginBottom: 16,
  },
  hint: {
    color: colors.textSecondary,
    marginBottom: 12,
    fontStyle: 'italic',
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  saveButton: {
    margin: 16,
    marginTop: 8,
    paddingVertical: 4,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  signOutButton: {
    margin: 16,
    marginTop: 8,
    marginBottom: 32,
    borderColor: colors.error,
  },
});

