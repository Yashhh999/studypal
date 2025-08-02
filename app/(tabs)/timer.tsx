import React, { useState, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { 
  Text, 
  Card, 
  Button, 
  ProgressBar,
  Chip,
  IconButton 
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Play, Pause, Square, RotateCcw, Settings } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

export default function TimerScreen() {
  const { colors } = useTheme();
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [currentSession, setCurrentSession] = useState('focus');
  const [completedSessions, setCompletedSessions] = useState(0);
  
  const styles = createStyles(colors);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = currentSession === 'focus' 
    ? 1 - (timeLeft / (25 * 60))
    : 1 - (timeLeft / (5 * 60));

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            setIsRunning(false);
            Switch between focus and break
            if (currentSession === 'focus') {
              setCompletedSessions(prev => prev + 1);
              setCurrentSession('break');
              setTimeLeft(5 * 60);
            } else {
              setCurrentSession('focus');
              setTimeLeft(25 * 60); 
            }
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, currentSession]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(currentSession === 'focus' ? 25 * 60 : 5 * 60);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.title}>Pomodoro Timer</Text>
        <IconButton 
          icon={() => <Settings size={24} color={colors.onSurface} strokeWidth={2} />}
          size={24}
        />
      </View>

      <View style={styles.sessionInfo}>
        <Chip 
          mode="outlined"
          style={[
            styles.sessionChip,
            currentSession === 'focus' ? styles.focusChip : styles.breakChip
          ]}
          textStyle={styles.sessionChipText}
        >
          {currentSession === 'focus' ? 'Focus Session' : 'Break Time'}
        </Chip>
        <Text variant="bodyMedium" style={styles.sessionCounter}>
          Sessions completed: {completedSessions}
        </Text>
      </View>

      <Card style={styles.timerCard}>
        <Card.Content style={styles.timerContent}>
          <View style={styles.timerDisplay}>
            <Text variant="displayLarge" style={styles.timeText}>
              {formatTime(timeLeft)}
            </Text>
            <ProgressBar 
              progress={progress}
              color={currentSession === 'focus' ? colors.primary : colors.secondary}
              style={styles.progressBar}
            />
            <Text variant="bodyMedium" style={styles.progressText}>
              {Math.round(progress * 100)}% complete
            </Text>
          </View>
        </Card.Content>
      </Card>

      <View style={styles.controls}>
        <Button
          mode="contained"
          onPress={isRunning ? handlePause : handleStart}
          style={styles.primaryButton}
          contentStyle={styles.buttonContent}
          icon={() => isRunning 
            ? <Pause size={20} color={colors.onPrimary} strokeWidth={2} />
            : <Play size={20} color={colors.onPrimary} strokeWidth={2} />
          }
        >
          {isRunning ? 'Pause' : 'Start'}
        </Button>
        
        <View style={styles.secondaryControls}>
          <Button
            mode="outlined"
            onPress={handleReset}
            style={styles.secondaryButton}
            contentStyle={styles.buttonContent}
            icon={() => <RotateCcw size={18} color={colors.primary} strokeWidth={2} />}
          >
            Reset
          </Button>
          
          <Button
            mode="outlined"
            onPress={() => setIsRunning(false)}
            style={styles.secondaryButton}
            contentStyle={styles.buttonContent}
            icon={() => <Square size={18} color={colors.primary} strokeWidth={2} />}
          >
            Stop
          </Button>
        </View>
      </View>

      <Card style={styles.settingsCard}>
        <Card.Content style={styles.settingsContent}>
          <Text variant="titleMedium" style={styles.settingsTitle}>Quick Settings</Text>
          <View style={styles.settingsRow}>
            <Button
              mode={currentSession === 'focus' ? 'contained' : 'outlined'}
              onPress={() => {
                setCurrentSession('focus');
                setTimeLeft(25 * 60);
                setIsRunning(false);
              }}
              style={styles.settingButton}
            >
              25 min Focus
            </Button>
            <Button
              mode={currentSession === 'break' ? 'contained' : 'outlined'}
              onPress={() => {
                setCurrentSession('break');
                setTimeLeft(5 * 60);
                setIsRunning(false);
              }}
              style={styles.settingButton}
            >
              5 min Break
            </Button>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.statsCard}>
        <Card.Content style={styles.statsContent}>
          <Text variant="titleMedium" style={styles.statsTitle}>Today's Focus</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text variant="headlineSmall" style={styles.statNumber}>
                {completedSessions}
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>Sessions</Text>
            </View>
            <View style={styles.statItem}>
              <Text variant="headlineSmall" style={styles.statNumber}>
                {Math.floor(completedSessions * 25 / 60)}h {(completedSessions * 25) % 60}m
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>Focus Time</Text>
            </View>
          </View>
        </Card.Content>
      </Card>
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
  sessionInfo: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sessionChip: {
    marginBottom: 12,
    paddingHorizontal: 16,
    height: 36,
  },
  focusChip: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  breakChip: {
    borderColor: colors.secondary,
    borderWidth: 2,
  },
  sessionChipText: {
    fontWeight: '600',
    fontSize: 16,
  },
  sessionCounter: {
    color: colors.onSurfaceVariant,
    fontSize: 16,
  },
  timerCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: colors.surface,
    elevation: 4,
    borderRadius: 20,
  },
  timerContent: {
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  timerDisplay: {
    alignItems: 'center',
  },
  timeText: {
    color: colors.onSurface,
    fontWeight: '200',
    marginBottom: 32,
    fontSize: 64,
  },
  progressBar: {
    width: '100%',
    height: 12,
    borderRadius: 6,
    marginBottom: 16,
  },
  progressText: {
    color: colors.onSurfaceVariant,
    fontSize: 16,
  },
  controls: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  primaryButton: {
    marginBottom: 16,
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 12,
  },
  secondaryControls: {
    flexDirection: 'row',
    gap: 16,
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 12,
  },
  settingsCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: colors.surface,
    elevation: 2,
    borderRadius: 16,
  },
  settingsContent: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  settingsTitle: {
    color: colors.onSurface,
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 16,
  },
  settingsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  settingButton: {
    flex: 1,
    borderRadius: 12,
  },
  statsCard: {
    marginHorizontal: 20,
    backgroundColor: colors.surface,
    elevation: 2,
    borderRadius: 16,
  },
  statsContent: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  statsTitle: {
    color: colors.onSurface,
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 28,
  },
  statLabel: {
    color: colors.onSurfaceVariant,
    marginTop: 8,
    fontSize: 14,
    textAlign: 'center',
  },
});