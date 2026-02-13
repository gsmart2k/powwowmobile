import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const MOCK_COACHES = [
  {
    id: '1',
    alias: 'CoachSarah',
    specialties: ['Customer Retention', 'Marketing', 'Operations'],
    rating: 4.8,
    sessionsCompleted: 127,
  },
  {
    id: '2',
    alias: 'BusinessMentorMike',
    specialties: ['Financial Planning', 'Growth Strategy', 'Team Building'],
    rating: 4.9,
    sessionsCompleted: 203,
  },
  {
    id: '3',
    alias: 'CoachEmily',
    specialties: ['Social Media', 'Branding', 'Customer Service'],
    rating: 4.7,
    sessionsCompleted: 89,
  },
];

export default function RequestCoachModal({ visible, onClose, roomId, userId }) {
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [message, setMessage] = useState('');

  const handleRequestCoach = () => {
    if (!selectedCoach) {
      Alert.alert('Error', 'Please select a coach');
      return;
    }

    Alert.alert(
      'Success',
      `Coach request sent to ${selectedCoach.alias}!`,
      [{ text: 'OK', onPress: onClose }]
    );

    // Reset state
    setSelectedCoach(null);
    setMessage('');
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Request a Coach</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView style={styles.content}>
            <Text style={styles.subtitle}>
              Select a coach to invite to this conversation
            </Text>

            {/* Coaches List */}
            <View style={styles.coachesList}>
              {MOCK_COACHES.map((coach) => (
                <TouchableOpacity
                  key={coach.id}
                  style={[
                    styles.coachCard,
                    selectedCoach?.id === coach.id && styles.coachCardSelected,
                  ]}
                  onPress={() => setSelectedCoach(coach)}
                >
                  <View style={styles.coachHeader}>
                    <View style={styles.coachAvatar}>
                      <Text style={styles.coachAvatarText}>
                        {coach.alias.substring(0, 2).toUpperCase()}
                      </Text>
                    </View>
                    <View style={styles.coachInfo}>
                      <Text style={styles.coachName}>{coach.alias}</Text>
                      <View style={styles.coachRating}>
                        <Ionicons name="star" size={14} color="#fbbf24" />
                        <Text style={styles.coachRatingText}>
                          {coach.rating} • {coach.sessionsCompleted} sessions
                        </Text>
                      </View>
                    </View>
                    {selectedCoach?.id === coach.id && (
                      <Ionicons name="checkmark-circle" size={24} color="#a90dca" />
                    )}
                  </View>
                  <View style={styles.specialtiesContainer}>
                    {coach.specialties.map((specialty, index) => (
                      <View key={index} style={styles.specialtyTag}>
                        <Text style={styles.specialtyText}>{specialty}</Text>
                      </View>
                    ))}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* Optional Message */}
            <View style={styles.messageSection}>
              <Text style={styles.messageLabel}>
                Add a message (optional)
              </Text>
              <TextInput
                style={styles.messageInput}
                placeholder="Describe what you need help with..."
                placeholderTextColor="#999"
                value={message}
                onChangeText={setMessage}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </ScrollView>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onClose}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.requestButton,
                !selectedCoach && styles.requestButtonDisabled,
              ]}
              onPress={handleRequestCoach}
              disabled={!selectedCoach}
            >
              <Text style={styles.requestButtonText}>Send Request</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  coachesList: {
    gap: 12,
    marginBottom: 24,
  },
  coachCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  coachCardSelected: {
    borderColor: '#a90dca',
    backgroundColor: '#f9f5fb',
  },
  coachHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  coachAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#a90dca',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  coachAvatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  coachInfo: {
    flex: 1,
  },
  coachName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  coachRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  coachRatingText: {
    fontSize: 12,
    color: '#666',
  },
  specialtiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  specialtyTag: {
    backgroundColor: '#e5d4e8',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  specialtyText: {
    fontSize: 12,
    color: '#a90dca',
    fontWeight: '500',
  },
  messageSection: {
    marginBottom: 16,
  },
  messageLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  messageInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  requestButton: {
    flex: 1,
    backgroundColor: '#a90dca',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  requestButtonDisabled: {
    backgroundColor: '#d4a5dc',
    opacity: 0.5,
  },
  requestButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});