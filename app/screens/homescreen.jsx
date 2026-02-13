import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

// Mock data
const MOCK_ROOMS = [
  {
    id: '1',
    name: 'Coffee Shop Owners',
    description: 'Connect with fellow coffee shop entrepreneurs',
    businessType: 'Coffee Shop',
    _count: { messages: 245, threads: 12 },
  },
  {
    id: '2',
    name: 'Restaurant Owners',
    description: 'Share experiences running restaurants',
    businessType: 'Restaurant',
    _count: { messages: 389, threads: 18 },
  },
  {
    id: '3',
    name: 'Retail Store Owners',
    description: 'Discuss retail challenges and solutions',
    businessType: 'Retail',
    _count: { messages: 156, threads: 9 },
  },
  {
    id: '4',
    name: 'Gym & Fitness Owners',
    description: 'Fitness business tips and support',
    businessType: 'Gym',
    _count: { messages: 203, threads: 15 },
  },
  {
    id: '5',
    name: 'Salon & Spa Owners',
    description: 'Beauty business owners community',
    businessType: 'Salon',
    _count: { messages: 178, threads: 11 },
  },
];

const MOCK_USER = {
  id: '1',
  email: 'owner@example.com',
  alias: 'CoffeeShopOwner123',
  location: 'New York, NY',
  businessType: 'Coffee Shop',
  isCoach: false,
  coachStatus: 'PENDING', // or 'APPROVED' or 'REJECTED'
};

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserAndRooms();
  }, []);

  const loadUserAndRooms = async () => {
    // Simulate loading delay
    setTimeout(async () => {
      try {
        // Try to get user from AsyncStorage, otherwise use mock
        const storedUser = await AsyncStorage.getItem('powwow_user');
        const userData = storedUser ? JSON.parse(storedUser) : MOCK_USER;
        
        setUser(userData);
        setRooms(MOCK_ROOMS);
        setLoading(false);
      } catch (err) {
        console.error('Error loading data:', err);
        // Use mock data on error
        setUser(MOCK_USER);
        setRooms(MOCK_ROOMS);
        setLoading(false);
      }
    }, 800);
  };

  const handleSignOut = async () => {
    await AsyncStorage.removeItem('powwow_user');
    await AsyncStorage.removeItem('powwow_user_role');
    navigation.replace('Auth');
  };

  if (loading || !user) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#a90dca" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  const primaryRoom = rooms.find((room) => room.businessType === user.businessType);
  const otherRooms = rooms.filter((room) => room.businessType !== user.businessType);

  return (
    <ScrollView style={styles.container}>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Welcome back, {user.alias}</Text>
          <Text style={styles.welcomeSubtitle}>
            Choose a room to start connecting with fellow business owners
          </Text>
        </View>

        {/* Coach Application Status */}
        {user.isCoach && (
          <View style={styles.coachStatusCard}>
            <View style={styles.coachStatusContent}>
              <Ionicons name="alert-circle-outline" size={20} color="#000" />
              <View style={styles.coachStatusText}>
                <Text style={styles.coachStatusTitle}>
                  Coach application status:{' '}
                  <Text style={styles.coachStatusBadge}>
                    {user.coachStatus === 'APPROVED'
                      ? 'Approved'
                      : user.coachStatus === 'REJECTED'
                      ? 'Rejected'
                      : 'Pending'}
                  </Text>
                </Text>
                <Text style={styles.coachStatusDescription}>
                  {user.coachStatus === 'PENDING'
                    ? "We're reviewing your application"
                    : user.coachStatus === 'APPROVED'
                    ? 'You can now be requested by business owners'
                    : 'Your application was not approved'}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.coachStatusButton}
              onPress={() => navigation.navigate('CoachStatus')}
            >
              <Text style={styles.coachStatusButtonText}>View Details</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Primary Room */}
        {primaryRoom ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your primary room</Text>
            <TouchableOpacity
              style={styles.primaryRoomCard}
              onPress={() => navigation.navigate('Room', { roomId: primaryRoom.id })}
            >
              <View style={styles.roomContent}>
                <View style={styles.roomHeader}>
                  <Text style={styles.primaryRoomTitle}>{primaryRoom.name}</Text>
                  <View style={styles.messageBadge}>
                    <View style={styles.greenDot} />
                    <Text style={styles.messageBadgeText}>
                      {primaryRoom._count?.messages || 0} messages
                    </Text>
                  </View>
                </View>
                <Text style={styles.primaryRoomDescription}>
                  {primaryRoom.description}
                </Text>
                <Text style={styles.primaryRoomThreads}>
                  {primaryRoom._count?.threads || 0} active threads
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="rgba(255,255,255,0.6)" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              No rooms found for your business type
            </Text>
            <View style={styles.noRoomCard}>
              <Text style={styles.noRoomText}>
                There are currently no rooms for {user.businessType} businesses. Check
                back soon or explore other rooms below.
              </Text>
              <TouchableOpacity
                style={styles.createRoomButton}
                onPress={() => navigation.navigate('CreateRoom')}
              >
                <Text style={styles.createRoomButtonText}>
                  Create a Room for {user.businessType}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Other Rooms */}
        {otherRooms.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Explore other rooms</Text>
            <View style={styles.roomsGrid}>
              {otherRooms.map((room) => (
                <TouchableOpacity
                  key={room.id}
                  style={styles.roomCard}
                  onPress={() => navigation.navigate('Room', { roomId: room.id })}
                >
                  <View style={styles.roomCardHeader}>
                    <Text style={styles.roomCardTitle}>{room.name}</Text>
                    <View style={styles.roomCardBadge}>
                      <Ionicons name="people-outline" size={12} color="#fff" />
                      <Text style={styles.roomCardBadgeText}>
                        {room._count?.messages || 0}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.roomCardDescription}>{room.description}</Text>
                  <Text style={styles.roomCardBusinessType}>
                    Business type: {room.businessType}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  logo: {
    width: 80,
    height: 80,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    padding: 8,
  },
  userBar: {
    backgroundColor: '#f9f9f9',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  userBarText: {
    fontSize: 14,
    color: '#666',
  },
  userBarName: {
    color: '#a90dca',
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  welcomeSection: {
    marginBottom: 24,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  coachStatusCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coachStatusContent: {
    flexDirection: 'row',
    gap: 12,
    flex: 1,
  },
  coachStatusText: {
    flex: 1,
  },
  coachStatusTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  coachStatusBadge: {
    textTransform: 'capitalize',
  },
  coachStatusDescription: {
    fontSize: 12,
    color: '#666',
  },
  coachStatusButton: {
    borderWidth: 1,
    borderColor: '#a90dca',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  coachStatusButtonText: {
    color: '#a90dca',
    fontSize: 12,
    fontWeight: '500',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  primaryRoomCard: {
    backgroundColor: '#a90dca',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  roomContent: {
    flex: 1,
  },
  roomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 8,
  },
  primaryRoomTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  messageBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22c55e',
  },
  messageBadgeText: {
    fontSize: 12,
    color: '#fff',
  },
  primaryRoomDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  primaryRoomThreads: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  noRoomCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 20,
  },
  noRoomText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  createRoomButton: {
    backgroundColor: '#a90dca',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  createRoomButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  roomsGrid: {
    gap: 16,
  },
  roomCard: {
    backgroundColor: '#a90dca',
    borderRadius: 12,
    padding: 20,
  },
  roomCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  roomCardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
    marginRight: 8,
  },
  roomCardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  roomCardBadgeText: {
    fontSize: 12,
    color: '#fff',
  },
  roomCardDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 12,
  },
  roomCardBusinessType: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
});