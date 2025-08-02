import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { 
  Text, 
  Card, 
  Avatar, 
  Chip,
  SegmentedButtons 
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Trophy, Medal, Award } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

export default function LeaderboardScreen() {
  const { colors } = useTheme();
  const [period, setPeriod] = useState('week');
  
  const styles = createStyles(colors);

  const leaderboard = [
    { id: 1, name: 'Sarah Chen', hours: 42.5, rank: 1, avatar: 'SC', streak: 7 },
    { id: 2, name: 'Alex Rodriguez', hours: 38.2, rank: 2, avatar: 'AR', streak: 5 },
    { id: 3, name: 'Emma Johnson', hours: 35.8, rank: 3, avatar: 'EJ', streak: 12 },
    { id: 4, name: 'John Smith', hours: 32.1, rank: 4, avatar: 'JS', streak: 3 },
    { id: 5, name: 'Maya Patel', hours: 29.7, rank: 5, avatar: 'MP', streak: 8 },
    { id: 6, name: 'David Kim', hours: 28.3, rank: 6, avatar: 'DK', streak: 2 },
    { id: 7, name: 'Lisa Wang', hours: 26.9, rank: 7, avatar: 'LW', streak: 4 },
    { id: 8, name: 'Michael Brown', hours: 25.1, rank: 8, avatar: 'MB', streak: 6 },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy size={24} color={colors.tertiary} strokeWidth={2} />;
      case 2:
        return <Medal size={24} color={colors.onSurfaceVariant} strokeWidth={2} />;
      case 3:
        return <Award size={24} color={colors.secondary} strokeWidth={2} />;
      default:
        return (
          <View style={styles.rankNumber}>
            <Text variant="bodyMedium" style={styles.rankText}>{rank}</Text>
          </View>
        );
    }
  };

  const getRankStyle = (rank: number) => {
    if (rank <= 3) {
      return styles.topRankCard;
    }
    return styles.regularRankCard;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.title}>Leaderboard</Text>
      </View>

      <View style={styles.filterContainer}>
        <SegmentedButtons
          value={period}
          onValueChange={setPeriod}
          buttons={[
            { value: 'week', label: 'This Week' },
            { value: 'month', label: 'This Month' },
            { value: 'all', label: 'All Time' },
          ]}
          style={styles.segmentedButtons}
        />
      </View>

      <Card style={styles.myRankCard}>
        <Card.Content style={styles.myRankContent}>
          <View style={styles.myRankHeader}>
            <Text variant="titleMedium" style={styles.myRankTitle}>Your Ranking</Text>
            <Chip 
              mode="flat"
              style={styles.rankChip}
              textStyle={styles.rankChipText}
            >
              #4
            </Chip>
          </View>
          <View style={styles.myRankStats}>
            <View style={styles.statItem}>
              <Text variant="headlineSmall" style={styles.statNumber}>32.1h</Text>
              <Text variant="bodySmall" style={styles.statLabel}>Study Time</Text>
            </View>
            <View style={styles.statItem}>
              <Text variant="headlineSmall" style={styles.statNumber}>3</Text>
              <Text variant="bodySmall" style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statItem}>
              <Text variant="headlineSmall" style={styles.statNumber}>+2</Text>
              <Text variant="bodySmall" style={styles.statLabel}>This Week</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <ScrollView style={styles.leaderboardList} showsVerticalScrollIndicator={false}>
        <Text variant="titleMedium" style={styles.sectionTitle}>Top Performers</Text>
        
        {leaderboard.map((user) => (
          <Card key={user.id} style={[styles.userCard, getRankStyle(user.rank)]}>
            <Card.Content style={styles.userContent}>
              <View style={styles.userHeader}>
                <View style={styles.rankContainer}>
                  {getRankIcon(user.rank)}
                </View>
                <Avatar.Text 
                  size={40} 
                  label={user.avatar}
                  style={[styles.userAvatar, { backgroundColor: colors.primary }]}
                />
                <View style={styles.userInfo}>
                  <Text variant="bodyLarge" style={styles.userName}>
                    {user.name}
                  </Text>
                  <Text variant="bodySmall" style={styles.userStats}>
                    {user.hours}h studied • {user.streak} day streak
                  </Text>
                </View>
                <View style={styles.userRank}>
                  <Text variant="bodyLarge" style={styles.rankPosition}>
                    #{user.rank}
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    color: colors.onBackground,
    fontWeight: '700',
    fontSize: 24,
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  segmentedButtons: {
    backgroundColor: colors.surfaceVariant,
    borderRadius: 12,
  },
  myRankCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: colors.primaryContainer,
    elevation: 3,
    borderRadius: 16,
  },
  myRankContent: {
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  myRankHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  myRankTitle: {
    color: colors.onPrimaryContainer,
    fontWeight: '600',
    fontSize: 18,
  },
  rankChip: {
    backgroundColor: colors.primary,
    height: 32,
    paddingHorizontal: 16,
  },
  rankChipText: {
    color: colors.onPrimary,
    fontWeight: '700',
    fontSize: 16,
  },
  myRankStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: colors.onPrimaryContainer,
    fontWeight: '700',
    fontSize: 24,
  },
  statLabel: {
    color: colors.onPrimaryContainer,
    opacity: 0.7,
    marginTop: 8,
    fontSize: 14,
    textAlign: 'center',
  },
  leaderboardList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: colors.onBackground,
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 16,
  },
  userCard: {
    backgroundColor: colors.surface,
    elevation: 2,
    marginBottom: 12,
    borderRadius: 12,
  },
  topRankCard: {
    borderLeftWidth: 5,
    borderLeftColor: colors.primary,
  },
  regularRankCard: {},
  userContent: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankContainer: {
    width: 36,
    alignItems: 'center',
    marginRight: 16,
  },
  rankNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    color: colors.onSurfaceVariant,
    fontWeight: '600',
    fontSize: 14,
  },
  userAvatar: {
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: colors.onSurface,
    fontWeight: '600',
    fontSize: 16,
  },
  userStats: {
    color: colors.onSurfaceVariant,
    marginTop: 4,
    fontSize: 14,
  },
  userRank: {
    alignItems: 'flex-end',
  },
  rankPosition: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 18,
  },
});