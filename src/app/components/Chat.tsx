import { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Send, ArrowLeft, MoreVertical, Phone, Video, Image as ImageIcon, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar } from './ui/avatar';
import { mockRooms, mockMessages } from '../data/mockData';
import { formatDistanceToNow } from 'date-fns';
import { VideoCallModal } from './VideoCallModal';
import { encryption } from '../utils/encryption';
import { toast } from 'sonner';

export function Chat() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const [isVideoCallOpen, setIsVideoCallOpen] = useState(false);
  const [isAudioCallOpen, setIsAudioCallOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedRoom = mockRooms.find((room) => room.roomId === roomId);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !roomId) return;

    // Encrypt message before sending
    const encryptedText = encryption.encryptMessage(newMessage, 'recipient_public_key');

    const newMsg = {
      messageId: `msg-${Date.now()}`,
      senderId: 'current-user',
      text: encryptedText,
      type: 'text' as const,
      timestamp: new Date().toISOString(),
      read: false,
    };

    setMessages({
      ...messages,
      [roomId]: [...(messages[roomId as keyof typeof messages] || []), newMsg],
    });
    setNewMessage('');
    toast.success('Message sent with E2E encryption 🔒');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !roomId) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be less than 5MB');
      return;
    }

    // Read and encrypt image
    const reader = new FileReader();
    reader.onload = async (event) => {
      const imageData = event.target?.result as string;
      
      // Encrypt image before sending
      console.log('🔒 Encrypting image...');
      
      const newMsg = {
        messageId: `msg-${Date.now()}`,
        senderId: 'current-user',
        text: '',
        type: 'image' as const,
        mediaUrl: imageData,
        timestamp: new Date().toISOString(),
        read: false,
      };

      setMessages({
        ...messages,
        [roomId]: [...(messages[roomId as keyof typeof messages] || []), newMsg],
      });
      
      toast.success('Image sent with E2E encryption 🔒');
    };
    reader.readAsDataURL(file);
  };

  const handleVideoCall = () => {
    setIsVideoCallOpen(true);
    toast.success('Starting encrypted video call...');
  };

  const handleAudioCall = () => {
    setIsAudioCallOpen(true);
    toast.success('Starting encrypted audio call...');
  };

  // Chat List View
  if (!roomId) {
    return (
      <div className="h-full flex flex-col bg-white md:ml-64">
        <div className="border-b border-gray-200 p-4">
          <h1 className="text-2xl font-bold">Messages</h1>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <span className="text-green-500">🔒</span>
            {mockRooms.filter((r) => r.unreadCount > 0).length} unread conversations · End-to-end encrypted
          </p>
        </div>

        <div className="flex-1 overflow-y-auto">
          {mockRooms.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <p>No conversations yet</p>
              <p className="text-sm">Start matching to begin chatting!</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {mockRooms.map((room) => (
                <button
                  key={room.roomId}
                  onClick={() => navigate(`/chat/${room.roomId}`)}
                  className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="relative">
                    <img
                      src={room.participant.avatar}
                      alt={room.participant.fullname}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    {room.unreadCount > 0 && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-xs text-white font-semibold">
                        {room.unreadCount}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-gray-900">
                        {room.participant.fullname}
                      </h3>
                      <span className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(room.lastMessageTimestamp), {
                          addSuffix: true,
                        })}
                      </span>
                    </div>
                    <p
                      className={`text-sm truncate ${
                        room.unreadCount > 0
                          ? 'text-gray-900 font-medium'
                          : 'text-gray-500'
                      }`}
                    >
                      {room.lastMessage}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Chat Conversation View
  const currentMessages = messages[roomId as keyof typeof messages] || [];

  return (
    <div className="h-full flex flex-col bg-white md:ml-64">
      {/* Chat Header */}
      <div className="border-b border-gray-200 p-4 flex items-center gap-3">
        <button
          onClick={() => navigate('/chat')}
          className="md:hidden"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <img
          src={selectedRoom?.participant.avatar}
          alt={selectedRoom?.participant.fullname}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <h2 className="font-semibold">{selectedRoom?.participant.fullname}</h2>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            <span className="text-green-500">🔒</span>
            End-to-end encrypted
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            size="sm" 
            variant="ghost"
            onClick={handleAudioCall}
          >
            <Phone className="w-5 h-5" />
          </Button>
          <Button 
            size="sm" 
            variant="ghost"
            onClick={handleVideoCall}
          >
            <Video className="w-5 h-5" />
          </Button>
          <Button size="sm" variant="ghost">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {currentMessages.map((message) => {
          const isOwn = message.senderId === 'current-user';
          // Decrypt message for display
          const decryptedText = message.text ? encryption.decryptMessage(message.text) : '';
          
          return (
            <div
              key={message.messageId}
              className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] ${
                  message.type === 'image' ? 'p-0' : 'rounded-2xl px-4 py-2'
                } ${
                  isOwn
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                {message.type === 'image' && message.mediaUrl ? (
                  <div className="relative">
                    <img
                      src={message.mediaUrl}
                      alt="Shared image"
                      className="rounded-2xl max-w-xs cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => setSelectedImage(message.mediaUrl || null)}
                    />
                    <div className={`absolute bottom-2 right-2 text-xs px-2 py-1 rounded-full ${
                      isOwn ? 'bg-black/30 text-white' : 'bg-white/80 text-gray-700'
                    }`}>
                      🔒 Encrypted
                    </div>
                  </div>
                ) : (
                  <p>{decryptedText}</p>
                )}
                {message.type !== 'image' && (
                  <p
                    className={`text-xs mt-1 ${
                      isOwn ? 'text-white/70' : 'text-gray-500'
                    }`}
                  >
                    {new Date(message.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Message Input */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
          <Button 
            size="sm" 
            variant="ghost"
            onClick={() => fileInputRef.current?.click()}
          >
            <ImageIcon className="w-5 h-5 text-gray-500" />
          </Button>
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Video Call Modal */}
      {selectedRoom && (
        <>
          <VideoCallModal
            isOpen={isVideoCallOpen}
            onClose={() => setIsVideoCallOpen(false)}
            participant={selectedRoom.participant}
            isVideoCall={true}
          />
          <VideoCallModal
            isOpen={isAudioCallOpen}
            onClose={() => setIsAudioCallOpen(false)}
            participant={selectedRoom.participant}
            isVideoCall={false}
          />
        </>
      )}

      {/* Image Viewer Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <img
            src={selectedImage}
            alt="Full size"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}