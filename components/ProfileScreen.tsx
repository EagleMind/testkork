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
import {
  Calendar,
  ImageIcon,
  Settings,
  Edit3,
  LogOut,
  ChevronRight,
} from 'lucide-react-native';
import { User } from '@/types';

interface ProfileScreenProps {
  user: User;
  eventsJoined: number;
  photosShared: number;
}

export default function ProfileScreen({
  user,
  eventsJoined,
  photosShared,
}: ProfileScreenProps) {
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
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: user.avatar }}
                style={styles.avatar}
              />
              <View style={styles.avatarBorder} />
            </View>

            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.joinDate}>
              Joined January 2024
            </Text>
          </View>

          <View style={styles.stats}>
            <View style={styles.statCard}>
              <LinearGradient
                colors={['#a855f7', '#ec4899']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.statGradient}
              >
                <Calendar color="#ffffff" size={28} strokeWidth={2} />
                <Text style={styles.statValue}>{eventsJoined}</Text>
                <Text style={styles.statLabel}>Events Joined</Text>
              </LinearGradient>
            </View>

            <View style={styles.statCard}>
              <LinearGradient
                colors={['#6366f1', '#8b5cf6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.statGradient}
              >
                <ImageIcon color="#ffffff" size={28} strokeWidth={2} />
                <Text style={styles.statValue}>{photosShared}</Text>
                <Text style={styles.statLabel}>Photos Shared</Text>
              </LinearGradient>
            </View>
          </View>

          <View style={styles.menu}>
            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
            >
              <View style={styles.menuIcon}>
                <Settings color="#64748b" size={22} />
              </View>
              <Text style={styles.menuText}>Settings</Text>
              <ChevronRight color="#94a3b8" size={20} />
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
            >
              <View style={styles.menuIcon}>
                <Edit3 color="#64748b" size={22} />
              </View>
              <Text style={styles.menuText}>Edit Profile</Text>
              <ChevronRight color="#94a3b8" size={20} />
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
            >
              <View style={styles.menuIcon}>
                <LogOut color="#ef4444" size={22} />
              </View>
              <Text style={[styles.menuText, styles.menuTextDanger]}>
                Log Out
              </Text>
              <ChevronRight color="#94a3b8" size={20} />
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Version 1.0.0</Text>
            <Text style={styles.footerText}>Made with ❤️ by Rork</Text>
          </View>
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
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  avatarBorder: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 64,
    borderWidth: 3,
    borderColor: '#a855f7',
  },
  name: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: '#1e293b',
    marginBottom: 4,
  },
  joinDate: {
    fontSize: 15,
    color: '#64748b',
  },
  stats: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statGradient: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 8,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  menu: {
    marginHorizontal: 20,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    marginBottom: 32,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  menuIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500' as const,
    color: '#1e293b',
  },
  menuTextDanger: {
    color: '#ef4444',
  },
  menuDivider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginLeft: 68,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 4,
  },
  footerText: {
    fontSize: 13,
    color: '#94a3b8',
  },
});
