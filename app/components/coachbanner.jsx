import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export default function CoachBanner({ coachName, timeRemaining }) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="shield-checkmark" size={20} color="#22c55e" />
        <View style={styles.textContainer}>
          <Text style={styles.title}>
            Coach {coachName} has joined the conversation
          </Text>
          <Text style={styles.subtitle}>
            {timeRemaining} minutes remaining in this session
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f0fdf4',
    borderBottomWidth: 1,
    borderBottomColor: '#bbf7d0',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#166534',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: '#15803d',
  },
});