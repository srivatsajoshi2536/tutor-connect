import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Linking,
  TouchableOpacity,
  Alert,
  Share,
} from 'react-native';
import { Text, Surface, Card, Chip, Button, Divider, IconButton } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../../context/FavoritesContext';
import { colors } from '../../theme/theme';

export default function TutorDetailScreen({ route, navigation }) {
  const { tutor } = route.params;
  const { isFavorite, toggleFavorite, addToRecent } = useFavorites();

  useEffect(() => {
    // Add to recent when viewing
    if (tutor) {
      addToRecent(tutor);
    }
  }, [tutor]);

  const handleShare = async () => {
    try {
      const message = `Check out ${tutor.name} on TutorConnect!\n\n` +
        `Subjects: ${tutor.subjects?.join(', ')}\n` +
        (tutor.qualifications ? `Qualifications: ${tutor.qualifications}\n` : '') +
        (tutor.experience ? `Experience: ${tutor.experience} years\n` : '') +
        (tutor.hourlyRate ? `Rate: ₹${tutor.hourlyRate}/hour\n` : '');
      
      await Share.share({
        message: message,
        title: `${tutor.name} - Tutor Profile`,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share tutor profile');
    }
  };

  const handleCall = () => {
    if (tutor.phone) {
      Linking.openURL(`tel:${tutor.phone}`);
    } else {
      Alert.alert('No Phone Number', 'Phone number not available');
    }
  };

  const handleEmail = () => {
    if (tutor.email) {
      Linking.openURL(`mailto:${tutor.email}`);
    } else {
      Alert.alert('No Email', 'Email not available');
    }
  };

  const handleWhatsApp = async () => {
    if (!tutor.phone) {
      Alert.alert('No Phone Number', 'Phone number not available for WhatsApp');
      return;
    }

    try {
      // Clean phone number - remove all non-numeric characters
      let phone = tutor.phone.replace(/[^0-9+]/g, '');
      
      // Remove leading + if present (we'll add it back)
      if (phone.startsWith('+')) {
        phone = phone.substring(1);
      }
      
      // If phone doesn't start with country code, assume it's Indian (+91)
      // You can modify this based on your target market
      if (phone.length === 10) {
        phone = '91' + phone; // Add India country code
      } else if (phone.length < 10) {
        Alert.alert('Invalid Phone Number', 'Phone number seems incomplete. Please check the tutor\'s contact information.');
        return;
      }
      
      // Create WhatsApp URL
      const whatsappUrl = `https://wa.me/${phone}`;
      
      // Check if URL can be opened
      const canOpen = await Linking.canOpenURL(whatsappUrl);
      
      if (canOpen) {
        await Linking.openURL(whatsappUrl);
      } else {
        // Fallback: Try opening WhatsApp app directly
        const whatsappAppUrl = `whatsapp://send?phone=${phone}`;
        const canOpenApp = await Linking.canOpenURL(whatsappAppUrl);
        
        if (canOpenApp) {
          await Linking.openURL(whatsappAppUrl);
        } else {
          Alert.alert(
            'WhatsApp Not Available',
            'WhatsApp is not installed on your device. Please install WhatsApp to contact the tutor.',
            [
              { text: 'OK', onPress: () => {} }
            ]
          );
        }
      }
    } catch (error) {
      console.error('Error opening WhatsApp:', error);
      Alert.alert(
        'Error',
        'Failed to open WhatsApp. Please make sure WhatsApp is installed and try again.',
        [
          { text: 'OK', onPress: () => {} }
        ]
      );
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Surface style={styles.header} elevation={0}>
        <View style={styles.headerActions}>
          <IconButton
            icon={isFavorite(tutor.id) ? 'heart' : 'heart-outline'}
            iconColor={isFavorite(tutor.id) ? colors.error : '#fff'}
            size={28}
            onPress={() => toggleFavorite(tutor)}
            style={styles.favoriteButton}
          />
          <IconButton
            icon="share"
            iconColor="#fff"
            size={28}
            onPress={handleShare}
            style={styles.shareButton}
          />
        </View>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={64} color={colors.primary} />
          </View>
          <Text variant="headlineSmall" style={styles.name}>
            {tutor.name || 'Tutor'}
          </Text>
          {tutor.qualifications && (
            <Text variant="bodyLarge" style={styles.qualifications}>
              {tutor.qualifications}
            </Text>
          )}
        </View>
      </Surface>

      <View style={styles.content}>
        {tutor.subjects && tutor.subjects.length > 0 && (
          <Card style={styles.card} elevation={2}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Subjects Taught
              </Text>
              <Divider style={styles.divider} />
              <View style={styles.chipContainer}>
                {tutor.subjects.map((subject, index) => (
                  <Chip key={index} style={styles.chip} mode="flat">
                    {subject}
                  </Chip>
                ))}
              </View>
            </Card.Content>
          </Card>
        )}

        {tutor.experience && (
          <Card style={styles.card} elevation={2}>
            <Card.Content>
              <View style={styles.infoRow}>
                <Ionicons name="time" size={24} color={colors.primary} />
                <View style={styles.infoContent}>
                  <Text variant="titleSmall" style={styles.infoLabel}>
                    Experience
                  </Text>
                  <Text variant="bodyLarge" style={styles.infoValue}>
                    {tutor.experience} years
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        )}

        {tutor.bio && (
          <Card style={styles.card} elevation={2}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                About
              </Text>
              <Divider style={styles.divider} />
              <Text variant="bodyMedium" style={styles.bio}>
                {tutor.bio}
              </Text>
            </Card.Content>
          </Card>
        )}

        {tutor.location && (
          <Card style={styles.card} elevation={2}>
            <Card.Content>
              <View style={styles.infoRow}>
                <Ionicons name="location" size={24} color={colors.primary} />
                <View style={styles.infoContent}>
                  <Text variant="titleSmall" style={styles.infoLabel}>
                    Location
                  </Text>
                  <Text variant="bodyLarge" style={styles.infoValue}>
                    {tutor.location}
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        )}

        <Card style={styles.card} elevation={2}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Contact Information
            </Text>
            <Divider style={styles.divider} />

            {tutor.email && (
              <TouchableOpacity
                style={styles.contactRow}
                onPress={handleEmail}
              >
                <Ionicons name="mail" size={24} color={colors.primary} />
                <View style={styles.contactContent}>
                  <Text variant="titleSmall" style={styles.contactLabel}>
                    Email
                  </Text>
                  <Text variant="bodyMedium" style={styles.contactValue}>
                    {tutor.email}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            )}

            {tutor.phone && (
              <>
                <TouchableOpacity
                  style={styles.contactRow}
                  onPress={handleCall}
                >
                  <Ionicons name="call" size={24} color={colors.primary} />
                  <View style={styles.contactContent}>
                    <Text variant="titleSmall" style={styles.contactLabel}>
                      Phone
                    </Text>
                    <Text variant="bodyMedium" style={styles.contactValue}>
                      {tutor.phone}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                </TouchableOpacity>

                <Button
                  mode="contained"
                  onPress={handleWhatsApp}
                  style={styles.whatsappButton}
                  icon="chat"
                  buttonColor="#25D366"
                >
                  Contact via WhatsApp
                </Button>
              </>
            )}

            {!tutor.email && !tutor.phone && (
              <Text variant="bodyMedium" style={styles.noContact}>
                Contact information not available
              </Text>
            )}
          </Card.Content>
        </Card>

        {tutor.hourlyRate && (
          <Card style={styles.card} elevation={2}>
            <Card.Content>
              <View style={styles.infoRow}>
                <Ionicons name="cash" size={24} color={colors.primary} />
                <View style={styles.infoContent}>
                  <Text variant="titleSmall" style={styles.infoLabel}>
                    Hourly Rate
                  </Text>
                  <Text variant="bodyLarge" style={styles.infoValue}>
                    ₹{tutor.hourlyRate}/hour
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  favoriteButton: {
    margin: 0,
  },
  shareButton: {
    margin: 0,
  },
  avatarContainer: {
    alignItems: 'center',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  qualifications: {
    color: '#fff',
    opacity: 0.9,
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: colors.text,
  },
  divider: {
    marginBottom: 16,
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
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    color: colors.textSecondary,
    marginBottom: 4,
  },
  infoValue: {
    color: colors.text,
    fontWeight: '600',
  },
  bio: {
    color: colors.text,
    lineHeight: 22,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 16,
  },
  contactContent: {
    flex: 1,
  },
  contactLabel: {
    color: colors.textSecondary,
    marginBottom: 4,
  },
  contactValue: {
    color: colors.text,
    fontWeight: '500',
  },
  whatsappButton: {
    marginTop: 12,
  },
  noContact: {
    color: colors.textSecondary,
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 16,
  },
});

