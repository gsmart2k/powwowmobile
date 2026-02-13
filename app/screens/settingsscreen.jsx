import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const MOCK_USER = {
  id: '1',
  email: 'owner@example.com',
  alias: 'CoffeeShopOwner123',
  location: 'New York, NY',
  businessType: 'Coffee Shop',
  isCoach: false,
  coachStatus: 'PENDING',
};

export default function SettingsScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [alias, setAlias] = useState('');
  const [location, setLocation] = useState('');
  const [email, setEmail] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [anonymousMode, setAnonymousMode] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    // Use mock data for now
    setUser(MOCK_USER);
    setAlias(MOCK_USER.alias);
    setLocation(MOCK_USER.location);
    setEmail(MOCK_USER.email);
  };

  const handleSaveProfile = () => {
    Alert.alert('Success', 'Profile updated successfully!');
    // In real app, save to AsyncStorage or backend
  };

  const handleChangePassword = () => {
    Alert.alert('Change Password', 'This feature is coming soon!');
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
            navigation.replace('Auth');
          },
        },
      ]
    );
  };

  const handleSignOut = async () => {
    await AsyncStorage.removeItem('powwow_user');
    await AsyncStorage.removeItem('powwow_user_role');
    navigation.replace('Auth');
  };

  if (!user) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Profile Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile Information</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Display Name (Alias)</Text>
            <TextInput
              style={styles.input}
              value={alias}
              onChangeText={setAlias}
              placeholder="Your anonymous alias"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Location</Text>
            <TextInput
              style={styles.input}
              value={location}
              onChangeText={setLocation}
              placeholder="Your location"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Business Type</Text>
            <View style={styles.disabledInput}>
              <Text style={styles.disabledInputText}>{user.businessType}</Text>
            </View>
            <Text style={styles.hint}>Contact support to change business type</Text>
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={handleSaveProfile}>
            <Text style={styles.primaryButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>

        {/* Privacy & Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy & Notifications</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Anonymous Mode</Text>
              <Text style={styles.settingDescription}>
                Hide your identity in all rooms
              </Text>
            </View>
            <Switch
              value={anonymousMode}
              onValueChange={setAnonymousMode}
              trackColor={{ false: '#767577', true: '#d4a5dc' }}
              thumbColor={anonymousMode ? '#a90dca' : '#f4f3f4'}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Push Notifications</Text>
              <Text style={styles.settingDescription}>
                Get notified about new messages
              </Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#767577', true: '#d4a5dc' }}
              thumbColor={notifications ? '#a90dca' : '#f4f3f4'}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Email Notifications</Text>
              <Text style={styles.settingDescription}>
                Receive updates via email
              </Text>
            </View>
            <Switch
              value={emailNotifications}
              onValueChange={setEmailNotifications}
              trackColor={{ false: '#767577', true: '#d4a5dc' }}
              thumbColor={emailNotifications ? '#a90dca' : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Security Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleChangePassword}>
            <Ionicons name="lock-closed-outline" size={20} color="#a90dca" />
            <Text style={styles.secondaryButtonText}>Change Password</Text>
            <Ionicons name="chevron-forward" size={20} color="#a90dca" />
          </TouchableOpacity>
        </View>

        {/* Coach Status (if applicable) */}
        {user.isCoach && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Coach Status</Text>
            
            <View style={styles.coachCard}>
              <View style={styles.coachCardHeader}>
                <Ionicons name="shield-checkmark-outline" size={24} color="#a90dca" />
                <Text style={styles.coachCardTitle}>
                  Status: {user.coachStatus === 'APPROVED' ? 'Approved' : user.coachStatus === 'REJECTED' ? 'Rejected' : 'Pending'}
                </Text>
              </View>
              <Text style={styles.coachCardDescription}>
                {user.coachStatus === 'PENDING'
                  ? 'Your application is being reviewed by our team.'
                  : user.coachStatus === 'APPROVED'
                  ? 'You are approved to provide coaching services.'
                  : 'Your application was not approved. Contact support for details.'}
              </Text>
              <TouchableOpacity 
                style={styles.coachButton}
                onPress={() => navigation.navigate('CoachStatus')}
              >
                <Text style={styles.coachButtonText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>

          <TouchableOpacity style={styles.listItem}>
            <Text style={styles.listItemText}>Terms of Service</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.listItem}>
            <Text style={styles.listItemText}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.listItem}>
            <Text style={styles.listItemText}>Help & Support</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>

          <View style={styles.listItem}>
            <Text style={styles.listItemText}>App Version</Text>
            <Text style={styles.versionText}>1.0.0</Text>
          </View>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Text style={styles.dangerTitle}>Danger Zone</Text>

          <TouchableOpacity style={styles.dangerButton} onPress={handleSignOut}>
            <Ionicons name="log-out-outline" size={20} color="#dc2626" />
            <Text style={styles.dangerButtonText}>Sign Out</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dangerButton} onPress={handleDeleteAccount}>
            <Ionicons name="trash-outline" size={20} color="#dc2626" />
            <Text style={styles.dangerButtonText}>Delete Account</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2025 BusinessConnect. Anonymous support for real business owners.
          </Text>
        </View>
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#000',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  disabledInput: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  disabledInputText: {
    fontSize: 16,
    color: '#999',
  },
  hint: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  primaryButton: {
    backgroundColor: '#a90dca',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  secondaryButtonText: {
    flex: 1,
    fontSize: 16,
    color: '#a90dca',
    fontWeight: '500',
    marginLeft: 12,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
  },
  coachCard: {
    backgroundColor: '#f9f5fb',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e5d4e8',
  },
  coachCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  coachCardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#a90dca',
  },
  coachCardDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  coachButton: {
    backgroundColor: '#a90dca',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  coachButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  listItemText: {
    fontSize: 16,
    color: '#000',
  },
  versionText: {
    fontSize: 16,
    color: '#666',
  },
  dangerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#dc2626',
    marginBottom: 16,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fef2f2',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#fecaca',
    marginBottom: 12,
  },
  dangerButtonText: {
    fontSize: 16,
    color: '#dc2626',
    fontWeight: '500',
  },
  footer: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});