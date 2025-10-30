import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Platform,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import {
  X,
  Camera,
  ImageIcon,
  Check,
} from 'lucide-react-native';
import { User } from '@/types';

interface StoryUploadProps {
  participants: User[];
  currentUserId: string;
  onClose: () => void;
  onUpload: (data: {
    uri: string;
    type: 'photo' | 'video';
    caption: string;
    sharedWith: 'everyone' | 'specific';
    mentions: string[];
  }) => void;
}

export default function StoryUpload({
  participants,
  currentUserId,
  onClose,
  onUpload,
}: StoryUploadProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [mediaUri, setMediaUri] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'photo' | 'video'>('photo');
  const [caption, setCaption] = useState('');
  const [sharedWith, setSharedWith] = useState<'everyone' | 'specific'>('everyone');
  const [mentions, setMentions] = useState<string[]>([]);
  const [showCamera, setShowCamera] = useState(false);

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handleTakePhoto = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        if (Platform.OS !== 'web') {
          Alert.alert('Permission required', 'Camera permission is needed to take photos');
        }
        return;
      }
    }
    
    setShowCamera(true);
  };

  const handleImport = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setMediaUri(result.assets[0].uri);
        setMediaType(result.assets[0].type === 'video' ? 'video' : 'photo');
        setShowCamera(false);
      }
    } catch (error) {
      console.log('Image picker error:', error);
    }
  };

  const handleCapture = () => {
    const mockUri = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800';
    setMediaUri(mockUri);
    setMediaType('photo');
    setShowCamera(false);
  };

  const toggleMention = (userId: string) => {
    if (mentions.includes(userId)) {
      setMentions(mentions.filter((id) => id !== userId));
    } else {
      setMentions([...mentions, userId]);
    }
  };

  useEffect(() => {
    if (mentions.length > 0) {
      setSharedWith('specific');
    }
  }, [mentions]);

  const handleUpload = () => {
    if (!mediaUri) {
      if (Platform.OS !== 'web') {
        Alert.alert('No media', 'Please capture or select a photo/video');
      }
      return;
    }

    if (sharedWith === 'specific' && mentions.length === 0) {
      if (Platform.OS !== 'web') {
        Alert.alert('No mentions', 'Please select at least one person to share with');
      }
      return;
    }

    onUpload({
      uri: mediaUri,
      type: mediaType,
      caption,
      sharedWith,
      mentions,
    });
  };

  const otherParticipants = participants.filter((p) => p.id !== currentUserId);

  if (showCamera) {
    return (
      <View style={styles.container}>
        {permission?.granted ? (
          <CameraView style={styles.camera} facing="back">
            <View style={styles.cameraControls}>
              <TouchableOpacity
                style={styles.cameraCloseButton}
                onPress={() => setShowCamera(false)}
                activeOpacity={0.7}
              >
                <X color="#ffffff" size={28} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.captureButton}
                onPress={handleCapture}
                activeOpacity={0.9}
              >
                <View style={styles.captureButtonInner} />
              </TouchableOpacity>
            </View>
          </CameraView>
        ) : (
          <View style={styles.permissionContainer}>
            <Text style={styles.permissionText}>
              Camera permission is required
            </Text>
            <TouchableOpacity
              style={styles.permissionButton}
              onPress={requestPermission}
            >
              <Text style={styles.permissionButtonText}>Grant Permission</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(0, 0, 0, 0.95)', 'rgba(0, 0, 0, 0.9)']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <X color="#ffffff" size={28} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Upload Photo</Text>
          <View style={styles.closeButton} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {!mediaUri ? (
            <View style={styles.uploadOptions}>
              <TouchableOpacity
                style={styles.uploadOption}
                onPress={handleTakePhoto}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#a855f7', '#ec4899']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.uploadOptionGradient}
                >
                  <Camera color="#ffffff" size={40} strokeWidth={1.5} />
                  <Text style={styles.uploadOptionText}>Take Photo/Video</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.uploadOption}
                onPress={handleImport}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#6366f1', '#8b5cf6']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.uploadOptionGradient}
                >
                  <ImageIcon color="#ffffff" size={40} strokeWidth={1.5} />
                  <Text style={styles.uploadOptionText}>Import from Gallery</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.preview}>
              <Image
                source={{ uri: mediaUri }}
                style={styles.previewImage}
                contentFit="contain"
              />

              <View style={styles.form}>
                <View style={styles.field}>
                  <Text style={styles.label}>Caption</Text>
                  <TextInput
                    style={styles.captionInput}
                    placeholder="Add a caption..."
                    placeholderTextColor="rgba(255, 255, 255, 0.5)"
                    value={caption}
                    onChangeText={setCaption}
                    multiline
                  />
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Share With</Text>

                  <TouchableOpacity
                    style={styles.shareOption}
                    onPress={() => {
                      setSharedWith('everyone');
                      setMentions([]);
                    }}
                    activeOpacity={0.7}
                  >
                    <View
                      style={[
                        styles.radio,
                        sharedWith === 'everyone' && styles.radioSelected,
                      ]}
                    >
                      {sharedWith === 'everyone' && (
                        <View style={styles.radioInner} />
                      )}
                    </View>
                    <Text style={styles.shareOptionText}>Everyone</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.shareOption}
                    onPress={() => setSharedWith('specific')}
                    activeOpacity={0.7}
                  >
                    <View
                      style={[
                        styles.radio,
                        sharedWith === 'specific' && styles.radioSelected,
                      ]}
                    >
                      {sharedWith === 'specific' && (
                        <View style={styles.radioInner} />
                      )}
                    </View>
                    <Text style={styles.shareOptionText}>Mention Someone</Text>
                  </TouchableOpacity>

                  {sharedWith === 'specific' && (
                    <View style={styles.mentions}>
                      {otherParticipants.map((p) => (
                        <TouchableOpacity
                          key={p.id}
                          style={styles.mentionItem}
                          onPress={() => toggleMention(p.id)}
                          activeOpacity={0.7}
                        >
                          <Image
                            source={{ uri: p.avatar }}
                            style={styles.mentionAvatar}
                          />
                          <Text style={styles.mentionName} numberOfLines={1}>
                            {p.name}
                          </Text>
                          <View
                            style={[
                              styles.checkbox,
                              mentions.includes(p.id) && styles.checkboxSelected,
                            ]}
                          >
                            {mentions.includes(p.id) && (
                              <Check color="#ffffff" size={14} strokeWidth={3} />
                            )}
                          </View>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            </View>
          )}
        </ScrollView>

        {mediaUri && (
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={handleUpload}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#a855f7', '#ec4899']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.uploadButtonGradient}
              >
                <Text style={styles.uploadButtonText}>Upload</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}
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
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  closeButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  uploadOptions: {
    padding: 20,
    gap: 16,
  },
  uploadOption: {
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  uploadOptionGradient: {
    paddingVertical: 60,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  uploadOptionText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
  camera: {
    flex: 1,
  },
  cameraControls: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 40,
  },
  cameraCloseButton: {
    alignSelf: 'flex-end',
    marginRight: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ffffff',
  },
  permissionContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backgroundColor: '#000000',
  },
  permissionText: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
  },
  permissionButton: {
    backgroundColor: '#a855f7',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  permissionButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
  preview: {
    padding: 20,
    gap: 24,
  },
  previewImage: {
    width: '100%',
    height: 400,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  form: {
    gap: 24,
  },
  field: {
    gap: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
  captionInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#ffffff',
    minHeight: 80,
    textAlignVertical: 'top',
  },
  shareOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: '#a855f7',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#a855f7',
  },
  shareOptionText: {
    fontSize: 16,
    color: '#ffffff',
  },
  mentions: {
    marginTop: 12,
    gap: 8,
  },
  mentionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  mentionAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  mentionName: {
    flex: 1,
    fontSize: 15,
    color: '#ffffff',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#a855f7',
    borderColor: '#a855f7',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 32,
  },
  uploadButton: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  uploadButtonGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
});
