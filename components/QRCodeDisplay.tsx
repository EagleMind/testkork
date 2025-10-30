import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { X, Share2, ArrowRight } from 'lucide-react-native';
import { Event } from '@/types';

interface QRCodeDisplayProps {
  event: Event;
  onClose: () => void;
  onContinue: () => void;
}

export default function QRCodeDisplay({
  event,
  onClose,
  onContinue,
}: QRCodeDisplayProps) {
  const shareUrl = `https://rork.app?join=${event.id}`;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Join my event "${event.name}"! ${shareUrl}`,
        url: shareUrl,
      });
    } catch (error) {
      console.log('Share error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#a855f7', '#ec4899']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <TouchableOpacity
          style={styles.closeButton}
          onPress={onClose}
          activeOpacity={0.7}
        >
          <X color="#ffffff" size={28} />
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.title}>Event Created!</Text>
          <Text style={styles.subtitle}>
            Share this link to invite participants
          </Text>

          <View style={styles.qrContainer}>
            <LinearGradient
              colors={['#ffffff', '#f8fafc']}
              style={styles.qrCard}
            >
              <View style={styles.qrPlaceholder}>
                <Text style={styles.qrText}>{event.name}</Text>
                <Text style={styles.qrId}>#{event.id.slice(0, 8).toUpperCase()}</Text>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.linkContainer}>
            <Text style={styles.link} numberOfLines={1}>
              {shareUrl}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.shareButton}
            onPress={handleShare}
            activeOpacity={0.8}
          >
            <Share2 color="#a855f7" size={20} />
            <Text style={styles.shareButtonText}>Share Event</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.continueButton}
            onPress={onContinue}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>Continue to Event</Text>
            <ArrowRight color="#ffffff" size={20} />
          </TouchableOpacity>
        </View>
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
    paddingTop: 60,
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    zIndex: 10,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 40,
    alignItems: 'center',
    gap: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#ffffff',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  qrContainer: {
    marginTop: 20,
    marginBottom: 10,
  },
  qrCard: {
    width: 280,
    height: 280,
    borderRadius: 24,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  qrPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f3e7ff',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#a855f7',
    borderStyle: 'dashed',
    gap: 8,
  },
  qrText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#a855f7',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  qrId: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500' as const,
  },
  linkContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    width: '100%',
  },
  link: {
    fontSize: 14,
    color: '#ffffff',
    textAlign: 'center',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffffff',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    width: '100%',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  shareButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#a855f7',
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    width: '100%',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
});
