import { useState } from 'react';
import { X, Heart, Info, MapPin, Briefcase } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { mockProfiles } from '../data/mockData';
import { toast } from 'sonner';

export function Discovery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  const currentProfile = mockProfiles[currentIndex];

  const handleLike = () => {
    toast.success(`You liked ${currentProfile.fullname}! 💕`);
    nextProfile();
  };

  const handlePass = () => {
    nextProfile();
  };

  const nextProfile = () => {
    if (currentIndex < mockProfiles.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowDetails(false);
    } else {
      toast.info('No more profiles! Check back later.');
      setCurrentIndex(0);
    }
  };

  if (!currentProfile) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">No profiles available</p>
      </div>
    );
  }

  return (
    <div className="h-full flex items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-md">
        {/* Profile Card */}
        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Image */}
          <div className="relative h-96 md:h-[500px]">
            <img
              src={currentProfile.photos[0]}
              alt={currentProfile.fullname}
              className="w-full h-full object-cover"
            />
            
            {/* Info Button */}
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
            >
              <Info className="w-5 h-5 text-gray-700" />
            </button>

            {/* Gradient Overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent" />

            {/* Basic Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h2 className="text-3xl font-bold mb-1">
                {currentProfile.fullname}, {currentProfile.age}
              </h2>
              <div className="flex items-center gap-1 text-sm text-white/90">
                <MapPin className="w-4 h-4" />
                {currentProfile.location}
              </div>
              {currentProfile.distance && (
                <p className="text-sm text-white/80 mt-1">{currentProfile.distance}</p>
              )}
            </div>
          </div>

          {/* Details Panel */}
          {showDetails && (
            <div className="p-6 border-t border-gray-200">
              <p className="text-gray-700 mb-4">{currentProfile.bio}</p>
              
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {currentProfile.interests.map((interest) => (
                    <Badge key={interest} variant="secondary">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Photo Gallery */}
              {currentProfile.photos.length > 1 && (
                <div className="grid grid-cols-3 gap-2">
                  {currentProfile.photos.slice(1).map((photo, idx) => (
                    <img
                      key={idx}
                      src={photo}
                      alt={`${currentProfile.fullname} ${idx + 2}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="p-6 flex justify-center gap-6">
            <Button
              size="lg"
              variant="outline"
              onClick={handlePass}
              className="w-16 h-16 rounded-full border-2 border-gray-300 hover:border-red-500 hover:bg-red-50"
            >
              <X className="w-8 h-8 text-red-500" />
            </Button>
            <Button
              size="lg"
              onClick={handleLike}
              className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            >
              <Heart className="w-8 h-8 fill-white" />
            </Button>
          </div>
        </div>

        {/* Profile Counter */}
        <div className="text-center mt-4 text-sm text-gray-500">
          {currentIndex + 1} / {mockProfiles.length}
        </div>
      </div>
    </div>
  );
}
