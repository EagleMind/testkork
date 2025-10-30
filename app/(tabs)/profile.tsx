import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ProfileScreen from '@/components/ProfileScreen';
import { useApp } from '@/lib/AppContext';

export default function ProfileTab() {
  const insets = useSafeAreaInsets();
  const { users, currentUserId, events, media } = useApp();
  
  const currentUser = users.find((u) => u.id === currentUserId);
  
  if (!currentUser) {
    return null;
  }
  
  const myEvents = events.filter((e) => e.participants.includes(currentUserId));
  const myMedia = media.filter((m) => m.uploadedBy === currentUserId);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ProfileScreen
        user={currentUser}
        eventsJoined={myEvents.length}
        photosShared={myMedia.length}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
