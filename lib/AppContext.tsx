import { useState, useCallback } from 'react';
import createContextHook from '@nkzw/create-context-hook';
import { Event, Media, User, AppView } from '@/types';
import { mockUsers, mockEvents, mockMedia, discoverEvents, CURRENT_USER_ID } from '@/lib/mockData';

export interface AppState {
  users: User[];
  events: Event[];
  media: Media[];
  discoverEvents: Event[];
  currentUserId: string;
  currentView: AppView;
  selectedEventId: string | null;
  selectedMediaId: string | null;
  showQR: boolean;
  
  setCurrentView: (view: AppView) => void;
  setSelectedEventId: (id: string | null) => void;
  setSelectedMediaId: (id: string | null) => void;
  setShowQR: (show: boolean) => void;
  
  createEvent: (eventData: {
    name: string;
    date: string;
    location: string;
    expectedParticipants: number;
  }) => Event;
  
  joinEvent: (eventId: string) => void;
  
  uploadMedia: (data: {
    eventId: string;
    uri: string;
    type: 'photo' | 'video';
    caption: string;
    sharedWith: 'everyone' | 'specific';
    mentions: string[];
  }) => void;
  
  goBack: () => void;
}

export const [AppProvider, useApp] = createContextHook(() => {
  const [users] = useState<User[]>(mockUsers);
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [media, setMedia] = useState<Media[]>(mockMedia);
  const [availableDiscoverEvents] = useState<Event[]>(discoverEvents);
  const [currentUserId] = useState<string>(CURRENT_USER_ID);
  
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectedMediaId, setSelectedMediaId] = useState<string | null>(null);
  const [showQR, setShowQR] = useState(false);
  const [createdEventId, setCreatedEventId] = useState<string | null>(null);
  
  const createEvent = useCallback(
    (eventData: {
      name: string;
      date: string;
      location: string;
      expectedParticipants: number;
    }): Event => {
      const newEvent: Event = {
        id: `event-${Date.now()}`,
        name: eventData.name,
        date: eventData.date,
        createdBy: currentUserId,
        participants: [currentUserId],
        location: eventData.location,
        expectedParticipants: eventData.expectedParticipants,
      };
      
      setEvents((prev) => [newEvent, ...prev]);
      setCreatedEventId(newEvent.id);
      return newEvent;
    },
    [currentUserId]
  );
  
  const joinEvent = useCallback(
    (eventId: string) => {
      const discoverEvent = availableDiscoverEvents.find((e) => e.id === eventId);
      
      if (discoverEvent) {
        const eventWithUser: Event = {
          ...discoverEvent,
          participants: [...discoverEvent.participants, currentUserId],
        };
        setEvents((prev) => [eventWithUser, ...prev]);
      } else {
        setEvents((prev) =>
          prev.map((e) =>
            e.id === eventId && !e.participants.includes(currentUserId)
              ? { ...e, participants: [...e.participants, currentUserId] }
              : e
          )
        );
      }
    },
    [availableDiscoverEvents, currentUserId]
  );
  
  const uploadMedia = useCallback(
    (data: {
      eventId: string;
      uri: string;
      type: 'photo' | 'video';
      caption: string;
      sharedWith: 'everyone' | 'specific';
      mentions: string[];
    }) => {
      const newMedia: Media = {
        id: `media-${Date.now()}`,
        eventId: data.eventId,
        type: data.type,
        url: data.uri,
        uploadedBy: currentUserId,
        uploadedAt: new Date().toISOString(),
        sharedWith: data.sharedWith,
        mentions: data.mentions,
        caption: data.caption,
      };
      
      setMedia((prev) => [newMedia, ...prev]);
    },
    [currentUserId]
  );
  
  const goBack = useCallback(() => {
    if (currentView === 'media-detail') {
      setSelectedMediaId(null);
      setCurrentView('gallery');
    } else if (currentView === 'upload') {
      setCurrentView('gallery');
    } else if (currentView === 'gallery') {
      setSelectedEventId(null);
      setCurrentView('home');
    } else if (currentView === 'qr-display') {
      if (createdEventId) {
        setSelectedEventId(createdEventId);
        setCreatedEventId(null);
        setCurrentView('gallery');
      } else {
        setCurrentView('home');
      }
    } else if (currentView === 'create-event') {
      setCurrentView('home');
    }
  }, [currentView, createdEventId]);
  
  return {
    users,
    events,
    media,
    discoverEvents: availableDiscoverEvents,
    currentUserId,
    currentView,
    selectedEventId,
    selectedMediaId,
    showQR,
    
    setCurrentView,
    setSelectedEventId,
    setSelectedMediaId,
    setShowQR,
    
    createEvent,
    joinEvent,
    uploadMedia,
    goBack,
  };
});
