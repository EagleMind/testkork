import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowLeft,
  QrCode,
  Share2,
  Plus,
  Video,
} from 'lucide-react-native';
import { Event, Media, User } from '@/types';

interface EventGalleryProps {
  event: Event;
  media: Media[];
  users: User[];
  currentUserId: string;
  onBack: () => void;
  onShowQR: () => void;
  onUpload: () => void;
  onMediaSelect: (media: Media) => void;
}

const { width } = Dimensions.get('window');
const COLUMN_COUNT = 2;
const SPACING = 4;
const ITEM_SIZE = (width - SPACING * (COLUMN_COUNT + 1)) / COLUMN_COUNT;

export default function EventGallery({
  event,
  media,
  users,
  currentUserId,
  onBack,
  onShowQR,
  onUpload,
  onMediaSelect,
}: EventGalleryProps) {
  const [activeTab, setActiveTab] = useState<'everyone' | 'shared'>('everyone');

  const everyoneMedia = media.filter((m) => m.sharedWith === 'everyone');
  const sharedWithMeMedia = media.filter(
    (m) =>
      m.sharedWith === 'specific' && m.mentions?.includes(currentUserId)
  );

  const displayMedia = activeTab === 'everyone' ? everyoneMedia : sharedWithMeMedia;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getUser = (userId: string) => {
    return users.find((u) => u.id === userId);
  };

  const participants = event.participants
    .map((id) => users.find((u) => u.id === id))
    .filter((u): u is User => u !== undefined)
    .slice(0, 5);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#f3e7ff', '#ffffff', '#ffe7f3']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <ArrowLeft color="#1e293b" size={24} />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {event.name}
            </Text>
            <Text style={styles.headerSubtitle}>
              {formatDate(event.date)}
            </Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={onShowQR}
              activeOpacity={0.7}
            >
              <QrCode color="#1e293b" size={22} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => {}}
              activeOpacity={0.7}
            >
              <Share2 color="#1e293b" size={22} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.participantsBar}>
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
            {event.participants.length > 5 && (
              <View
                style={[
                  styles.participantAvatar,
                  styles.participantAvatarOverlap,
                  styles.participantMore,
                ]}
              >
                <Text style={styles.participantMoreText}>
                  +{event.participants.length - 5}
                </Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'everyone' && styles.tabActive]}
            onPress={() => setActiveTab('everyone')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'everyone' && styles.tabTextActive,
              ]}
            >
              Everyone
            </Text>
            {activeTab === 'everyone' && <View style={styles.tabIndicator} />}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'shared' && styles.tabActive]}
            onPress={() => setActiveTab('shared')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'shared' && styles.tabTextActive,
              ]}
            >
              Shared with Me
            </Text>
            {activeTab === 'shared' && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {displayMedia.length === 0 ? (
            <View style={styles.emptyState}>
              <Plus color="#a855f7" size={64} strokeWidth={1.5} />
              <Text style={styles.emptyTitle}>No photos yet</Text>
              <Text style={styles.emptyText}>
                {activeTab === 'everyone'
                  ? 'Be the first to share a moment!'
                  : 'No one has shared photos with you yet'}
              </Text>
            </View>
          ) : (
            <View style={styles.grid}>
              {displayMedia.map((m) => {
                const uploader = getUser(m.uploadedBy);
                return (
                  <TouchableOpacity
                    key={m.id}
                    style={styles.gridItem}
                    onPress={() => onMediaSelect(m)}
                    activeOpacity={0.9}
                  >
                    <Image
                      source={{ uri: m.url }}
                      style={styles.gridImage}
                      contentFit="cover"
                    />
                    {m.type === 'video' && (
                      <View style={styles.videoIndicator}>
                        <Video color="#ffffff" size={20} />
                      </View>
                    )}
                    {m.sharedWith === 'specific' && (
                      <View style={styles.specificBadge}>
                        <Text style={styles.specificBadgeText}>
                          {m.mentions?.length || 0}
                        </Text>
                      </View>
                    )}
                    <LinearGradient
                      colors={['transparent', 'rgba(0,0,0,0.7)']}
                      style={styles.gridOverlay}
                    >
                      {uploader && (
                        <Text style={styles.gridUploaderText} numberOfLines={1}>
                          {uploader.name}
                        </Text>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </ScrollView>

        <TouchableOpacity
          style={styles.fab}
          onPress={onUpload}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#a855f7', '#ec4899']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.fabGradient}
          >
            <Plus color="#ffffff" size={28} strokeWidth={2.5} />
          </LinearGradient>
        </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: '#1e293b',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#64748b',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 4,
  },
  participantsBar: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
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
    fontSize: 11,
    fontWeight: '600' as const,
    color: '#64748b',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    position: 'relative',
  },
  tabActive: {},
  tabText: {
    fontSize: 15,
    fontWeight: '500' as const,
    color: '#64748b',
  },
  tabTextActive: {
    color: '#a855f7',
    fontWeight: '600' as const,
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#a855f7',
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: SPACING / 2,
  },
  gridItem: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    margin: SPACING / 2,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#f1f5f9',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  videoIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  specificBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#a855f7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  specificBadgeText: {
    fontSize: 11,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
  gridOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  gridUploaderText: {
    fontSize: 11,
    color: '#ffffff',
    fontWeight: '500' as const,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 90,
    width: 60,
    height: 60,
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
  },
});
