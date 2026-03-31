// Mock data for demonstration purposes
export const mockProfiles = [
  {
    userId: "1",
    fullname: "Emma Wilson",
    age: 26,
    location: "San Francisco, CA",
    bio: "Adventure seeker 🏔️ | Coffee enthusiast ☕ | Love traveling and trying new foods",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=1000&fit=crop"
    ],
    interests: ["Travel", "Photography", "Hiking", "Coffee"],
    gender: "female"
  },
  {
    userId: "2",
    fullname: "Jake Martinez",
    age: 28,
    location: "Los Angeles, CA",
    bio: "Fitness coach 💪 | Dog dad to Max 🐕 | Beach volleyball player",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop"
    ],
    interests: ["Fitness", "Dogs", "Beach", "Cooking"],
    gender: "male"
  },
  {
    userId: "3",
    fullname: "Sophie Chen",
    age: 25,
    location: "New York, NY",
    bio: "Artist & designer 🎨 | Gallery hopper | Brunch enthusiast 🥐",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=1000&fit=crop"
    ],
    interests: ["Art", "Design", "Museums", "Food"],
    gender: "female"
  },
  {
    userId: "4",
    fullname: "Michael Thompson",
    age: 30,
    location: "Chicago, IL",
    bio: "Software engineer 💻 | Jazz music lover 🎷 | Amateur chef",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&h=1000&fit=crop"
    ],
    interests: ["Technology", "Music", "Cooking", "Reading"],
    gender: "male"
  },
  {
    userId: "5",
    fullname: "Olivia Brown",
    age: 27,
    location: "Austin, TX",
    bio: "Marketing pro 📱 | Live music addict 🎸 | Taco connoisseur 🌮",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=800&h=1000&fit=crop"
    ],
    interests: ["Music", "Marketing", "Food", "Travel"],
    gender: "female"
  }
];

export const mockMatches = [
  {
    matchId: "m1",
    user: mockProfiles[0],
    matchedAt: "2026-03-24T10:30:00Z",
    score: 92
  },
  {
    matchId: "m2",
    user: mockProfiles[1],
    matchedAt: "2026-03-23T15:20:00Z",
    score: 88
  },
  {
    matchId: "m3",
    user: mockProfiles[2],
    matchedAt: "2026-03-22T18:45:00Z",
    score: 85
  }
];

export const mockChatRooms = [
  {
    roomId: "r1",
    participant: mockProfiles[0],
    lastMessage: "Hey! Would love to grab coffee sometime ☕",
    lastMessageTimestamp: "2026-03-25T09:15:00Z",
    unread: 2
  },
  {
    roomId: "r2",
    participant: mockProfiles[1],
    lastMessage: "That sounds like a great plan!",
    lastMessageTimestamp: "2026-03-24T20:30:00Z",
    unread: 0
  },
  {
    roomId: "r3",
    participant: mockProfiles[2],
    lastMessage: "Which gallery were you thinking about?",
    lastMessageTimestamp: "2026-03-24T14:22:00Z",
    unread: 1
  }
];

export const mockMessages = [
  {
    messageId: "msg1",
    senderId: "1",
    text: "Hi there! I saw we both love hiking 🏔️",
    timestamp: "2026-03-25T08:00:00Z",
    read: true
  },
  {
    messageId: "msg2",
    senderId: "current",
    text: "Yes! I just got back from Yosemite last week",
    timestamp: "2026-03-25T08:05:00Z",
    read: true
  },
  {
    messageId: "msg3",
    senderId: "1",
    text: "Oh wow! I've been wanting to go there. How was it?",
    timestamp: "2026-03-25T08:10:00Z",
    read: true
  },
  {
    messageId: "msg4",
    senderId: "current",
    text: "Absolutely stunning! The views from Glacier Point are unbelievable",
    timestamp: "2026-03-25T08:12:00Z",
    read: true
  },
  {
    messageId: "msg5",
    senderId: "1",
    text: "Hey! Would love to grab coffee sometime ☕",
    timestamp: "2026-03-25T09:15:00Z",
    read: false
  }
];

export const mockStories = [
  {
    userId: "1",
    fullname: "Emma Wilson",
    avatar: mockProfiles[0].avatar,
    stories: [
      {
        storyId: "s1",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1400&fit=crop",
        text: "Amazing hike today! 🏔️",
        createdAt: "2026-03-25T06:00:00Z"
      }
    ]
  },
  {
    userId: "2",
    fullname: "Jake Martinez",
    avatar: mockProfiles[1].avatar,
    stories: [
      {
        storyId: "s2",
        image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=1400&fit=crop",
        text: "Beach day 🏖️",
        createdAt: "2026-03-25T05:30:00Z"
      }
    ]
  },
  {
    userId: "3",
    fullname: "Sophie Chen",
    avatar: mockProfiles[2].avatar,
    stories: [
      {
        storyId: "s3",
        image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&h=1400&fit=crop",
        text: "New exhibit at MoMA 🎨",
        createdAt: "2026-03-25T04:00:00Z"
      }
    ]
  }
];
