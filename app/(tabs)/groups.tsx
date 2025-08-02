import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { 
  Text, 
  Card, 
  Avatar, 
  Button, 
  Chip,
  FAB,
  Searchbar 
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Users, MessageCircle, Calendar, Search } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

export default function GroupsScreen() {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  
  const styles = createStyles(colors);

  const groups = [
    {
      id: 1,
      name: 'Physics Study Group',
      subject: 'Physics',
      members: 8,
      nextSession: 'Today 3PM',
      description: 'Weekly physics problem solving sessions',
      avatar: 'P',
      isActive: true,
    },
    {
      id: 2,
      name: 'Calculus Masters',
      subject: 'Mathematics',
      members: 12,
      nextSession: 'Tomorrow 2PM',
      description: 'Advanced calculus concepts and practice',
      avatar: 'C',
      isActive: true,
    },
    {
      id: 3,
      name: 'Chemistry Lab Partners',
      subject: 'Chemistry',
      members: 6,
      nextSession: 'Friday 1PM',
      description: 'Lab report discussions and exam prep',
      avatar: 'C',
      isActive: false,
    },
    {
      id: 4,
      name: 'Literature Circle',
      subject: 'English',
      members: 10,
      nextSession: 'Monday 4PM',
      description: 'Book discussions and essay reviews',
      avatar: 'L',
      isActive: true,
    },
  ];

  const filteredGroups = groups.filter(group =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.title}>Study Groups</Text>
        <Button mode="text" onPress={() => {}}>
          Discover
        </Button>
      </View>

      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search groups..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
          inputStyle={styles.searchInput}
          icon={() => <Search size={20} color={colors.onSurfaceVariant} strokeWidth={2} />}
        />
      </View>

      <ScrollView style={styles.groupsList} showsVerticalScrollIndicator={false}>
        <Text variant="titleMedium" style={styles.sectionTitle}>My Groups</Text>
        
        {filteredGroups.map((group) => (
          <Card key={group.id} style={styles.groupCard}>
            <Card.Content style={styles.groupContent}>
              <View style={styles.groupHeader}>
                <Avatar.Text 
                  size={48} 
                  label={group.avatar}
                  style={[styles.groupAvatar, { backgroundColor: colors.primary }]}
                />
                <View style={styles.groupInfo}>
                  <View style={styles.groupTitleRow}>
                    <Text variant="bodyLarge" style={styles.groupName}>
                      {group.name}
                    </Text>
                    {group.isActive && (
                      <Chip 
                        mode="flat"
                        style={styles.activeChip}
                        textStyle={styles.activeChipText}
                      >
                        Active
                      </Chip>
                    )}
                  </View>
                  <Text variant="bodySmall" style={styles.groupSubject}>
                    {group.subject}
                  </Text>
                  <Text variant="bodySmall" style={styles.groupDescription}>
                    {group.description}
                  </Text>
                </View>
              </View>

              <View style={styles.groupMeta}>
                <View style={styles.metaItem}>
                  <Users size={16} color={colors.onSurfaceVariant} strokeWidth={2} />
                  <Text variant="bodySmall" style={styles.metaText}>
                    {group.members} members
                  </Text>
                </View>
                <View style={styles.metaItem}>
                  <Calendar size={16} color={colors.onSurfaceVariant} strokeWidth={2} />
                  <Text variant="bodySmall" style={styles.metaText}>
                    {group.nextSession}
                  </Text>
                </View>
              </View>

              <View style={styles.groupActions}>
                <Button 
                  mode="contained"
                  style={styles.actionButton}
                  onPress={() => {}}
                >
                  Join Session
                </Button>
                <Button 
                  mode="outlined"
                  style={styles.actionButton}
                  icon={() => <MessageCircle size={16} color={colors.primary} strokeWidth={2} />}
                  onPress={() => {}}
                >
                  Chat
                </Button>
              </View>
            </Card.Content>
          </Card>
        ))}

        <Text variant="titleMedium" style={[styles.sectionTitle, styles.discoverTitle]}>
          Discover Groups
        </Text>
        
        <Card style={styles.discoverCard}>
          <Card.Content style={styles.discoverContent}>
            <Text variant="bodyLarge" style={styles.discoverText}>
              Find study groups that match your interests
            </Text>
            <Text variant="bodySmall" style={styles.discoverSubtext}>
              Connect with students studying similar subjects
            </Text>
            <Button 
              mode="contained"
              style={styles.discoverButton}
              onPress={() => {}}
            >
              Browse All Groups
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>

      <FAB
        icon="plus"
        label="Create Group"
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => {}}
        color={colors.onPrimary}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    color: colors.onBackground,
    fontWeight: '700',
    fontSize: 24,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchbar: {
    backgroundColor: colors.surfaceVariant,
    elevation: 0,
    borderRadius: 12,
    height: 48,
  },
  searchInput: {
    color: colors.onSurface,
    fontSize: 16,
  },
  groupsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: colors.onBackground,
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 16,
  },
  discoverTitle: {
    marginTop: 24,
  },
  groupCard: {
    backgroundColor: colors.surface,
    elevation: 2,
    marginBottom: 16,
    borderRadius: 12,
  },
  groupContent: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  groupHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  groupAvatar: {
    marginRight: 16,
  },
  groupInfo: {
    flex: 1,
  },
  groupTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  groupName: {
    color: colors.onSurface,
    fontWeight: '600',
    flex: 1,
    fontSize: 16,
  },
  activeChip: {
    backgroundColor: colors.secondaryContainer,
    height: 28,
    paddingHorizontal: 12,
  },
  activeChipText: {
    color: colors.onSecondaryContainer,
    fontSize: 12,
    fontWeight: '600',
  },
  groupSubject: {
    color: colors.primary,
    fontWeight: '600',
    marginBottom: 6,
    fontSize: 14,
  },
  groupDescription: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
  },
  groupMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    color: colors.onSurfaceVariant,
    marginLeft: 6,
    fontSize: 14,
  },
  groupActions: {
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
  },
  discoverCard: {
    backgroundColor: colors.surface,
    elevation: 2,
    marginBottom: 80,
    borderRadius: 12,
  },
  discoverContent: {
    paddingVertical: 32,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  discoverText: {
    color: colors.onSurface,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
    fontSize: 16,
  },
  discoverSubtext: {
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 14,
  },
  discoverButton: {
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  fab: {
    position: 'absolute',
    margin: 20,
    right: 0,
    bottom: 0,
    elevation: 4,
    borderRadius: 16,
  },
});