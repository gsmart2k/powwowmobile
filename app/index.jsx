import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// Your screen components
import { TouchableOpacity, View } from 'react-native';
import ChatScreen from './screens/chatscreen';
import HomeScreen from './screens/homescreen';
import ProfileScreen from './screens/profilescreen';
import SettingsScreen from './screens/settingsscreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
      <Tab.Navigator
  screenOptions={({ route }) => ({
    headerShown: true,
    headerStyle: {
      backgroundColor: '#a90dca',
    },
    headerTintColor: '#fff',
    tabBarIcon: ({ focused, color, size }) => {
      let iconName;

      if (route.name === 'Home') {
        iconName = focused ? 'home' : 'home-outline';
      } else if (route.name === 'Profile') {
        iconName = focused ? 'person' : 'person-outline';
      } else if (route.name === 'Chat Room') {
        iconName = focused ? 'Chat' : 'chat-outline';
      } else if (route.name === 'Settings') {
        iconName = focused ? 'settings' : 'settings-outline';
      }

      return <Ionicons name={iconName} size={size} color={color} />;
    },
    tabBarActiveTintColor: '#a90dca',
    tabBarInactiveTintColor: 'gray',
  })}
>
       <Tab.Screen 
  name="Home" 
  component={HomeScreen}
  options={({ navigation }) => ({
    headerStyle: {
      backgroundColor: '#a90dca',
    },
    headerTintColor: '#fff',
    headerRight: () => (
      <View style={{ flexDirection: 'row', gap: 16, marginRight: 16 }}>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <Ionicons name="settings-outline" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={async () => {
          await AsyncStorage.removeItem('powwow_user');
          await AsyncStorage.removeItem('powwow_user_role');
          navigation.replace('Auth');
        }}>
          <Ionicons name="log-out-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    ),
    tabBarIcon: ({ focused, color, size }) => (
      <Ionicons 
        name={focused ? 'home' : 'home-outline'} 
        size={size} 
        color={color} 
      />
    ),
  })}
/>
        <Tab.Screen 
  name="Chat Room" 
  component={ChatScreen}
  options={({ navigation }) => ({
    headerStyle: {
      backgroundColor: '#a90dca',
    },
    headerTintColor: '#fff',
    headerRight: () => (
      <View style={{ flexDirection: 'row', gap: 16, marginRight: 16 }}>
        <TouchableOpacity onPress={async () => {
          await AsyncStorage.removeItem('powwow_user');
          await AsyncStorage.removeItem('powwow_user_role');
          navigation.replace('Auth');
        }}>
          <Ionicons name="person-add-outline" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    ),
    tabBarIcon: ({ focused, color, size }) => (
      <Ionicons 
        name={focused ? 'chat' : 'chat-outline'} 
        size={size} 
        color={color} 
      />
    ),
  })}
/>
        <Tab.Screen name="Profile" component={ProfileScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    
  );
}
