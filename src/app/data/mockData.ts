export const mockProfiles = [
  {
    userId: 'user-1',
    fullname: 'Emma',
    age: 26,
    bio: 'Adventure seeker 🏔️ | Dog lover 🐕 | Coffee enthusiast ☕',
    avatar: 'https://images.unsplash.com/photo-1762833656874-771c87d26c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    location: 'Brooklyn, NY',
    interests: ['Hiking', 'Photography', 'Coffee', 'Dogs'],
    photos: [
      'https://images.unsplash.com/photo-1762833656874-771c87d26c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      'https://images.unsplash.com/photo-1664813495783-a7b19be83624?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      'https://images.unsplash.com/photo-1667857853419-fc7aa7fdbef6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    ],
    distance: '2 miles away',
  },
  {
    userId: 'user-2',
    fullname: 'James',
    age: 29,
    bio: 'Foodie | Guitarist 🎸 | Marathon runner 🏃',
    avatar: 'https://images.unsplash.com/photo-1543132220-e7fef0b974e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    location: 'Manhattan, NY',
    interests: ['Music', 'Running', 'Cooking', 'Travel'],
    photos: [
      'https://images.unsplash.com/photo-1543132220-e7fef0b974e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      'https://images.unsplash.com/photo-1548376344-7673d1e1d485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    ],
    distance: '5 miles away',
  },
  {
    userId: 'user-3',
    fullname: 'Sophia',
    age: 24,
    bio: 'Artist 🎨 | Yoga instructor | Beach lover 🌊',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    location: 'Queens, NY',
    interests: ['Art', 'Yoga', 'Beach', 'Meditation'],
    photos: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600',
    ],
    distance: '8 miles away',
  },
  {
    userId: 'user-4',
    fullname: 'Michael',
    age: 31,
    bio: 'Tech entrepreneur | Rock climbing | Sushi aficionado 🍣',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    location: 'Williamsburg, NY',
    interests: ['Technology', 'Climbing', 'Sushi', 'Startups'],
    photos: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600',
      'https://images.unsplash.com/photo-1671972827888-b967e81b0f35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    ],
    distance: '3 miles away',
  },
];

export const mockMatches = [
  {
    userId: 'user-1',
    fullname: 'Emma',
    avatar: 'https://images.unsplash.com/photo-1762833656874-771c87d26c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    matchedAt: '2026-03-24T10:30:00Z',
    score: 92,
  },
  {
    userId: 'user-2',
    fullname: 'James',
    avatar: 'https://images.unsplash.com/photo-1543132220-e7fef0b974e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    matchedAt: '2026-03-23T15:20:00Z',
    score: 88,
  },
  {
    userId: 'user-3',
    fullname: 'Sophia',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    matchedAt: '2026-03-22T09:15:00Z',
    score: 85,
  },
];

export const mockRooms = [
  {
    roomId: 'room-1',
    participant: {
      userId: 'user-1',
      fullname: 'Emma',
      avatar: 'https://images.unsplash.com/photo-1762833656874-771c87d26c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    },
    lastMessage: 'That sounds amazing! When are you free?',
    lastMessageTimestamp: '2026-03-25T11:30:00Z',
    unreadCount: 2,
  },
  {
    roomId: 'room-2',
    participant: {
      userId: 'user-2',
      fullname: 'James',
      avatar: 'https://images.unsplash.com/photo-1543132220-e7fef0b974e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    },
    lastMessage: 'Hey! How was your weekend?',
    lastMessageTimestamp: '2026-03-25T09:15:00Z',
    unreadCount: 0,
  },
  {
    roomId: 'room-3',
    participant: {
      userId: 'user-3',
      fullname: 'Sophia',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    },
    lastMessage: 'I love that coffee shop too!',
    lastMessageTimestamp: '2026-03-24T16:45:00Z',
    unreadCount: 1,
  },
];

export const mockMessages = {
  'room-1': [
    {
      messageId: 'msg-1',
      senderId: 'current-user',
      text: 'Hey! I saw you love hiking too!',
      type: 'text',
      timestamp: '2026-03-25T10:00:00Z',
      read: true,
    },
    {
      messageId: 'msg-2',
      senderId: 'user-1',
      text: 'Yes! I go almost every weekend 🏔️',
      type: 'text',
      timestamp: '2026-03-25T10:05:00Z',
      read: true,
    },
    {
      messageId: 'msg-3',
      senderId: 'current-user',
      text: 'That\'s awesome! Have you been to Bear Mountain?',
      type: 'text',
      timestamp: '2026-03-25T10:10:00Z',
      read: true,
    },
    {
      messageId: 'msg-4',
      senderId: 'user-1',
      text: 'Not yet, but it\'s on my list!',
      type: 'text',
      timestamp: '2026-03-25T11:00:00Z',
      read: true,
    },
    {
      messageId: 'msg-5',
      senderId: 'user-1',
      text: 'That sounds amazing! When are you free?',
      type: 'text',
      timestamp: '2026-03-25T11:30:00Z',
      read: false,
    },
  ],
  'room-2': [
    {
      messageId: 'msg-6',
      senderId: 'user-2',
      text: 'Hey! How was your weekend?',
      type: 'text',
      timestamp: '2026-03-25T09:15:00Z',
      read: true,
    },
    {
      messageId: 'msg-7',
      senderId: 'current-user',
      text: 'It was great! Went to a concert',
      type: 'text',
      timestamp: '2026-03-25T09:20:00Z',
      read: true,
    },
  ],
  'room-3': [
    {
      messageId: 'msg-8',
      senderId: 'current-user',
      text: 'The coffee shop on 5th Ave is amazing!',
      type: 'text',
      timestamp: '2026-03-24T16:00:00Z',
      read: true,
    },
    {
      messageId: 'msg-9',
      senderId: 'user-3',
      text: 'I love that coffee shop too!',
      type: 'text',
      timestamp: '2026-03-24T16:45:00Z',
      read: false,
    },
  ],
};

export const mockStories = [
  {
    userId: 'user-1',
    fullname: 'Emma',
    avatar: 'https://images.unsplash.com/photo-1762833656874-771c87d26c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    hasNew: true,
  },
  {
    userId: 'user-2',
    fullname: 'James',
    avatar: 'https://images.unsplash.com/photo-1543132220-e7fef0b974e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    hasNew: true,
  },
  {
    userId: 'user-4',
    fullname: 'Michael',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    hasNew: false,
  },
];