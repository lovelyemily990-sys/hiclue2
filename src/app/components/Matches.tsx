import { Link } from 'react-router';
import { Heart, MessageCircle, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { mockMatches } from '../data/mockData';
import { formatDistanceToNow } from 'date-fns';

export function Matches() {
  return (
    <div className="min-h-full bg-gray-50 md:ml-64">
      <div className="max-w-6xl mx-auto p-4 md:p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Your Matches</h1>
          <p className="text-gray-600">
            {mockMatches.length} people who liked you back! 💕
          </p>
        </div>

        {/* Match Success Banner */}
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-6 h-6" />
            <h2 className="text-xl font-bold">Congratulations!</h2>
          </div>
          <p className="text-white/90">
            You have {mockMatches.length} new matches. Start a conversation and get to know each other!
          </p>
        </div>

        {/* Matches Grid */}
        {mockMatches.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No matches yet</h3>
            <p className="text-gray-500 mb-6">
              Keep swiping to find your perfect match!
            </p>
            <Link to="/discover">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                Start Discovering
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockMatches.map((match) => (
              <div
                key={match.userId}
                className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Match Image */}
                <div className="relative h-64">
                  <img
                    src={match.avatar}
                    alt={match.fullname}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                    <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                    <span className="text-sm font-semibold text-gray-900">
                      {match.score}%
                    </span>
                  </div>
                </div>

                {/* Match Info */}
                <div className="p-4">
                  <h3 className="text-xl font-bold mb-1">{match.fullname}</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Matched {formatDistanceToNow(new Date(match.matchedAt), { addSuffix: true })}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link to={`/profile/${match.userId}`} className="flex-1">
                      <Button variant="outline" className="w-full">
                        View Profile
                      </Button>
                    </Link>
                    <Link to="/chat" className="flex-1">
                      <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Chat
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-12 bg-blue-50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-3 text-blue-900">💡 Tips for Great Conversations</h3>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-start gap-2">
              <span className="font-semibold min-w-[20px]">1.</span>
              <span>Ask about their interests mentioned in their profile</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-semibold min-w-[20px]">2.</span>
              <span>Be genuine and show your personality</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-semibold min-w-[20px]">3.</span>
              <span>Suggest a fun activity you could do together</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
