import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import ChatMessage from '../components/chatmessage';
import CoachBanner from '../components/coachbanner';
import RequestCoachModal from '../components/requestCoachModal';

// Mock data
const MOCK_USER = {
  id: '1',
  email: 'owner@example.com',
  alias: 'CoffeeShopOwner123',
  location: 'New York, NY',
  businessType: 'Coffee Shop',
  isCoach: false,
  coachStatus: 'PENDING',
};

const MOCK_ROOM = {
  id: '1',
  name: 'Coffee Shop Owners',
  description: 'Connect with fellow coffee shop entrepreneurs',
  businessType: 'Coffee Shop',
};

const MOCK_MESSAGES = [
  {
    id: '1',
    content: 'Hey everyone! Just wondering how you all handle slow seasons?',
    userId: '2',
    user: { alias: 'BrewMaster456' },
    isCoach: false,
    createdAt: '2025-02-08T10:30:00Z',
  },
  {
    id: '2',
    content: "I usually run promotions during slow times. Happy hour works great!",
    userId: '1',
    user: { alias: 'CoffeeShopOwner123' },
    isCoach: false,
    createdAt: '2025-02-08T10:35:00Z',
  },
  {
    id: '3',
    content: "Great question! I'd recommend focusing on customer retention programs. Loyalty cards and seasonal menu items can help maintain steady traffic.",
    userId: '3',
    user: { alias: 'CoachSarah', isCoach: true },
    isCoach: true,
    createdAt: '2025-02-08T10:40:00Z',
  },
  {
    id: '4',
    content: 'Thanks for the advice! I never thought about seasonal menu items.',
    userId: '2',
    user: { alias: 'BrewMaster456' },
    isCoach: false,
    createdAt: '2025-02-08T10:45:00Z',
  },
];

export default function RoomScreen({ loggedinuser,route, navigation }) {
//   const { roomId } = route.params;
  const [user, setUser] = useState(null);
  const [room, setRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const [showCoachModal, setShowCoachModal] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const scrollViewRef = useRef(null);

  useEffect(() => {
    loadRoomData();
  }, []);

  const loadRoomData = () => {
    // Simulate loading with mock data
    setTimeout(() => {
      setUser(MOCK_USER);
      setRoom(MOCK_ROOM);
      setMessages(MOCK_MESSAGES);
      setLoading(false);
    }, 500);
  };

  const scrollToBottom = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  useEffect(() => {
    if (!loading) {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, loading]);

  const handleSendMessage = () => {
    if (!message.trim() || !user || !room) return;

    setSending(true);

    // Create new message
    const newMessage = {
      id: String(messages.length + 1),
      content: message.trim(),
      userId: user.id,
      user: { alias: user.alias },
      isCoach: user.isCoach && user.coachStatus === 'APPROVED',
      createdAt: new Date().toISOString(),
    };

    // Add message to list
    setMessages((prev) => [...prev, newMessage]);
    setMessage('');
    setSending(false);
    
    // Scroll to bottom after message is added
    setTimeout(scrollToBottom, 100);
  };

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      Alert.alert('Recording Stopped', 'Voice message feature coming soon!');
    } else {
      setIsRecording(true);
      Alert.alert('Recording', 'Voice recording started');
    }
  };

  if (loading || !user || !room) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#a90dca" />
        <Text style={styles.loadingText}>Loading room...</Text>
      </View>
    );
  }

  const isCoachActive = messages.some((m) => m.isCoach);
  const activeCoach = messages.find((m) => m.isCoach)?.user;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      {/* Header */}
      {/* <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.headerCenter}>
          <Text style={styles.roomName}>{room.name}</Text>
          <View style={styles.messageCount}>
            <Ionicons name="people-outline" size={12} color="rgba(255,255,255,0.7)" />
            <Text style={styles.messageCountText}>{messages.length} messages</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.requestCoachButton}
          onPress={() => setShowCoachModal(true)}
        >
          <Ionicons name="person-add-outline" size={20} color="#a90dca" />
        </TouchableOpacity>
      </View> */}

      {/* Coach Banner */}
      {isCoachActive && activeCoach && (
        <CoachBanner coachName={activeCoach.alias} timeRemaining={45} />
      )}

      {/* Messages Area */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        onContentSizeChange={scrollToBottom}
      >
        {messages.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              No messages yet. Start the conversation!
            </Text>
          </View>
        ) : (
          messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              isOwnMessage={msg.userId === user.id}
            />
          ))
        )}
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor="#999"
            value={message}
            onChangeText={setMessage}
            multiline
            maxHeight={100}
            editable={!sending}
          />
          <TouchableOpacity
            style={[
              styles.micButton,
              isRecording && styles.micButtonRecording,
            ]}
            onPress={toggleRecording}
            disabled={sending}
          >
            <Ionicons
              name="mic-outline"
              size={20}
              color={isRecording ? '#fff' : '#000'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.sendButton,
              (!message.trim() || sending) && styles.sendButtonDisabled,
            ]}
            onPress={handleSendMessage}
            disabled={!message.trim() || sending}
          >
            {sending ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Ionicons name="send" size={20} color="#fff" />
            )}
          </TouchableOpacity>
        </View>

        {isRecording && (
          <View style={styles.recordingIndicator}>
            <View style={styles.recordingDot} />
            <Text style={styles.recordingText}>
              Recording... Tap mic to stop
            </Text>
          </View>
        )}
      </View>

      {/* Request Coach Modal */}
      <RequestCoachModal
        visible={showCoachModal}
        onClose={() => setShowCoachModal(false)}
        roomId={room.id}
        userId={user.id}
      />
    </KeyboardAvoidingView>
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
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#a90dca',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: Platform.OS === 'ios' ? 50 : 12,
  },
  headerLeft: {
    width: 40,
  },
  backButton: {
    padding: 4,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  roomName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  messageCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  messageCountText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  requestCoachButton: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messagesContainer: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
  },
  inputContainer: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  micButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  micButtonRecording: {
    backgroundColor: '#ef4444',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#a90dca',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#d4a5dc',
    opacity: 0.5,
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
  },
  recordingText: {
    fontSize: 14,
    color: '#ef4444',
  },
});
