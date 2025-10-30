import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DiscoverEvents from '@/components/DiscoverEvents';
import { useApp } from '@/lib/AppContext';

export default function DiscoverTab() {
  const insets = useSafeAreaInsets();
  const { discoverEvents, users, joinEvent, setSelectedEventId, setCurrentView } = useApp();

  const handleJoin = (eventId: string) => {
    console.log('Joining event:', eventId);
    joinEvent(eventId);
    setSelectedEventId(eventId);
    setCurrentView('gallery');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <DiscoverEvents
        events={discoverEvents}
        users={users}
        onJoin={handleJoin}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
