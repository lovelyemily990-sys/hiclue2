import { useParams, Link } from 'react-router';
import { MapPin, Heart, MessageCircle, Settings as SettingsIcon, Edit } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useAuth } from '../contexts/AuthContext';
import { mockProfiles } from '../data/mockData';
import { SecurityStatusBadge } from './SecurityStatusBadge';

export function Profile() {
  const { userId } = useParams();
  const { user } = useAuth();

  // If no userId in params, show current user's profile
  const isOwnProfile = !userId || userId === user?.userId;
  
  const profile = isOwnProfile
    ? user?.profile
    : mockProfiles.find((p) => p.userId === userId);

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Profile not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-gray-50 md:ml-64">
      <div className="max-w-4xl mx-auto">
        {/* Cover Photo */}
        <div className="relative h-48 md:h-64 bg-gradient-to-r from-pink-500 to-purple-600">
          {profile.photos && profile.photos[0] && (
            <img
              src={profile.photos[0]}
              alt="Cover"
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Profile Info */}
        <div className="bg-white">
          <div className="px-4 md:px-8 pb-6">
            {/* Avatar & Basic Info */}
            <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-16 md:-mt-20 mb-6">
              <img
                src={profile.avatar}
                alt={profile.fullname}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg object-cover"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold">
                      {profile.fullname}
                      {profile.age && `, ${profile.age}`}
                    </h1>
                    {profile.location && (
                      <div className="flex items-center gap-1 text-gray-600 mt-1">
                        <MapPin className="w-4 h-4" />
                        <span>{profile.location}</span>
                      </div>
                    )}
                  </div>
                  {isOwnProfile && (
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons for other profiles */}
            {!isOwnProfile && (
              <div className="flex gap-3 mb-6">
                <Button className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                  <Heart className="w-5 h-5 mr-2" />
                  Like
                </Button>
                <Button variant="outline" className="flex-1">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Message
                </Button>
              </div>
            )}

            {/* Bio */}
            {profile.bio && (
              <div className="mb-6">
                <p className="text-gray-700">{profile.bio}</p>
              </div>
            )}

            {/* Tabs */}
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="w-full justify-start border-b border-gray-200 bg-transparent h-auto p-0 rounded-none">
                <TabsTrigger
                  value="about"
                  className="data-[state=active]:border-b-2 data-[state=active]:border-pink-500 rounded-none"
                >
                  About
                </TabsTrigger>
                <TabsTrigger
                  value="photos"
                  className="data-[state=active]:border-b-2 data-[state=active]:border-pink-500 rounded-none"
                >
                  Photos
                </TabsTrigger>
                <TabsTrigger
                  value="interests"
                  className="data-[state=active]:border-b-2 data-[state=active]:border-pink-500 rounded-none"
                >
                  Interests
                </TabsTrigger>
              </TabsList>

              <TabsContent value="about" className="mt-6">
                <div className="space-y-4">
                  {/* Security Status Badge - Only for own profile */}
                  {isOwnProfile && (
                    <div>
                      <SecurityStatusBadge />
                    </div>
                  )}

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">About Me</h3>
                    <p className="text-gray-700">
                      {profile.bio || 'No bio yet'}
                    </p>
                  </div>
                  {profile.location && (
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
                      <div className="flex items-center gap-2 text-gray-700">
                        <MapPin className="w-4 h-4" />
                        {profile.location}
                      </div>
                    </div>
                  )}

                  {/* Quick link to security settings */}
                  {isOwnProfile && (
                    <div className="pt-4">
                      <Link to="/settings">
                        <Button variant="outline" className="w-full">
                          <SettingsIcon className="w-4 h-4 mr-2" />
                          Manage Security Settings
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="photos" className="mt-6">
                {profile.photos && profile.photos.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {profile.photos.map((photo, idx) => (
                      <img
                        key={idx}
                        src={photo}
                        alt={`Photo ${idx + 1}`}
                        className="w-full aspect-square object-cover rounded-lg"
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No photos yet</p>
                )}
              </TabsContent>

              <TabsContent value="interests" className="mt-6">
                {profile.interests && profile.interests.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {profile.interests.map((interest) => (
                      <Badge
                        key={interest}
                        variant="secondary"
                        className="text-base py-2 px-4"
                      >
                        {interest}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No interests listed</p>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
