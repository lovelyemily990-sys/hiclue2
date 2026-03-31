import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Heart, Upload, Plus, X, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

const popularInterests = [
  'Photography', 'Travel', 'Music', 'Movies', 'Coffee',
  'Fitness', 'Cooking', 'Reading', 'Gaming', 'Art',
  'Dancing', 'Hiking', 'Yoga', 'Sports', 'Technology',
  'Fashion', 'Food', 'Pets', 'Writing', 'Outdoors',
];

export function ProfileSetup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    bio: '',
    photos: [] as string[],
    interests: [] as string[],
    customInterest: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const toggleInterest = (interest: string) => {
    if (formData.interests.includes(interest)) {
      setFormData({
        ...formData,
        interests: formData.interests.filter((i) => i !== interest),
      });
    } else {
      if (formData.interests.length < 10) {
        setFormData({
          ...formData,
          interests: [...formData.interests, interest],
        });
      } else {
        toast.error('You can select up to 10 interests');
      }
    }
  };

  const addCustomInterest = () => {
    if (formData.customInterest.trim()) {
      if (formData.interests.length < 10) {
        setFormData({
          ...formData,
          interests: [...formData.interests, formData.customInterest.trim()],
          customInterest: '',
        });
      } else {
        toast.error('You can select up to 10 interests');
      }
    }
  };

  const handlePhotoUpload = () => {
    // Mock photo upload
    const mockPhotoUrls = [
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    ];
    
    if (formData.photos.length < 6) {
      const newPhoto = mockPhotoUrls[formData.photos.length % mockPhotoUrls.length];
      setFormData({
        ...formData,
        photos: [...formData.photos, newPhoto],
      });
      toast.success('Photo added!');
    } else {
      toast.error('Maximum 6 photos allowed');
    }
  };

  const removePhoto = (index: number) => {
    setFormData({
      ...formData,
      photos: formData.photos.filter((_, i) => i !== index),
    });
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.bio.trim()) {
        toast.error('Please add a bio');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (formData.photos.length === 0) {
        toast.error('Please add at least one photo');
        return;
      }
      setStep(3);
    }
  };

  const handleComplete = () => {
    if (formData.interests.length < 3) {
      toast.error('Please select at least 3 interests');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      toast.success('Profile completed! 🎉');
      navigate('/discover');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Heart className="w-7 h-7 text-white fill-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            ConnectHeart
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Step {step} of 3
            </span>
            <span className="text-sm text-gray-500">{Math.round((step / 3) * 100)}% Complete</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-purple-600 transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Bio */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Tell us about yourself</h2>
              <p className="text-gray-600">
                Write a short bio that shows your personality
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Your Bio</Label>
              <Textarea
                id="bio"
                placeholder="Love traveling and exploring new places 🌍 Coffee enthusiast ☕ Always up for an adventure!"
                className="min-h-32 resize-none"
                maxLength={200}
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
              />
              <p className="text-sm text-gray-500 text-right">
                {formData.bio.length}/200 characters
              </p>
            </div>

            <Button
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            >
              Continue
            </Button>
          </div>
        )}

        {/* Step 2: Photos */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Add your photos</h2>
              <p className="text-gray-600">
                Upload at least 2 photos to show who you are
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {formData.photos.map((photo, index) => (
                <div key={index} className="relative aspect-square rounded-lg overflow-hidden group">
                  <img
                    src={photo}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => removePhoto(index)}
                    className="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                  {index === 0 && (
                    <div className="absolute bottom-2 left-2 bg-pink-500 text-white text-xs px-2 py-1 rounded-full">
                      Main Photo
                    </div>
                  )}
                </div>
              ))}

              {formData.photos.length < 6 && (
                <button
                  onClick={handlePhotoUpload}
                  className="aspect-square rounded-lg border-2 border-dashed border-gray-300 hover:border-pink-500 flex flex-col items-center justify-center gap-2 transition-colors group"
                >
                  <Upload className="w-8 h-8 text-gray-400 group-hover:text-pink-500" />
                  <span className="text-sm text-gray-500 group-hover:text-pink-500">
                    Add Photo
                  </span>
                </button>
              )}
            </div>

            <p className="text-sm text-gray-500 text-center">
              {formData.photos.length}/6 photos added
            </p>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleNext}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Interests */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">What are your interests?</h2>
              <p className="text-gray-600">
                Select at least 3 interests to help us find your perfect match
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {popularInterests.map((interest) => {
                const isSelected = formData.interests.includes(interest);
                return (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`px-4 py-2 rounded-full border-2 transition-all ${
                      isSelected
                        ? 'border-pink-500 bg-pink-50 text-pink-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    {interest}
                    {isSelected && (
                      <Check className="inline-block ml-1 w-4 h-4" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Custom Interest */}
            <div className="space-y-2">
              <Label>Add custom interest</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Type your own interest..."
                  value={formData.customInterest}
                  onChange={(e) =>
                    setFormData({ ...formData, customInterest: e.target.value })
                  }
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCustomInterest();
                    }
                  }}
                />
                <Button
                  onClick={addCustomInterest}
                  variant="outline"
                  size="icon"
                >
                  <Plus className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Selected Interests */}
            {formData.interests.length > 0 && (
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-medium mb-2">
                  Selected Interests ({formData.interests.length}/10)
                </p>
                <div className="flex flex-wrap gap-2">
                  {formData.interests.map((interest) => (
                    <Badge
                      key={interest}
                      variant="secondary"
                      className="text-sm px-3 py-1"
                    >
                      {interest}
                      <button
                        onClick={() => toggleInterest(interest)}
                        className="ml-2"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleComplete}
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
              >
                {isLoading ? 'Completing...' : 'Complete Profile'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
