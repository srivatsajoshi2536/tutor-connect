import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { Text, Surface, Card, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../theme/theme';

export default function TutorHomeScreen() {
  const { userData } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // Refresh logic here
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.primary, colors.secondary]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text variant="headlineMedium" style={styles.greeting}>
              Welcome back!
            </Text>
            <Text variant="titleLarge" style={styles.name}>
              {userData?.name || 'Tutor'}
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Your Profile Status
          </Text>
          <Card style={styles.statusCard} elevation={2}>
            <Card.Content>
              <View style={styles.statusRow}>
                <Ionicons
                  name={
                    userData?.subjects && userData.subjects.length > 0
                      ? 'checkmark-circle'
                      : 'alert-circle'
                  }
                  size={24}
                  color={
                    userData?.subjects && userData.subjects.length > 0
                      ? colors.success
                      : colors.error
                  }
                />
                <View style={styles.statusContent}>
                  <Text variant="titleMedium" style={styles.statusTitle}>
                    {userData?.subjects && userData.subjects.length > 0
                      ? 'Profile Complete'
                      : 'Complete Your Profile'}
                  </Text>
                  <Text variant="bodyMedium" style={styles.statusText}>
                    {userData?.subjects && userData.subjects.length > 0
                      ? 'Students can find you!'
                      : 'Add subjects and details to get discovered'}
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Subjects You Teach
          </Text>
          {userData?.subjects && userData.subjects.length > 0 ? (
            <View style={styles.chipContainer}>
              {userData.subjects.map((subject, index) => (
                <Chip key={index} style={styles.chip} mode="flat">
                  {subject}
                </Chip>
              ))}
            </View>
          ) : (
            <Card style={styles.emptyCard}>
              <Card.Content>
                <Text variant="bodyMedium" style={styles.emptyText}>
                  No subjects added yet. Update your profile to add subjects you
                  teach.
                </Text>
              </Card.Content>
            </Card>
          )}
        </View>

        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Profile Information
          </Text>
          <Card style={styles.infoCard} elevation={2}>
            <Card.Content>
              {userData?.qualifications && (
                <View style={styles.infoRow}>
                  <Ionicons name="school" size={20} color={colors.primary} />
                  <Text variant="bodyLarge" style={styles.infoText}>
                    {userData.qualifications}
                  </Text>
                </View>
              )}
              {userData?.experience && (
                <View style={styles.infoRow}>
                  <Ionicons name="time" size={20} color={colors.primary} />
                  <Text variant="bodyLarge" style={styles.infoText}>
                    {userData.experience} years of experience
                  </Text>
                </View>
              )}
              {userData?.location && (
                <View style={styles.infoRow}>
                  <Ionicons name="location" size={20} color={colors.primary} />
                  <Text variant="bodyLarge" style={styles.infoText}>
                    {userData.location}
                  </Text>
                </View>
              )}
              {userData?.hourlyRate && (
                <View style={styles.infoRow}>
                  <Ionicons name="cash" size={20} color={colors.primary} />
                  <Text variant="bodyLarge" style={styles.infoText}>
                    ₹{userData.hourlyRate}/hour
                  </Text>
                </View>
              )}
            </Card.Content>
          </Card>
        </View>

        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Tips for Success
          </Text>
          <Card style={styles.tipCard} elevation={2}>
            <Card.Content>
              <View style={styles.tipRow}>
                <Ionicons name="bulb" size={24} color={colors.secondary} />
                <Text variant="bodyMedium" style={styles.tipText}>
                  Keep your profile updated with all subjects you teach
                </Text>
              </View>
            </Card.Content>
          </Card>
          <Card style={styles.tipCard} elevation={2}>
            <Card.Content>
              <View style={styles.tipRow}>
                <Ionicons name="bulb" size={24} color={colors.secondary} />
                <Text variant="bodyMedium" style={styles.tipText}>
                  Add your qualifications and experience to build trust
                </Text>
              </View>
            </Card.Content>
          </Card>
          <Card style={styles.tipCard} elevation={2}>
            <Card.Content>
              <View style={styles.tipRow}>
                <Ionicons name="bulb" size={24} color={colors.secondary} />
                <Text variant="bodyMedium" style={styles.tipText}>
                  Make sure your contact information is accurate
                </Text>
              </View>
            </Card.Content>
          </Card>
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
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    color: '#fff',
    opacity: 0.9,
  },
  name: {
    color: '#fff',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    color: colors.text,
  },
  statusCard: {
    backgroundColor: '#fff',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  statusContent: {
    flex: 1,
  },
  statusTitle: {
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  statusText: {
    color: colors.textSecondary,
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
  emptyCard: {
    backgroundColor: '#fff',
  },
  emptyText: {
    color: colors.textSecondary,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#fff',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  infoText: {
    color: colors.text,
    flex: 1,
  },
  tipCard: {
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  tipText: {
    color: colors.text,
    flex: 1,
    lineHeight: 22,
  },
});

