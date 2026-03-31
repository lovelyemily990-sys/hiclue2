import { Link } from 'react-router';
import { Heart, MessageCircle, Sparkles, Shield, Lock, Zap, Users } from 'lucide-react';
import { Button } from './ui/button';
import { mockStories } from '../data/mockData';
import { motion } from 'motion/react';

export function Landing() {
  return (
    <div className="min-h-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 bg-clip-text text-transparent">
            Find Your Perfect Match
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with people who share your interests, passions, and values. Your next great adventure starts here.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/discover">
              <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                <Heart className="w-5 h-5 mr-2" />
                Start Matching
              </Button>
            </Link>
            <Link to="/chat">
              <Button size="lg" variant="outline">
                <MessageCircle className="w-5 h-5 mr-2" />
                View Messages
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stories Section */}
      <section className="py-8 px-4 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-lg font-semibold mb-4">Stories</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {mockStories.map((story) => (
              <button
                key={story.userId}
                className="flex-shrink-0 flex flex-col items-center gap-2"
              >
                <div
                  className={`w-20 h-20 rounded-full p-1 ${
                    story.hasNew
                      ? 'bg-gradient-to-tr from-pink-500 to-purple-600'
                      : 'bg-gray-200'
                  }`}
                >
                  <img
                    src={story.avatar}
                    alt={story.fullname}
                    className="w-full h-full rounded-full object-cover border-2 border-white"
                  />
                </div>
                <span className="text-xs text-gray-700">{story.fullname}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose ConnectHeart?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Matching</h3>
              <p className="text-gray-600">
                Our algorithm finds people who truly match your interests and personality.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Messaging</h3>
              <p className="text-gray-600">
                Start conversations with your matches instantly and build meaningful connections.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
              <p className="text-gray-600">
                Your privacy and safety are our top priorities. Chat with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-pink-500 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">10K+</div>
              <div className="text-pink-100">Active Users</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">5K+</div>
              <div className="text-pink-100">Matches Made</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-pink-100">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Find Your Match?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of people who have found meaningful connections.
          </p>
          <Link to="/discover">
            <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
              <Heart className="w-5 h-5 mr-2" />
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
