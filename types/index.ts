export interface User {
  id: string;
  name: string;
  avatar?: string;
}

export interface Event {
  id: string;
  name: string;
  date: string;
  createdBy: string;
  participants: string[];
  qrCode?: string;
  location?: string;
  coverImage?: string;
  description?: string;
  category?: string;
  distance?: number;
  expectedParticipants?: number;
}

export interface Media {
  id: string;
  eventId: string;
  type: 'photo' | 'video';
  url: string;
  thumbnail?: string;
  uploadedBy: string;
  uploadedAt: string;
  sharedWith: 'everyone' | 'specific';
  mentions?: string[];
  caption?: string;
  location?: string;
}

export type AppView = 
  | 'home'
  | 'discover'
  | 'profile'
  | 'create-event'
  | 'qr-display'
  | 'gallery'
  | 'upload'
  | 'media-detail';
