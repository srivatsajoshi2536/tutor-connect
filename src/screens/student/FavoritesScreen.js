import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Text, Card, Chip, IconButton } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../../context/FavoritesContext';
import { colors } from '../../theme/theme';

export default function FavoritesScreen({ navigation }) {
  const { favorites, removeFromFavorites } = useFavorites();

  const renderTutorCard = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('TutorDetail', { tutor: item })}
    >
      <Card style={styles.tutorCard} elevation={2}>
        <Card.Content>
          <View style={styles.cardHeader}>
            <View style={styles.tutorHeader}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={32} color={colors.text} />
              </View>
              <View style={styles.tutorInfo}>
                <Text variant="titleMedium" style={styles.tutorName}>
                  {item.name || 'Tutor'}
                </Text>
                {item.qualifications && (
                  <Text variant="bodySmall" style={styles.qualifications}>
                    {item.qualifications}
                  </Text>
                )}
              </View>
            </View>
            <IconButton
              icon="heart"
              iconColor={colors.error}
              size={24}
              onPress={() => removeFromFavorites(item.id)}
            />
          </View>

          {item.subjects && item.subjects.length > 0 && (
            <View style={styles.subjectsContainer}>
              {item.subjects.slice(0, 3).map((subject, index) => (
                <Chip key={index} style={styles.subjectChip} mode="outlined" compact>
                  {subject}
                </Chip>
              ))}
              {item.subjects.length > 3 && (
                <Text variant="bodySmall" style={styles.moreSubjects}>
                  +{item.subjects.length - 3} more
                </Text>
              )}
            </View>
          )}

          {item.experience && (
            <View style={styles.experienceRow}>
              <Ionicons name="time" size={16} color={colors.textSecondary} />
              <Text variant="bodySmall" style={styles.experience}>
                {item.experience} years of experience
              </Text>
            </View>
          )}

          {item.hourlyRate && (
            <View style={styles.rateRow}>
              <Ionicons name="cash" size={16} color={colors.primary} />
              <Text variant="bodySmall" style={styles.rate}>
                ₹{item.hourlyRate}/hour
              </Text>
            </View>
          )}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  if (favorites.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="heart-outline" size={64} color={colors.textSecondary} />
        <Text variant="titleMedium" style={styles.emptyText}>
          No Favorite Tutors
        </Text>
        <Text variant="bodyMedium" style={styles.emptySubtext}>
          Start browsing tutors and add them to your favorites!
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineSmall" style={styles.headerTitle}>
          Favorite Tutors
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          {favorites.length} {favorites.length === 1 ? 'tutor' : 'tutors'}
        </Text>
      </View>
      <FlatList
        data={favorites}
        renderItem={renderTutorCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: colors.primary,
  },
  headerTitle: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: '#fff',
    opacity: 0.9,
  },
  listContent: {
    padding: 16,
  },
  tutorCard: {
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tutorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.surface, // White background for readability
    borderWidth: 4,
    borderColor: colors.primary, // Neon Green border
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tutorInfo: {
    flex: 1,
  },
  tutorName: {
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  qualifications: {
    color: colors.textSecondary,
  },
  subjectsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  subjectChip: {
    marginRight: 4,
  },
  moreSubjects: {
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  experienceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  experience: {
    color: colors.textSecondary,
  },
  rateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  rate: {
    color: colors.primary,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    marginTop: 16,
    color: colors.text,
    fontWeight: '600',
  },
  emptySubtext: {
    marginTop: 8,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

