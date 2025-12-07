import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Text, Surface, Card, Chip, TextInput, ActivityIndicator } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';
import { DEMO_MODE, MOCK_TUTORS } from '../../config/demoMode';
import { colors } from '../../theme/theme';

export default function BrowseTutorsScreen({ navigation }) {
  const { userData } = useAuth();
  const [tutors, setTutors] = useState([]);
  const [filteredTutors, setFilteredTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(null);

  useEffect(() => {
    loadTutors();
  }, []);

  useEffect(() => {
    filterTutors();
  }, [searchQuery, selectedSubject, tutors]);

  const loadTutors = async () => {
    try {
      if (DEMO_MODE) {
        // Demo mode: Use mock data
        setTutors(MOCK_TUTORS);
        setFilteredTutors(MOCK_TUTORS);
      } else {
        // Real Firebase mode
        const tutorsQuery = query(
          collection(db, 'users'),
          where('role', '==', 'tutor')
        );
        const querySnapshot = await getDocs(tutorsQuery);
        const tutorsList = [];
        querySnapshot.forEach((doc) => {
          tutorsList.push({ id: doc.id, ...doc.data() });
        });
        setTutors(tutorsList);
        setFilteredTutors(tutorsList);
      }
    } catch (error) {
      console.error('Error loading tutors:', error);
      // Fallback to mock data on error in demo mode
      if (DEMO_MODE) {
        setTutors(MOCK_TUTORS);
        setFilteredTutors(MOCK_TUTORS);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const filterTutors = () => {
    let filtered = [...tutors];

    if (selectedSubject) {
      filtered = filtered.filter((tutor) =>
        tutor.subjects?.includes(selectedSubject)
      );
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (tutor) =>
          tutor.name?.toLowerCase().includes(query) ||
          tutor.subjects?.some((s) => s.toLowerCase().includes(query)) ||
          tutor.qualifications?.toLowerCase().includes(query)
      );
    }

    setFilteredTutors(filtered);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadTutors();
  };

  const getUniqueSubjects = () => {
    const subjects = new Set();
    tutors.forEach((tutor) => {
      tutor.subjects?.forEach((subject) => subjects.add(subject));
    });
    return Array.from(subjects);
  };

  const renderTutorCard = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('TutorDetail', { tutor: item })}
    >
      <Card style={styles.tutorCard} elevation={2}>
        <Card.Content>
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
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading tutors...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search tutors, subjects..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          mode="outlined"
          style={styles.searchInput}
          left={<TextInput.Icon icon="magnify" />}
          right={
            searchQuery ? (
              <TextInput.Icon
                icon="close"
                onPress={() => setSearchQuery('')}
              />
            ) : null
          }
        />
      </View>

      {getUniqueSubjects().length > 0 && (
        <View style={styles.filterContainer}>
          <Text variant="bodyMedium" style={styles.filterLabel}>
            Filter by subject:
          </Text>
          <View style={styles.filterChips}>
            <Chip
              selected={selectedSubject === null}
              onPress={() => setSelectedSubject(null)}
              style={styles.filterChip}
              mode={selectedSubject === null ? 'flat' : 'outlined'}
            >
              All
            </Chip>
            {getUniqueSubjects().map((subject) => (
              <Chip
                key={subject}
                selected={selectedSubject === subject}
                onPress={() =>
                  setSelectedSubject(
                    selectedSubject === subject ? null : subject
                  )
                }
                style={styles.filterChip}
                mode={selectedSubject === subject ? 'flat' : 'outlined'}
              >
                {subject}
              </Chip>
            ))}
          </View>
        </View>
      )}

      {filteredTutors.length === 0 ? (
        <View style={styles.centerContainer}>
          <Ionicons name="search" size={64} color={colors.textSecondary} />
          <Text variant="titleMedium" style={styles.emptyText}>
            No tutors found
          </Text>
          <Text variant="bodyMedium" style={styles.emptySubtext}>
            Try adjusting your search or filters
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTutors}
          renderItem={renderTutorCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchInput: {
    backgroundColor: '#fff',
  },
  filterContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterLabel: {
    marginBottom: 8,
    color: colors.text,
    fontWeight: '600',
  },
  filterChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  listContent: {
    padding: 16,
  },
  tutorCard: {
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  tutorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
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
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  loadingText: {
    marginTop: 16,
    color: colors.textSecondary,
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

