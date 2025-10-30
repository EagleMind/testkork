import React from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from '@/components/HomeScreen';
import EventCreation from '@/components/EventCreation';
import QRCodeDisplay from '@/components/QRCodeDisplay';
import EventGallery from '@/components/EventGallery';
import StoryUpload from '@/components/StoryUpload';
import MediaDetail from '@/components/MediaDetail';
import { useApp } from '@/lib/AppContext';

export default function HomeTab() {
  const insets = useSafeAreaInsets();
  const {
    users,
    events,
    media,
    currentUserId,
    currentView,
    selectedEventId,
    selectedMediaId,
    showQR,
    setCurrentView,
    setSelectedEventId,
    setShowQR,
    setSelectedMediaId,
    createEvent,
    uploadMedia,
    goBack,
  } = useApp();

  const selectedEvent = selectedEventId
    ? events.find((e) => e.id === selectedEventId)
    : null;

  const selectedMedia = selectedMediaId
    ? media.find((m) => m.id === selectedMediaId)
    : null;

  const renderContent = () => {
    if (currentView === 'create-event') {
      return (
        <EventCreation
          onBack={() => setCurrentView('home')}
          onCreate={(eventData) => {
            const event = createEvent(eventData);
            console.log('Event created:', event);
            setSelectedEventId(event.id);
            setCurrentView('qr-display');
          }}
        />
      );
    }

    if (currentView === 'qr-display' && selectedEvent) {
      return (
        <QRCodeDisplay
          event={selectedEvent}
          onClose={() => {
            setSelectedEventId(null);
            setCurrentView('home');
          }}
          onContinue={() => {
            setCurrentView('gallery');
          }}
        />
      );
    }

    if (currentView === 'gallery' && selectedEvent) {
      const eventMedia = media.filter((m) => m.eventId === selectedEvent.id);
      return (
        <EventGallery
          event={selectedEvent}
          media={eventMedia}
          users={users}
          currentUserId={currentUserId}
          onBack={goBack}
          onShowQR={() => setShowQR(true)}
          onUpload={() => setCurrentView('upload')}
          onMediaSelect={(m) => {
            setSelectedMediaId(m.id);
            setCurrentView('media-detail');
          }}
        />
      );
    }

    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <HomeScreen
          events={events}
          media={media}
          users={users}
          currentUserId={currentUserId}
          onEventSelect={(id) => {
            console.log('Event selected:', id);
            setSelectedEventId(id);
            setCurrentView('gallery');
          }}
          onCreateEvent={() => setCurrentView('create-event')}
          onJoinEvent={() => setCurrentView('discover')}
        />
      </View>
    );
  };

  return (
    <>
      {renderContent()}

      {currentView === 'upload' && selectedEvent && (
        <Modal
          visible={true}
          animationType="slide"
          presentationStyle="fullScreen"
        >
          <StoryUpload
            participants={users.filter((u) =>
              selectedEvent.participants.includes(u.id)
            )}
            currentUserId={currentUserId}
            onClose={() => setCurrentView('gallery')}
            onUpload={(data) => {
              console.log('Uploading media:', data);
              uploadMedia({
                ...data,
                eventId: selectedEvent.id,
              });
              setCurrentView('gallery');
            }}
          />
        </Modal>
      )}

      {currentView === 'media-detail' && selectedMedia && (
        <Modal
          visible={true}
          animationType="fade"
          presentationStyle="fullScreen"
        >
          <MediaDetail
            media={selectedMedia}
            uploader={users.find((u) => u.id === selectedMedia.uploadedBy)!}
            mentions={
              selectedMedia.mentions
                ?.map((id) => users.find((u) => u.id === id))
                .filter((u) => u !== undefined) || []
            }
            onClose={() => {
              setSelectedMediaId(null);
              setCurrentView('gallery');
            }}
          />
        </Modal>
      )}

      {showQR && selectedEvent && (
        <Modal
          visible={true}
          animationType="slide"
          presentationStyle="pageSheet"
        >
          <QRCodeDisplay
            event={selectedEvent}
            onClose={() => setShowQR(false)}
            onContinue={() => setShowQR(false)}
          />
        </Modal>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
