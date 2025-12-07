import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Text, Card, Chip, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoritesContext';
import { DEMO_MODE, MOCK_TUTORS } from '../../config/demoMode';
import { colors } from '../../theme/theme';

export default function StudentHomeScreen({ navigation }) {
  const { userData } = useAuth();
  const { favorites, recentTutors } = useFavorites();
  const [refreshing, setRefreshing] = useState(false);

  // Get recommended tutors based on student subjects
  const getRecommendedTutors = () => {
    if (!userData?.subjects || userData.subjects.length === 0) {
      return MOCK_TUTORS.slice(0, 3);
    }
    return MOCK_TUTORS.filter((tutor) =>
      tutor.subjects?.some((subject) => userData.subjects.includes(subject))
    ).slice(0, 3);
  };

  const recommendedTutors = getRecommendedTutors();

  const onRefresh = () => {
    setRefreshing(true);
    // Refresh logic here
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerTextContainer}>
            <Text variant="headlineMedium" style={styles.greeting}>
              WELCOME BACK!
            </Text>
            <Text variant="titleLarge" style={styles.name}>
              {userData?.name?.toUpperCase() || 'STUDENT'}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            QUICK ACTIONS
          </Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              onPress={() => navigation.navigate('Browse')}
              style={styles.actionCard}
            >
              <View style={[styles.actionSurface, styles.actionSurfaceGreen]}>
                <Ionicons name="search" size={32} color={colors.text} />
                <Text variant="bodyLarge" style={styles.actionText}>
                  FIND TUTORS
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('Profile')}
              style={styles.actionCard}
            >
              <View style={[styles.actionSurface, styles.actionSurfacePink]}>
                <Ionicons name="person" size={32} color={colors.text} />
                <Text variant="bodyLarge" style={styles.actionText}>
                  MY PROFILE
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            YOUR SUBJECTS
          </Text>
          {userData?.subjects && userData.subjects.length > 0 ? (
            <View style={styles.chipContainer}>
              {userData.subjects.map((subject, index) => (
                <Chip key={index} style={styles.chip} mode="outlined">
                  {subject}
                </Chip>
              ))}
            </View>
          ) : (
            <Card style={styles.emptyCard}>
              <Card.Content>
                <Text variant="bodyMedium" style={styles.emptyText}>
                  No subjects added yet. Update your profile to add subjects you
                  need help with.
                </Text>
                <Button
                  mode="contained"
                  onPress={() => navigation.navigate('Profile')}
                  style={styles.emptyButton}
                >
                  Update Profile
                </Button>
              </Card.Content>
            </Card>
          )}
        </View>

        {recommendedTutors.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text variant="titleLarge" style={styles.sectionTitle}>
                RECOMMENDED TUTORS
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Browse')}>
                <Text variant="bodyMedium" style={styles.seeAll}>
                  SEE ALL
                </Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {recommendedTutors.map((tutor) => (
                <TouchableOpacity
                  key={tutor.id}
                  onPress={() => navigation.navigate('TutorDetail', { tutor })}
                >
                  <Card style={styles.tutorCard} elevation={2}>
                    <Card.Content>
                      <View style={styles.tutorAvatar}>
                        <Ionicons name="person" size={32} color={colors.text} />
                      </View>
                      <Text variant="titleSmall" style={styles.tutorName} numberOfLines={1}>
                        {tutor.name}
                      </Text>
                      <Text variant="bodySmall" style={styles.tutorSubjects} numberOfLines={2}>
                        {tutor.subjects?.slice(0, 2).join(', ')}
                      </Text>
                    </Card.Content>
                  </Card>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {favorites.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text variant="titleLarge" style={styles.sectionTitle}>
                FAVORITE TUTORS
              </Text>
              <TouchableOpacity onPress={() => navigation.getParent()?.navigate('Favorites')}>
                <Text variant="bodyMedium" style={styles.seeAll}>
                  SEE ALL ({favorites.length})
                </Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {favorites.slice(0, 5).map((tutor) => (
                <TouchableOpacity
                  key={tutor.id}
                  onPress={() => navigation.navigate('TutorDetail', { tutor })}
                >
                  <Card style={styles.tutorCard} elevation={2}>
                    <Card.Content>
                      <View style={styles.tutorAvatar}>
                        <Ionicons name="person" size={32} color={colors.text} />
                      </View>
                      <Text variant="titleSmall" style={styles.tutorName} numberOfLines={1}>
                        {tutor.name}
                      </Text>
                      <Text variant="bodySmall" style={styles.tutorSubjects} numberOfLines={2}>
                        {tutor.subjects?.slice(0, 2).join(', ')}
                      </Text>
                    </Card.Content>
                  </Card>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {recentTutors.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text variant="titleLarge" style={styles.sectionTitle}>
                RECENTLY VIEWED
              </Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {recentTutors.slice(0, 5).map((tutor) => (
                <TouchableOpacity
                  key={tutor.id}
                  onPress={() => navigation.navigate('TutorDetail', { tutor })}
                >
                  <Card style={styles.tutorCard} elevation={2}>
                    <Card.Content>
                      <View style={styles.tutorAvatar}>
                        <Ionicons name="person" size={32} color={colors.text} />
                      </View>
                      <Text variant="titleSmall" style={styles.tutorName} numberOfLines={1}>
                        {tutor.name}
                      </Text>
                      <Text variant="bodySmall" style={styles.tutorSubjects} numberOfLines={2}>
                        {tutor.subjects?.slice(0, 2).join(', ')}
                      </Text>
                    </Card.Content>
                  </Card>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            EDUCATION DETAILS
          </Text>
          <Card style={styles.infoCard} elevation={2}>
            <Card.Content>
              <View style={styles.infoRow}>
                <Ionicons name="school" size={20} color={colors.primary} />
                <Text variant="bodyLarge" style={styles.infoText}>
                  {userData?.class || userData?.educationLevel || 'Not specified'}
                </Text>
              </View>
              {userData?.institution && (
                <View style={styles.infoRow}>
                  <Ionicons name="location" size={20} color={colors.primary} />
                  <Text variant="bodyMedium" style={styles.infoText}>
                    {userData.institution}
                  </Text>
                </View>
              )}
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
    backgroundColor: colors.primary,
    borderBottomWidth: colors.borderWidth,
    borderBottomColor: colors.border,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTextContainer: {
    borderLeftWidth: 6,
    borderLeftColor: colors.border,
    paddingLeft: 16,
  },
  greeting: {
    color: colors.text,
    fontWeight: '900',
    letterSpacing: 1,
    fontSize: 24,
  },
  name: {
    color: colors.text,
    fontWeight: '900',
    letterSpacing: 2,
    fontSize: 28,
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontWeight: '900',
    marginBottom: 16,
    color: colors.text,
    letterSpacing: 2,
    fontSize: 22,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionCard: {
    flex: 1,
  },
  actionSurface: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    shadowColor: colors.border,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
  },
  actionSurfaceGreen: {
    backgroundColor: colors.primary, // Neon Green
  },
  actionSurfacePink: {
    backgroundColor: colors.secondary, // Neon Pink
  },
  actionText: {
    marginTop: 8,
    fontWeight: '900',
    color: colors.text,
    letterSpacing: 1,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 3,
    borderColor: colors.border,
    backgroundColor: colors.tertiary, // Neon Cyan
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    shadowColor: colors.border,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
  },
  emptyText: {
    color: colors.textSecondary,
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  emptyButton: {
    marginTop: 8,
    backgroundColor: colors.primary,
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    shadowColor: colors.border,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    shadowColor: colors.border,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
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
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAll: {
    color: colors.primary,
    fontWeight: '900',
    letterSpacing: 1,
    textDecorationLine: 'underline',
  },
  horizontalScroll: {
    paddingRight: 20,
  },
  tutorCard: {
    width: 140,
    marginRight: 12,
    backgroundColor: colors.surface,
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    shadowColor: colors.border,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
  },
  tutorAvatar: {
    width: 56,
    height: 56,
    backgroundColor: colors.surface, // White background for readability
    borderWidth: 4,
    borderColor: colors.primary, // Neon Green border
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 8,
  },
  tutorName: {
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 4,
    color: colors.text,
    letterSpacing: 1,
    fontSize: 14,
  },
  tutorSubjects: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

