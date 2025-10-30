import { User, Event, Media } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'You',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=You'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Sarah'
  },
  {
    id: '3',
    name: 'Mike Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Mike'
  },
  {
    id: '4',
    name: 'Emma Davis',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Emma'
  },
  {
    id: '5',
    name: 'Alex Rivera',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Alex'
  }
];

export const mockEvents: Event[] = [
  {
    id: '1',
    name: "Sarah's Wedding",
    date: '2024-03-15T14:00:00Z',
    createdBy: '2',
    participants: ['1', '2', '3', '4', '5'],
    location: 'Grand Hotel, San Francisco',
    category: 'Wedding',
    expectedParticipants: 100,
    description: 'Celebrate with us!'
  },
  {
    id: '2',
    name: 'Team Building Event',
    date: '2024-02-20T10:00:00Z',
    createdBy: '3',
    participants: ['1', '3', '4'],
    location: 'Central Park, NYC',
    category: 'Corporate',
    expectedParticipants: 50
  },
  {
    id: '3',
    name: "Mike's Birthday Party",
    date: '2024-01-10T19:00:00Z',
    createdBy: '3',
    participants: ['1', '2', '3', '5'],
    location: 'Home',
    category: 'Birthday',
    expectedParticipants: 20
  },
  {
    id: '4',
    name: 'Summer Music Festival',
    date: '2023-12-05T16:00:00Z',
    createdBy: '5',
    participants: ['1', '4', '5'],
    location: 'Golden Gate Park',
    category: 'Festival',
    expectedParticipants: 200
  }
];

export const discoverEvents: Event[] = [
  {
    id: '5',
    name: 'Tech Conference 2024',
    date: new Date().toISOString(),
    createdBy: '3',
    participants: ['3'],
    location: 'Convention Center',
    category: 'Conference',
    distance: 0.3,
    expectedParticipants: 500
  },
  {
    id: '6',
    name: 'Coffee Meetup',
    date: new Date().toISOString(),
    createdBy: '4',
    participants: ['4'],
    location: 'Local Cafe',
    category: 'Social',
    distance: 0.8,
    expectedParticipants: 10
  }
];

export const mockMedia: Media[] = [
  {
    id: 'm1',
    eventId: '1',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
    uploadedBy: '2',
    uploadedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    sharedWith: 'everyone',
    caption: 'Beautiful ceremony!'
  },
  {
    id: 'm2',
    eventId: '1',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800',
    uploadedBy: '3',
    uploadedAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    sharedWith: 'everyone',
    caption: 'Congratulations! 🎉'
  },
  {
    id: 'm3',
    eventId: '1',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800',
    uploadedBy: '4',
    uploadedAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    sharedWith: 'specific',
    mentions: ['1', '2'],
    caption: 'Special moment 💕'
  },
  {
    id: 'm4',
    eventId: '1',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800',
    uploadedBy: '5',
    uploadedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    sharedWith: 'everyone',
    caption: 'Amazing flowers'
  },
  {
    id: 'm5',
    eventId: '1',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1529634806980-85c3dd6d4d82?w=800',
    uploadedBy: '1',
    uploadedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    sharedWith: 'everyone',
    caption: 'Great party!'
  },
  {
    id: 'm6',
    eventId: '1',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1464047736614-af63643285bf?w=800',
    uploadedBy: '2',
    uploadedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    sharedWith: 'specific',
    mentions: ['1'],
    caption: 'Just for you! 😊'
  }
];

export const CURRENT_USER_ID = '1';
