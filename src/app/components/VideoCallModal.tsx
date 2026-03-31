import { useState, useEffect, useRef } from 'react';
import { X, Mic, MicOff, Video, VideoOff, Phone, PhoneOff, Maximize2, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent } from './ui/dialog';

interface VideoCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  participant: {
    fullname: string;
    avatar: string;
  };
  isVideoCall?: boolean;
}

export function VideoCallModal({ isOpen, onClose, participant, isVideoCall = true }: VideoCallModalProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [callStatus, setCallStatus] = useState<'connecting' | 'connected' | 'ended'>('connecting');
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Simulate call connecting
      const connectTimer = setTimeout(() => {
        setCallStatus('connected');
        startLocalVideo();
      }, 2000);

      return () => clearTimeout(connectTimer);
    }
  }, [isOpen]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (callStatus === 'connected') {
      timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [callStatus]);

  const startLocalVideo = async () => {
    if (isVideoCall && localVideoRef.current) {
      try {
        // In production, use: navigator.mediaDevices.getUserMedia()
        // For demo, we'll use a placeholder
        console.log('📹 Video stream started');
      } catch (error) {
        console.error('Error accessing camera:', error);
      }
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    setCallStatus('ended');
    onClose();
    setCallDuration(0);
    setIsMuted(false);
    setIsVideoOff(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 bg-gray-900 border-0">
        <div className="relative h-[600px] flex flex-col">
          {/* Remote Video (or Audio Call Screen) */}
          <div className="flex-1 relative bg-gradient-to-br from-gray-800 to-gray-900">
            {isVideoCall ? (
              <div className="w-full h-full flex items-center justify-center">
                <video
                  ref={remoteVideoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  playsInline
                />
                {/* Placeholder for demo */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src={participant.avatar}
                    alt={participant.fullname}
                    className="w-48 h-48 rounded-full object-cover border-4 border-white/20"
                  />
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <img
                  src={participant.avatar}
                  alt={participant.fullname}
                  className="w-48 h-48 rounded-full object-cover border-4 border-white/20 mb-6"
                />
                <h2 className="text-3xl font-bold text-white mb-2">{participant.fullname}</h2>
              </div>
            )}

            {/* Status Badge */}
            <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center gap-2">
              {callStatus === 'connecting' ? (
                <>
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                  <span>Connecting...</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  <span>{formatDuration(callDuration)}</span>
                </>
              )}
            </div>

            {/* Encryption Badge */}
            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm flex items-center gap-1">
              🔒 <span>End-to-end encrypted</span>
            </div>

            {/* Local Video (Picture-in-Picture) */}
            {isVideoCall && !isVideoOff && (
              <div className="absolute bottom-20 right-4 w-40 h-32 bg-gray-800 rounded-lg overflow-hidden border-2 border-white/20">
                <video
                  ref={localVideoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  playsInline
                  muted
                />
                {/* Placeholder for demo */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-600/20 flex items-center justify-center">
                  <span className="text-white text-xs">You</span>
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="bg-gray-900 px-8 py-6 flex items-center justify-center gap-4">
            {/* Mute */}
            <Button
              size="lg"
              variant="ghost"
              onClick={() => setIsMuted(!isMuted)}
              className={`w-14 h-14 rounded-full ${
                isMuted
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gray-700 hover:bg-gray-600 text-white'
              }`}
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </Button>

            {/* Video Toggle (for video calls only) */}
            {isVideoCall && (
              <Button
                size="lg"
                variant="ghost"
                onClick={() => setIsVideoOff(!isVideoOff)}
                className={`w-14 h-14 rounded-full ${
                  isVideoOff
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-gray-700 hover:bg-gray-600 text-white'
                }`}
              >
                {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
              </Button>
            )}

            {/* End Call */}
            <Button
              size="lg"
              onClick={handleEndCall}
              className="w-14 h-14 rounded-full bg-red-500 hover:bg-red-600"
            >
              <PhoneOff className="w-6 h-6" />
            </Button>

            {/* Message */}
            <Button
              size="lg"
              variant="ghost"
              className="w-14 h-14 rounded-full bg-gray-700 hover:bg-gray-600 text-white"
            >
              <MessageSquare className="w-6 h-6" />
            </Button>

            {/* Fullscreen */}
            <Button
              size="lg"
              variant="ghost"
              className="w-14 h-14 rounded-full bg-gray-700 hover:bg-gray-600 text-white"
            >
              <Maximize2 className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
