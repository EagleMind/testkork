import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Radar, MapPin, QrCode as QrCodeIcon } from 'lucide-react-native';
import { Event, User } from '@/types';

interface DiscoverEventsProps {
  events: Event[];
  users: User[];
  onJoin: (eventId: string) => void;
}

export default function DiscoverEvents({
  events,
  users,
  onJoin,
}: DiscoverEventsProps) {
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [foundEvents, setFoundEvents] = useState<Event[]>([]);
  const pulseAnim = useState(new Animated.Value(1))[0];

  const handleScan = () => {
    setScanning(true);
    setScanned(false);

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.5,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();

    setTimeout(() => {
      pulseAnim.stopAnimation();
      setScanning(false);
      setScanned(true);
      
      const nearbyEvents = events.filter(
        (e) => e.distance !== undefined && e.distance <= 1
      );
      setFoundEvents(nearbyEvents);
    }, 2000);
  };

  const getEventParticipants = (event: Event) => {
    return event.participants
      .map((id) => users.find((u) => u.id === id))
      .filter((u): u is User => u !== undefined)
      .slice(0, 3);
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
          {!scanned ? (
            <View style={styles.scanSection}>
              <Text style={styles.title}>Discover Nearby Events</Text>
              <Text style={styles.subtitle}>
                Find and join events happening around you
              </Text>

              <View style={styles.radarContainer}>
                {scanning ? (
                  <View style={styles.radar}>
                    <Animated.View
                      style={[
                        styles.radarRing,
                        { transform: [{ scale: pulseAnim }] },
                      ]}
                    />
                    <Animated.View
                      style={[
                        styles.radarRing,
                        styles.radarRing2,
                        { transform: [{ scale: pulseAnim }] },
                      ]}
                    />
                    <View style={styles.radarCenter}>
                      <Radar color="#a855f7" size={40} strokeWidth={2} />
                    </View>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.scanButton}
                    onPress={handleScan}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={['#a855f7', '#ec4899']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.scanButtonGradient}
                    >
                      <Radar color="#ffffff" size={32} strokeWidth={2} />
                      <Text style={styles.scanButtonText}>Scan for Events</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ) : (
            <View style={styles.resultsSection}>
              <View style={styles.resultsHeader}>
                <Text style={styles.resultsTitle}>
                  {foundEvents.length === 0
                    ? 'No Events Found'
                    : `Found ${foundEvents.length} Event${foundEvents.length > 1 ? 's' : ''}`}
                </Text>
                <TouchableOpacity
                  style={styles.scanAgainButton}
                  onPress={handleScan}
                  activeOpacity={0.7}
                >
                  <Radar color="#a855f7" size={20} />
                  <Text style={styles.scanAgainText}>Scan Again</Text>
                </TouchableOpacity>
              </View>

              {foundEvents.length === 0 ? (
                <View style={styles.emptyState}>
                  <MapPin color="#a855f7" size={64} strokeWidth={1.5} />
                  <Text style={styles.emptyTitle}>No events nearby</Text>
                  <Text style={styles.emptyText}>
                    Try scanning again or create your own event
                  </Text>
                </View>
              ) : (
                <View style={styles.eventsList}>
                  {foundEvents.map((event) => {
                    const participants = getEventParticipants(event);
                    return (
                      <View key={event.id} style={styles.eventCard}>
                        <View style={styles.eventInfo}>
                          <View style={styles.eventHeader}>
                            <Text style={styles.eventName}>{event.name}</Text>
                            {event.category && (
                              <View style={styles.categoryBadge}>
                                <Text style={styles.categoryText}>
                                  {event.category}
                                </Text>
                              </View>
                            )}
                          </View>

                          {event.description && (
                            <Text style={styles.eventDescription}>
                              {event.description}
                            </Text>
                          )}

                          <View style={styles.eventMeta}>
                            {event.location && (
                              <View style={styles.metaItem}>
                                <MapPin color="#64748b" size={14} />
                                <Text style={styles.metaText}>
                                  {event.location}
                                </Text>
                              </View>
                            )}
                            {event.distance !== undefined && (
                              <View style={styles.metaItem}>
                                <Text style={styles.distanceText}>
                                  {event.distance.toFixed(1)} km away
                                </Text>
                              </View>
                            )}
                          </View>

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
                              <Text style={styles.participantCount}>
                                {event.participants.length} participant
                                {event.participants.length > 1 ? 's' : ''}
                              </Text>
                            </View>
                          </View>
                        </View>

                        <TouchableOpacity
                          style={styles.joinButton}
                          onPress={() => onJoin(event.id)}
                          activeOpacity={0.8}
                        >
                          <LinearGradient
                            colors={['#a855f7', '#ec4899']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.joinButtonGradient}
                          >
                            <QrCodeIcon color="#ffffff" size={20} />
                            <Text style={styles.joinButtonText}>Join Event</Text>
                          </LinearGradient>
                        </TouchableOpacity>
                      </View>
                    );
                  })}
                </View>
              )}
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
  scanSection: {
    padding: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 48,
  },
  radarContainer: {
    width: '100%',
    aspectRatio: 1,
    maxWidth: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radar: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radarRing: {
    position: 'absolute',
    width: '60%',
    height: '60%',
    borderRadius: 1000,
    borderWidth: 2,
    borderColor: '#a855f7',
    opacity: 0.5,
  },
  radarRing2: {
    width: '80%',
    height: '80%',
    opacity: 0.3,
  },
  radarCenter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f3e7ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanButton: {
    width: '100%',
    maxWidth: 260,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  scanButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    gap: 12,
  },
  scanButtonText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
  resultsSection: {
    padding: 20,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: '#1e293b',
  },
  scanAgainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#f3e7ff',
  },
  scanAgainText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#a855f7',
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
  eventsList: {
    gap: 16,
  },
  eventCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    gap: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  eventInfo: {
    gap: 12,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  eventName: {
    flex: 1,
    fontSize: 20,
    fontWeight: '700' as const,
    color: '#1e293b',
  },
  categoryBadge: {
    backgroundColor: '#f3e7ff',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: '#a855f7',
  },
  eventDescription: {
    fontSize: 15,
    color: '#64748b',
    lineHeight: 22,
  },
  eventMeta: {
    gap: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    color: '#64748b',
  },
  distanceText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#a855f7',
  },
  eventFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  participants: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  participantAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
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
    fontSize: 11,
    fontWeight: '600' as const,
    color: '#64748b',
  },
  participantCount: {
    fontSize: 14,
    color: '#64748b',
  },
  joinButton: {
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  joinButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
  },
  joinButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
});
