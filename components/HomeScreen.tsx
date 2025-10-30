import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, QrCode, MapPin, Calendar } from 'lucide-react-native';
import { Event, Media, User } from '@/types';

interface HomeScreenProps {
  events: Event[];
  media: Media[];
  users: User[];
  currentUserId: string;
  onEventSelect: (eventId: string) => void;
  onCreateEvent: () => void;
  onJoinEvent: () => void;
}

export default function HomeScreen({
  events,
  media,
  users,
  currentUserId,
  onEventSelect,
  onCreateEvent,
  onJoinEvent,
}: HomeScreenProps) {
  const sortedEvents = [...events].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const getEventMedia = (eventId: string) => {
    return media.filter((m) => m.eventId === eventId).slice(0, 4);
  };

  const getEventParticipants = (event: Event) => {
    return event.participants
      .map((id) => users.find((u) => u.id === id))
      .filter((u): u is User => u !== undefined)
      .slice(0, 3);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#f3e7ff', '#ffffff', '#ffe7f3']}
        style={styles.gradient}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>My Events</Text>
            <Text style={styles.subtitle}>
              Capture and share moments together
            </Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={onCreateEvent}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#a855f7', '#ec4899']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionGradient}
              >
                <Plus color="#ffffff" size={24} strokeWidth={2.5} />
                <Text style={styles.actionText}>Create Event</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={onJoinEvent}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#6366f1', '#8b5cf6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionGradient}
              >
                <QrCode color="#ffffff" size={24} strokeWidth={2.5} />
                <Text style={styles.actionText}>Join Event</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {sortedEvents.length === 0 ? (
            <View style={styles.emptyState}>
              <Calendar color="#a855f7" size={64} strokeWidth={1.5} />
              <Text style={styles.emptyTitle}>No events yet</Text>
              <Text style={styles.emptyText}>
                Create your first event to start sharing memories with friends
              </Text>
            </View>
          ) : (
            <View style={styles.timeline}>
              {sortedEvents.map((event, index) => {
                const eventMedia = getEventMedia(event.id);
                const participants = getEventParticipants(event);
                const mediaCount = media.filter(
                  (m) => m.eventId === event.id
                ).length;

                return (
                  <View key={event.id} style={styles.timelineItem}>
                    <View style={styles.timelineLine}>
                      <View style={styles.timelineDot} />
                      {index < sortedEvents.length - 1 && (
                        <View style={styles.timelineConnector} />
                      )}
                    </View>

                    <TouchableOpacity
                      style={styles.eventCard}
                      onPress={() => onEventSelect(event.id)}
                      activeOpacity={0.9}
                    >
                      <View style={styles.eventHeader}>
                        <View style={styles.eventInfo}>
                          <Text style={styles.eventName}>{event.name}</Text>
                          <View style={styles.eventMeta}>
                            <Calendar color="#64748b" size={14} />
                            <Text style={styles.eventDate}>
                              {formatDate(event.date)}
                            </Text>
                          </View>
                          {event.location && (
                            <View style={styles.eventMeta}>
                              <MapPin color="#64748b" size={14} />
                              <Text style={styles.eventLocation}>
                                {event.location}
                              </Text>
                            </View>
                          )}
                        </View>
                      </View>

                      {eventMedia.length > 0 && (
                        <View style={styles.photoGrid}>
                          {eventMedia.map((m, idx) => (
                            <View
                              key={m.id}
                              style={[
                                styles.photoItem,
                                eventMedia.length === 1 && styles.photoFull,
                                eventMedia.length === 2 && styles.photoHalf,
                                eventMedia.length >= 3 && styles.photoThird,
                              ]}
                            >
                              <Image
                                source={{ uri: m.url }}
                                style={styles.photo}
                                contentFit="cover"
                              />
                              {idx === 3 && mediaCount > 4 && (
                                <LinearGradient
                                  colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.6)']}
                                  style={styles.photoOverlay}
                                >
                                  <Text style={styles.photoOverlayText}>
                                    +{mediaCount - 4}
                                  </Text>
                                </LinearGradient>
                              )}
                            </View>
                          ))}
                        </View>
                      )}

                      <View style={styles.eventFooter}>
                        <View style={styles.participants}>
                          {participants.map((p, idx) => (
                            <Image
                              key={p.id}
                              source={{ uri: p.avatar }}
                              style={[
                                styles.participantAvatar,
                                idx > 0 && styles.participantAvatarOverlap,
                              ]}
                            />
                          ))}
                          {event.participants.length > 3 && (
                            <View
                              style={[
                                styles.participantAvatar,
                                styles.participantAvatarOverlap,
                                styles.participantMore,
                              ]}
                            >
                              <Text style={styles.participantMoreText}>
                                +{event.participants.length - 3}
                              </Text>
                            </View>
                          )}
                        </View>
                        <Text style={styles.mediaCount}>{mediaCount} photos</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          )}
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#1e293b',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 32,
  },
  actionButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 8,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: '#1e293b',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 24,
  },
  timeline: {
    paddingHorizontal: 20,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  timelineLine: {
    width: 40,
    alignItems: 'center',
    paddingTop: 8,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#a855f7',
    borderWidth: 3,
    borderColor: '#ffffff',
    elevation: 2,
    shadowColor: '#a855f7',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  timelineConnector: {
    width: 2,
    flex: 1,
    backgroundColor: '#e2e8f0',
    marginTop: 4,
  },
  eventCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  eventHeader: {
    padding: 16,
  },
  eventInfo: {
    gap: 6,
  },
  eventName: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: '#1e293b',
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  eventDate: {
    fontSize: 14,
    color: '#64748b',
  },
  eventLocation: {
    fontSize: 14,
    color: '#64748b',
    flex: 1,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  photoItem: {
    position: 'relative',
  },
  photoFull: {
    width: '100%',
    height: 200,
  },
  photoHalf: {
    width: '50%',
    height: 150,
  },
  photoThird: {
    width: '50%',
    height: 120,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoOverlayText: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#ffffff',
  },
  eventFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  participants: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  participantAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  participantAvatarOverlap: {
    marginLeft: -12,
  },
  participantMore: {
    backgroundColor: '#e2e8f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  participantMoreText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: '#64748b',
  },
  mediaCount: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500' as const,
  },
});
