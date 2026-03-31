import { Link } from "react-router";
import { Search } from "lucide-react";
import { Input } from "../components/ui/input";
import { mockChatRooms } from "../lib/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { formatDistanceToNow } from "date-fns";

export function Chat() {
  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold mb-4">Messages</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search conversations..."
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="max-w-md mx-auto">
        {mockChatRooms.map((room) => (
          <Link
            key={room.roomId}
            to={`/chat/${room.roomId}`}
            className="flex items-center gap-4 p-4 border-b hover:bg-gray-50 transition-colors"
          >
            <div className="relative">
              <ImageWithFallback
                src={room.participant.avatar}
                alt={room.participant.fullname}
                className="w-14 h-14 rounded-full object-cover"
              />
              {room.unread > 0 && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                  {room.unread}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-gray-900 truncate">
                  {room.participant.fullname}
                </h3>
                <span className="text-xs text-gray-500">
                  {formatDistanceToNow(new Date(room.lastMessageTimestamp), { addSuffix: true })}
                </span>
              </div>
              <p className={`text-sm truncate ${room.unread > 0 ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
                {room.lastMessage}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {mockChatRooms.length === 0 && (
        <div className="max-w-md mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No messages yet</h3>
          <p className="text-gray-600">
            Start matching with people to begin conversations!
          </p>
        </div>
      )}
    </div>
  );
}
