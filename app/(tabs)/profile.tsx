import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { 
  Text, 
  Card, 
  Avatar, 
  Button, 
  List,
  Switch,
  Divider 
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Moon, Bell, CircleHelp as HelpCircle, LogOut, User, Trophy, Clock, Target } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

export default function ProfileScreen() {
  const { colors, themeMode, setThemeMode, isDark } = useTheme();
  
  const styles = createStyles(colors);

  const stats = [
    { label: 'Total Study Time', value: '284h', icon: Clock, color: colors.primary },
    { label: 'Completed Tasks', value: '156', icon: Target, color: colors.secondary },
    { label: 'Study Streak', value: '12 days', icon: Trophy, color: colors.tertiary },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Card style={styles.profileCard}>
          <Card.Content style={styles.profileContent}>
            <View style={styles.profileHeader}>
              <Avatar.Text 
                size={80} 
                label="JS"
                style={[styles.profileAvatar, { backgroundColor: colors.primary }]}
              />
              <View style={styles.profileInfo}>
                <Text variant="headlineSmall" style={styles.profileName}>
                  John Smith
                </Text>
                <Text variant="bodyMedium" style={styles.profileEmail}>
                  john.smith@university.edu
                </Text>
                <Text variant="bodySmall" style={styles.profileRole}>
                  Computer Science Student
                </Text>
              </View>
            </View>
            <Button 
              mode="outlined" 
              style={styles.editButton}
              icon={() => <User size={16} color={colors.primary} strokeWidth={2} />}
            >
              Edit Profile
            </Button>
          </Card.Content>
        </Card>

        <View style={styles.statsSection}>
          <Text variant="titleMedium" style={styles.sectionTitle}>Your Statistics</Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <Card key={index} style={styles.statCard}>
                <Card.Content style={styles.statContent}>
                  <stat.icon size={24} color={stat.color} strokeWidth={2} />
                  <Text variant="headlineSmall" style={styles.statValue}>
                    {stat.value}
                  </Text>
                  <Text variant="bodySmall" style={styles.statLabel}>
                    {stat.label}
                  </Text>
                </Card.Content>
              </Card>
            ))}
          </View>
        </View>

        <Card style={styles.settingsCard}>
          <Card.Content style={styles.settingsContent}>
            <Text variant="titleMedium" style={styles.sectionTitle}>Settings</Text>
            
            <List.Item
              title="Dark Mode"
              description="Toggle between light and dark theme"
              left={() => <Moon size={24} color={colors.onSurface} strokeWidth={2} />}
              right={() => (
                <Switch
                  value={isDark}
                  onValueChange={(value) => setThemeMode(value ? 'dark' : 'light')}
                  color={colors.primary}
                />
              )}
              style={styles.listItem}
            />
            
            <Divider style={styles.divider} />
            
            <List.Item
              title="Notifications"
              description="Manage your notification preferences"
              left={() => <Bell size={24} color={colors.onSurface} strokeWidth={2} />}
              right={() => <List.Icon icon="chevron-right" color={colors.onSurfaceVariant} />}
              onPress={() => {}}
              style={styles.listItem}
            />
            
            <Divider style={styles.divider} />
            
            <List.Item
              title="Study Preferences"
              description="Customize your study settings"
              left={() => <Settings size={24} color={colors.onSurface} strokeWidth={2} />}
              right={() => <List.Icon icon="chevron-right" color={colors.onSurfaceVariant} />}
              onPress={() => {}}
              style={styles.listItem}
            />
          </Card.Content>
        </Card>

        <Card style={styles.settingsCard}>
          <Card.Content style={styles.settingsContent}>
            <Text variant="titleMedium" style={styles.sectionTitle}>Support</Text>
            
            <List.Item
              title="Help & FAQ"
              description="Get answers to common questions"
              left={() => <HelpCircle size={24} color={colors.onSurface} strokeWidth={2} />}
              right={() => <List.Icon icon="chevron-right" color={colors.onSurfaceVariant} />}
              onPress={() => {}}
              style={styles.listItem}
            />
            
            <Divider style={styles.divider} />
            
            <List.Item
              title="Contact Support"
              description="Get help with your account"
              left={() => <User size={24} color={colors.onSurface} strokeWidth={2} />}
              right={() => <List.Icon icon="chevron-right" color={colors.onSurfaceVariant} />}
              onPress={() => {}}
              style={styles.listItem}
            />
          </Card.Content>
        </Card>

        <View style={styles.signOutSection}>
          <Button 
            mode="outlined"
            style={styles.signOutButton}
            buttonColor={colors.errorContainer}
            textColor={colors.onErrorContainer}
            icon={() => <LogOut size={16} color={colors.onErrorContainer} strokeWidth={2} />}
            onPress={() => {}}
          >
            Sign Out
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 24,
    backgroundColor: colors.surface,
    elevation: 3,
    borderRadius: 16,
  },
  profileContent: {
    paddingVertical: 28,
    paddingHorizontal: 20,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  profileAvatar: {
    marginRight: 20,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: colors.onSurface,
    fontWeight: '700',
    fontSize: 20,
  },
  profileEmail: {
    color: colors.onSurfaceVariant,
    marginTop: 6,
    fontSize: 16,
  },
  profileRole: {
    color: colors.onSurfaceVariant,
    marginTop: 4,
    fontSize: 14,
  },
  editButton: {
    borderColor: colors.primary,
    borderWidth: 2,
    borderRadius: 12,
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    color: colors.onBackground,
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  statCard: {
    flex: 1,
    minWidth: 110,
    backgroundColor: colors.surface,
    elevation: 2,
    borderRadius: 12,
  },
  statContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  statValue: {
    color: colors.onSurface,
    fontWeight: '700',
    marginVertical: 12,
    fontSize: 20,
  },
  statLabel: {
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    fontSize: 12,
  },
  settingsCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: colors.surface,
    elevation: 2,
    borderRadius: 12,
  },
  settingsContent: {
    paddingVertical: 20,
    paddingHorizontal: 4,
  },
  listItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    minHeight: 56,
  },
  divider: {
    backgroundColor: colors.outline,
    marginVertical: 8,
    marginHorizontal: 16,
    opacity: 0.3,
  },
  signOutSection: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    marginTop: 20,
  },
  signOutButton: {
    borderColor: colors.onErrorContainer,
    borderWidth: 2,
    borderRadius: 12,
  },
});