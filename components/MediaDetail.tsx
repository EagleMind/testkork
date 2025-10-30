import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { X } from 'lucide-react-native';
import { Media, User } from '@/types';

interface MediaDetailProps {
  media: Media;
  uploader: User;
  mentions: User[];
  onClose: () => void;
}

export default function MediaDetail({
  media,
  uploader,
  mentions,
  onClose,
}: MediaDetailProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: media.url }}
        style={styles.image}
        contentFit="contain"
      />

      <TouchableOpacity
        style={styles.closeButton}
        onPress={onClose}
        activeOpacity={0.7}
      >
        <View style={styles.closeButtonInner}>
          <X color="#ffffff" size={24} />
        </View>
      </TouchableOpacity>

      <View style={styles.topInfo}>
        <Image source={{ uri: uploader.avatar }} style={styles.avatar} />
        <Text style={styles.uploaderName}>{uploader.name}</Text>
      </View>

      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.bottomGradient}
      >
        {media.caption && (
          <Text style={styles.caption}>{media.caption}</Text>
        )}

        <View style={styles.meta}>
          <Text style={styles.metaText}>{formatDate(media.uploadedAt)}</Text>
          {media.sharedWith === 'specific' && mentions.length > 0 && (
            <View style={styles.mentionsContainer}>
              <Text style={styles.metaText}>Shared with </Text>
              {mentions.slice(0, 2).map((m, idx) => (
                <Image
                  key={m.id}
                  source={{ uri: m.avatar }}
                  style={[
                    styles.mentionAvatar,
                    idx > 0 && styles.mentionAvatarOverlap,
                  ]}
                />
              ))}
              {mentions.length > 2 && (
                <Text style={styles.metaText}> +{mentions.length - 2}</Text>
              )}
            </View>
          )}
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  image: {
    flex: 1,
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
  },
  closeButtonInner: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topInfo: {
    position: 'absolute',
    top: 60,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    zIndex: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  uploaderName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
    gap: 12,
  },
  caption: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  metaText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  mentionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mentionAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  mentionAvatarOverlap: {
    marginLeft: -8,
  },
});
