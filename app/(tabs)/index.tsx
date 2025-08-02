import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Card, Text, Button, Avatar, ProgressBar, IconButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BookOpen, Clock, Target, Users } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

export default function HomeScreen() {
  const { colors } = useTheme();

  const styles = createStyles(colors);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Avatar.Text size={56} label="JS" style={styles.avatar} />
            <View style={styles.headerText}>
              <Text variant="headlineSmall" style={styles.greeting}>
                Good morning, John!
              </Text>
              <Text variant="bodyLarge" style={styles.subtitle}>
                Ready to conquer your studies?
              </Text>
            </View>
          </View>
          <IconButton 
            icon="bell-outline" 
            size={24} 
            iconColor={colors.onSurface}
            style={styles.notificationButton}
          />
        </View>

        <View style={styles.statsContainer}>
          <Card style={styles.statsCard}>
            <Card.Content style={styles.statsContent}>
              <View style={styles.statItem}>
                <BookOpen size={28} color={colors.primary} strokeWidth={2} />
                <Text variant="headlineSmall" style={styles.statNumber}>12</Text>
                <Text variant="bodyMedium" style={styles.statLabel}>Subjects</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Clock size={28} color={colors.secondary} strokeWidth={2} />
                <Text variant="headlineSmall" style={styles.statNumber}>4.5h</Text>
                <Text variant="bodyMedium" style={styles.statLabel}>Today</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Target size={28} color={colors.tertiary} strokeWidth={2} />
                <Text variant="headlineSmall" style={styles.statNumber}>85%</Text>
                <Text variant="bodyMedium" style={styles.statLabel}>Goal</Text>
              </View>
            </Card.Content>
          </Card>
        </View>

        <View style={styles.section}>
          <Text variant="titleMedium" style={styles.sectionTitle}>Today's Progress</Text>
          <Card style={styles.progressCard}>
            <Card.Content style={styles.progressContent}>
              <View style={styles.progressHeader}>
                <Text variant="titleMedium" style={styles.progressTitle}>Study Goal</Text>
                <Text variant="bodyLarge" style={styles.progressTime}>4.5h / 6h</Text>
              </View>
              <ProgressBar 
                progress={0.75} 
                color={colors.primary}
                style={styles.progressBar}
              />
              <Text variant="bodyMedium" style={styles.progressSubtext}>
                75% complete • 1.5h remaining
              </Text>
            </Card.Content>
          </Card>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="titleMedium" style={styles.sectionTitle}>Upcoming Tasks</Text>
            <Button mode="text" onPress={() => {}}>View All</Button>
          </View>
          
          <Card style={styles.taskCard}>
            <Card.Content style={styles.taskContent}>
              <View style={styles.taskHeader}>
                <View style={styles.taskInfo}>
                  <Text variant="titleMedium" style={styles.taskTitle}>Math Assignment</Text>
                  <Text variant="bodyMedium" style={styles.taskSubject}>Calculus • Due Tomorrow</Text>
                </View>
                <View style={[styles.priorityBadge, styles.highPriority]}>
                  <Text variant="bodyMedium" style={styles.priorityText}>High</Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.taskCard}>
            <Card.Content style={styles.taskContent}>
              <View style={styles.taskHeader}>
                <View style={styles.taskInfo}>
                  <Text variant="titleMedium" style={styles.taskTitle}>History Essay</Text>
                  <Text variant="bodyMedium" style={styles.taskSubject}>World War II • Due Friday</Text>
                </View>
                <View style={[styles.priorityBadge, styles.mediumPriority]}>
                  <Text variant="bodyMedium" style={styles.priorityText}>Medium</Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="titleMedium" style={styles.sectionTitle}>Active Study Groups</Text>
            <Button mode="text" onPress={() => {}}>View All</Button>
          </View>
          
          <Card style={styles.groupCard}>
            <Card.Content style={styles.groupContent}>
              <View style={styles.groupHeader}>
                <Users size={24} color={colors.primary} strokeWidth={2} />
                <Text variant="titleMedium" style={styles.groupTitle}>Physics Study Group</Text>
              </View>
              <Text variant="bodyMedium" style={styles.groupMembers}>8 members • Next session: Today 3PM</Text>
              <Button 
                mode="outlined" 
                style={styles.joinButton}
                contentStyle={styles.joinButtonContent}
              >
                Join Session
              </Button>
            </Card.Content>
          </Card>
        </View>

        <View style={styles.section}>
          <Text variant="titleMedium" style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <Button 
              mode="contained" 
              style={styles.actionButton}
              contentStyle={styles.actionButtonContent}
              onPress={() => {}}
            >
              Start Timer
            </Button>
            <Button 
              mode="outlined" 
              style={styles.actionButton}
              contentStyle={styles.actionButtonContent}
              onPress={() => {}}
            >
              Add Task
            </Button>
          </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    backgroundColor: colors.primary,
  },
  headerText: {
    marginLeft: 16,
    flex: 1,
  },
  greeting: {
    color: colors.onBackground,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  notificationButton: {
    margin: 0,
  },
  statsContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  statsCard: {
    backgroundColor: colors.surface,
    elevation: 3,
    borderRadius: 16,
  },
  statsContent: {
    paddingVertical: 24,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    color: colors.onSurface,
    fontWeight: '700',
    marginTop: 12,
  },
  statLabel: {
    color: colors.onSurfaceVariant,
    marginTop: 8,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 60,
    backgroundColor: colors.outline,
    opacity: 0.3,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    color: colors.onBackground,
    fontWeight: '600',
    fontSize: 18,
  },
  progressCard: {
    backgroundColor: colors.surface,
    elevation: 2,
    borderRadius: 16,
  },
  progressContent: {
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressTitle: {
    color: colors.onSurface,
    fontWeight: '600',
  },
  progressTime: {
    color: colors.onSurfaceVariant,
  },
  progressBar: {
    height: 10,
    borderRadius: 5,
    marginBottom: 12,
  },
  progressSubtext: {
    color: colors.onSurfaceVariant,
  },
  taskCard: {
    backgroundColor: colors.surface,
    elevation: 2,
    marginBottom: 12,
    borderRadius: 12,
  },
  taskContent: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    color: colors.onSurface,
    fontWeight: '600',
  },
  taskSubject: {
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    minWidth: 60,
    alignItems: 'center',
  },
  highPriority: {
    backgroundColor: colors.errorContainer,
  },
  mediumPriority: {
    backgroundColor: colors.tertiaryContainer,
  },
  priorityText: {
    color: colors.onErrorContainer,
    fontWeight: '600',
  },
  groupCard: {
    backgroundColor: colors.surface,
    elevation: 2,
    borderRadius: 12,
  },
  groupContent: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  groupTitle: {
    color: colors.onSurface,
    fontWeight: '600',
    marginLeft: 12,
  },
  groupMembers: {
    color: colors.onSurfaceVariant,
    marginBottom: 16,
  },
  joinButton: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  joinButtonContent: {
    paddingVertical: 8,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    flex: 1,
  },
  actionButtonContent: {
    paddingVertical: 12,
  },
});