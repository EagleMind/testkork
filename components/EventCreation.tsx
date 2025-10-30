import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { ArrowLeft, Calendar as CalendarIcon, MapPin, Users, Crosshair } from 'lucide-react-native';

interface EventCreationProps {
  onBack: () => void;
  onCreate: (eventData: {
    name: string;
    date: string;
    location: string;
    expectedParticipants: number;
  }) => void;
}

const PARTICIPANT_OPTIONS = [5, 10, 20, 50, 100, 200, 500];

export default function EventCreation({ onBack, onCreate }: EventCreationProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [expectedParticipants, setExpectedParticipants] = useState(20);
  const [locationLoading, setLocationLoading] = useState(false);
  const [showParticipantPicker, setShowParticipantPicker] = useState(false);

  useEffect(() => {
    detectLocation();
    
    const today = new Date();
    const dateString = today.toISOString().split('T')[0];
    setDate(dateString);
  }, []);

  const detectLocation = async () => {
    setLocationLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        if (Platform.OS !== 'web') {
          Alert.alert('Permission denied', 'Location permission is required to detect your location');
        }
        setLocation('Location unavailable');
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      const [address] = await Location.reverseGeocodeAsync({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });

      if (address) {
        const locationStr = [
          address.name,
          address.city,
          address.region,
        ]
          .filter(Boolean)
          .join(', ');
        setLocation(locationStr || 'Unknown location');
      } else {
        setLocation('Location detected');
      }
    } catch (error) {
      console.log('Location error:', error);
      setLocation('Location unavailable');
    } finally {
      setLocationLoading(false);
    }
  };

  const handleCreate = () => {
    if (!name.trim()) {
      if (Platform.OS !== 'web') {
        Alert.alert('Missing field', 'Please enter an event name');
      } else {
        alert('Please enter an event name');
      }
      return;
    }

    onCreate({
      name: name.trim(),
      date,
      location: location || 'No location',
      expectedParticipants,
    });
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#f3e7ff', '#ffffff', '#ffe7f3']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <ArrowLeft color="#1e293b" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Event</Text>
          <View style={styles.backButton} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>Event Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Sarah's Wedding"
                placeholderTextColor="#94a3b8"
                value={name}
                onChangeText={setName}
                autoFocus
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Date</Text>
              <View style={styles.inputContainer}>
                <CalendarIcon color="#64748b" size={20} />
                <TextInput
                  style={styles.inputWithIcon}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor="#94a3b8"
                  value={date}
                  onChangeText={setDate}
                />
              </View>
            </View>

            <View style={styles.field}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Location</Text>
                <TouchableOpacity
                  style={styles.detectButton}
                  onPress={detectLocation}
                  disabled={locationLoading}
                  activeOpacity={0.7}
                >
                  <Crosshair
                    color="#a855f7"
                    size={20}
                    style={locationLoading ? styles.spinning : undefined}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.inputContainer}>
                <MapPin color="#64748b" size={20} />
                <TextInput
                  style={styles.inputWithIcon}
                  placeholder="Enter location"
                  placeholderTextColor="#94a3b8"
                  value={location}
                  onChangeText={setLocation}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Expected Participants</Text>
              <TouchableOpacity
                style={styles.inputContainer}
                onPress={() => setShowParticipantPicker(!showParticipantPicker)}
                activeOpacity={0.7}
              >
                <Users color="#64748b" size={20} />
                <Text style={styles.inputText}>{expectedParticipants} people</Text>
              </TouchableOpacity>

              {showParticipantPicker && (
                <View style={styles.picker}>
                  {PARTICIPANT_OPTIONS.map((count) => (
                    <TouchableOpacity
                      key={count}
                      style={[
                        styles.pickerOption,
                        count === expectedParticipants && styles.pickerOptionSelected,
                      ]}
                      onPress={() => {
                        setExpectedParticipants(count);
                        setShowParticipantPicker(false);
                      }}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.pickerOptionText,
                          count === expectedParticipants && styles.pickerOptionTextSelected,
                        ]}
                      >
                        {count}+ people
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.createButton}
            onPress={handleCreate}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#a855f7', '#ec4899']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.createGradient}
            >
              <Text style={styles.createText}>Create Event</Text>
            </LinearGradient>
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#1e293b',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  form: {
    padding: 20,
    gap: 24,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1e293b',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detectButton: {
    padding: 4,
  },
  spinning: {
    opacity: 0.5,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1e293b',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  inputWithIcon: {
    flex: 1,
    fontSize: 16,
    color: '#1e293b',
    padding: 0,
  },
  inputText: {
    flex: 1,
    fontSize: 16,
    color: '#1e293b',
  },
  picker: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
    marginTop: 8,
  },
  pickerOption: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  pickerOptionSelected: {
    backgroundColor: '#f3e7ff',
  },
  pickerOptionText: {
    fontSize: 16,
    color: '#64748b',
  },
  pickerOptionTextSelected: {
    color: '#a855f7',
    fontWeight: '600' as const,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  createButton: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  createGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#ffffff',
  },
});
