import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const MOCK_USER = {
  id: '1',
  email: 'owner@example.com',
  alias: 'CoffeeShopOwner123',
  location: 'New York, NY',
  businessType: 'Coffee Shop',
  isCoach: false,
  coachStatus: 'PENDING',
  joinedDate: '2024-01-15',
  bio: 'Passionate about coffee and building community. Running my shop for 3 years now.',
};

const MOCK_ACTIVITY = {
  totalPosts: 47,
  totalComments: 128,
  roomsJoined: 3,
  helpfulVotes: 89,
};

const MOCK_RECENT_POSTS = [
  {
    id: '1',
    roomName: 'Coffee Shop Owners',
    title: 'How do you handle employee scheduling conflicts?',
    timestamp: '2 days ago',
    replies: 12,
  },
  {
    id: '2',
    roomName: 'Coffee Shop Owners',
    title: 'Best suppliers for organic coffee beans?',
    timestamp: '5 days ago',
    replies: 8,
  },
  {
    id: '3',
    roomName: 'Retail Store Owners',
    title: 'Thoughts on loyalty programs?',
    timestamp: '1 week ago',
    replies: 15,
  },
];

const MOCK_BADGES = [
  { id: '1', name: 'Active Contributor', icon: 'star', color: '#fbbf24' },
  { id: '2', name: 'Helpful Member', icon: 'heart', color: '#ef4444' },
  { id: '3', name: 'Early Adopter', icon: 'rocket', color: '#a90dca' },
];

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [activity, setActivity] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);
  const [badges, setBadges] = useState([]);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = () => {
    // Use mock data
    setUser(MOCK_USER);
    setActivity(MOCK_ACTIVITY);
    setRecentPosts(MOCK_RECENT_POSTS);
    setBadges(MOCK_BADGES);
  };

  const handleEditProfile = () => {
    navigation.navigate('Settings');
  };

  const handleShareProfile = () => {
    Alert.alert('Share Profile', 'Profile sharing coming soon!');
  };

  if (!user) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const memberSince = new Date(user.joinedDate).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user.alias.substring(0, 2).toUpperCase()}
            </Text>
          </View>
          {user.isCoach && user.coachStatus === 'APPROVED' && (
            <View style={styles.coachBadge}>
              <Ionicons name="shield-checkmark" size={16} color="#fff" />
            </View>
          )}
        </View>

        <Text style={styles.alias}>{user.alias}</Text>
        <View style={styles.locationContainer}>
          <Ionicons name="location-outline" size={16} color="#666" />
          <Text style={styles.location}>{user.location}</Text>
        </View>
        <Text style={styles.businessType}>{user.businessType}</Text>
        <Text style={styles.memberSince}>Member since {memberSince}</Text>

        {user.bio && (
          <Text style={styles.bio}>{user.bio}</Text>
        )}

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleEditProfile}>
            <Ionicons name="create-outline" size={18} color="#fff" />
            <Text style={styles.primaryButtonText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={handleShareProfile}>
            <Ionicons name="share-outline" size={18} color="#a90dca" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Activity Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Activity</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{activity.totalPosts}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{activity.totalComments}</Text>
            <Text style={styles.statLabel}>Comments</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{activity.roomsJoined}</Text>
            <Text style={styles.statLabel}>Rooms</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{activity.helpfulVotes}</Text>
            <Text style={styles.statLabel}>Helpful</Text>
          </View>
        </View>
      </View>

      {/* Badges */}
      {badges.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Badges</Text>
          <View style={styles.badgesContainer}>
            {badges.map((badge) => (
              <View key={badge.id} style={styles.badge}>
                <View style={[styles.badgeIcon, { backgroundColor: badge.color }]}>
                  <Ionicons name={badge.icon} size={20} color="#fff" />
                </View>
                <Text style={styles.badgeName}>{badge.name}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Coach Status */}
      {user.isCoach && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Coach Status</Text>
          <View style={styles.coachCard}>
            <View style={styles.coachCardHeader}>
              <Ionicons 
                name={
                  user.coachStatus === 'APPROVED' 
                    ? 'checkmark-circle' 
                    : user.coachStatus === 'REJECTED'
                    ? 'close-circle'
                    : 'time'
                } 
                size={24} 
                color={
                  user.coachStatus === 'APPROVED' 
                    ? '#22c55e' 
                    : user.coachStatus === 'REJECTED'
                    ? '#ef4444'
                    : '#f59e0b'
                } 
              />
              <Text style={styles.coachStatus}>
                {user.coachStatus === 'APPROVED' 
                  ? 'Approved Coach' 
                  : user.coachStatus === 'REJECTED'
                  ? 'Application Rejected'
                  : 'Application Pending'}
              </Text>
            </View>
            <Text style={styles.coachDescription}>
              {user.coachStatus === 'APPROVED'
                ? 'You can now be requested by business owners for coaching sessions.'
                : user.coachStatus === 'REJECTED'
                ? 'Your coach application was not approved. Contact support for details.'
                : 'Your application is being reviewed by our team.'}
            </Text>
          </View>
        </View>
      )}

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Posts</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          {recentPosts.map((post) => (
            <TouchableOpacity key={post.id} style={styles.postCard}>
              <View style={styles.postHeader}>
                <Text style={styles.roomName}>{post.roomName}</Text>
                <Text style={styles.postTimestamp}>{post.timestamp}</Text>
              </View>
              <Text style={styles.postTitle}>{post.title}</Text>
              <View style={styles.postFooter}>
                <View style={styles.replyCount}>
                  <Ionicons name="chatbubble-outline" size={14} color="#666" />
                  <Text style={styles.replyCountText}>{post.replies} replies</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <TouchableOpacity 
          style={styles.actionItem}
          onPress={() => navigation.navigate('Settings')}
        >
          <View style={styles.actionItemLeft}>
            <Ionicons name="settings-outline" size={22} color="#a90dca" />
            <Text style={styles.actionItemText}>Settings</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionItem}>
          <View style={styles.actionItemLeft}>
            <Ionicons name="notifications-outline" size={22} color="#a90dca" />
            <Text style={styles.actionItemText}>Notifications</Text>
          </View>
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>3</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionItem}>
          <View style={styles.actionItemLeft}>
            <Ionicons name="bookmark-outline" size={22} color="#a90dca" />
            <Text style={styles.actionItemText}>Saved Posts</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionItem}>
          <View style={styles.actionItemLeft}>
            <Ionicons name="help-circle-outline" size={22} color="#a90dca" />
            <Text style={styles.actionItemText}>Help & Support</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>
      </View>

      <View style={styles.footer} />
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#a90dca',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  coachBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#22c55e',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  alias: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#666',
  },
  businessType: {
    fontSize: 16,
    color: '#a90dca',
    fontWeight: '600',
    marginBottom: 4,
  },
  memberSince: {
    fontSize: 12,
    color: '#999',
    marginBottom: 16,
  },
  bio: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    paddingHorizontal: 16,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#a90dca',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: '#a90dca',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f9f5fb',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5d4e8',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#a90dca',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  badgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  badge: {
    alignItems: 'center',
    width: '30%',
  },
  badgeIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgeName: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  coachCard: {
    backgroundColor: '#f9f5fb',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5d4e8',
  },
  coachCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  coachStatus: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  coachDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  postCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  roomName: {
    fontSize: 12,
    color: '#a90dca',
    fontWeight: '600',
  },
  postTimestamp: {
    fontSize: 12,
    color: '#999',
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
    lineHeight: 22,
  },
  postFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  replyCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  replyCountText: {
    fontSize: 14,
    color: '#666',
  },
  actionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  actionItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  actionItemText: {
    fontSize: 16,
    color: '#000',
  },
  notificationBadge: {
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  notificationBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  footer: {
    height: 32,
  },
});