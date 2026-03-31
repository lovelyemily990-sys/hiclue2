import { useState } from "react";
import { X, Heart, Info, MapPin, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { mockProfiles, mockStories } from "../lib/mock-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner";

export function Discover() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showInfo, setShowInfo] = useState(false);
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
      setShowInfo(false);
    } else {
      toast("You've seen all profiles! Check back later.", {
        description: "New matches coming soon!"
      });
    }
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
              <h1 className="text-xl font-bold">Discover</h1>
            </div>
            <Sparkles className="w-6 h-6 text-pink-500" />
          </div>
        </div>
      </div>

      {/* Stories */}
      <div className="bg-white border-b">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex gap-4 overflow-x-auto">
            {mockStories.map((story) => (
              <button
                key={story.userId}
                className="flex flex-col items-center gap-1 flex-shrink-0"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 p-0.5">
                  <div className="w-full h-full rounded-full bg-white p-0.5">
                    <ImageWithFallback
                      src={story.avatar}
                      alt={story.fullname}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <span className="text-xs text-gray-600">{story.fullname.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Profile Card */}
      <div className="max-w-md mx-auto px-4 py-8">
        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Image */}
          <div className="relative aspect-[3/4]">
            <ImageWithFallback
              src={currentProfile.photos[0]}
              alt={currentProfile.fullname}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
            
            {/* Info Button */}
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg"
            >
              <Info className="w-5 h-5 text-gray-700" />
            </button>

            {/* Profile Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h2 className="text-3xl font-bold mb-2">
                {currentProfile.fullname}, {currentProfile.age}
              </h2>
              <div className="flex items-center gap-1 mb-3">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{currentProfile.location}</span>
              </div>
              {!showInfo && (
                <p className="text-sm line-clamp-2">{currentProfile.bio}</p>
              )}
            </div>
          </div>

          {/* Extended Info */}
          {showInfo && (
            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">About</h3>
                <p className="text-gray-700">{currentProfile.bio}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {currentProfile.interests.map((interest) => (
                    <Badge key={interest} variant="secondary">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <Button
            onClick={handlePass}
            size="lg"
            variant="outline"
            className="w-16 h-16 rounded-full border-2 border-gray-300 hover:border-gray-400"
          >
            <X className="w-8 h-8 text-gray-600" />
          </Button>
          <Button
            onClick={handleLike}
            size="lg"
            className="w-20 h-20 rounded-full bg-pink-500 hover:bg-pink-600"
          >
            <Heart className="w-10 h-10 fill-white" />
          </Button>
        </div>
      </div>
    </div>
  );
}
