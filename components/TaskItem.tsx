import React from 'react';
import { StyleSheet, View } from 'react-native';
import { 
  Text, 
  Card, 
  Checkbox, 
  Chip,
  IconButton,
  Menu 
} from 'react-native-paper';
import { MoreVertical, Globe, Lock, Calendar } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { Task } from '@/types/Task';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export default function TaskItem({ task, onToggleComplete, onEdit, onDelete }: TaskItemProps) {
  const { colors } = useTheme();
  const [menuVisible, setMenuVisible] = React.useState(false);
  
  const styles = createStyles(colors);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return colors.error;
      case 'medium': return colors.tertiary;
      case 'low': return colors.secondary;
      default: return colors.outline;
    }
  };

  const formatDueDate = (date: Date) => {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Due Today';
    if (diffDays === 1) return 'Due Tomorrow';
    if (diffDays === -1) return 'Due Yesterday';
    if (diffDays < 0) return `Overdue by ${Math.abs(diffDays)} days`;
    if (diffDays <= 7) return `Due in ${diffDays} days`;
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
  };

  const isOverdue = () => {
    const now = new Date();
    return task.dueDate < now && !task.completed;
  };

  return (
    <Card style={[styles.taskCard, task.completed && styles.completedCard]}>
      <Card.Content style={styles.taskContent}>
        <View style={styles.taskHeader}>
          <Checkbox
            status={task.completed ? 'checked' : 'unchecked'}
            onPress={() => onToggleComplete(task.id)}
            color={colors.primary}
          />
          <View style={styles.taskInfo}>
            <View style={styles.taskTitleRow}>
              <Text 
                variant="bodyLarge" 
                style={[
                  styles.taskTitle,
                  task.completed && styles.completedTask
                ]}
                numberOfLines={2}
              >
                {task.title}
              </Text>
              <View style={styles.taskMeta}>
                {task.isPublic ? (
                  <Globe size={16} color={colors.primary} strokeWidth={2} />
                ) : (
                  <Lock size={16} color={colors.onSurfaceVariant} strokeWidth={2} />
                )}
                <Menu
                  visible={menuVisible}
                  onDismiss={() => setMenuVisible(false)}
                  anchor={
                    <IconButton
                      icon={() => <MoreVertical size={20} color={colors.onSurfaceVariant} strokeWidth={2} />}
                      size={20}
                      onPress={() => setMenuVisible(true)}
                    />
                  }
                >
                  <Menu.Item onPress={() => { onEdit(task); setMenuVisible(false); }} title="Edit" />
                  <Menu.Item onPress={() => { onDelete(task.id); setMenuVisible(false); }} title="Delete" />
                </Menu>
              </View>
            </View>
            
            {task.description && (
              <Text 
                variant="bodySmall" 
                style={[styles.taskDescription, task.completed && styles.completedText]}
                numberOfLines={2}
              >
                {task.description}
              </Text>
            )}
            
            <View style={styles.taskFooter}>
              <View style={styles.taskTags}>
                <Chip 
                  mode="outlined"
                  style={[styles.priorityChip, { borderColor: getPriorityColor(task.priority) }]}
                  textStyle={[styles.priorityText, { color: getPriorityColor(task.priority) }]}
                  compact
                >
                  {task.priority}
                </Chip>
                
                <View style={styles.dueDateContainer}>
                  <Calendar size={14} color={isOverdue() ? colors.error : colors.onSurfaceVariant} strokeWidth={2} />
                  <Text 
                    variant="bodySmall" 
                    style={[
                      styles.dueDate,
                      isOverdue() && styles.overdue,
                      task.completed && styles.completedText
                    ]}
                  >
                    {formatDueDate(task.dueDate)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  taskCard: {
    backgroundColor: colors.surface,
    elevation: 2,
    marginBottom: 12,
    borderRadius: 12,
  },
  completedCard: {
    opacity: 0.7,
  },
  taskContent: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  taskInfo: {
    flex: 1,
    marginLeft: 12,
  },
  taskTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  taskTitle: {
    color: colors.onSurface,
    fontWeight: '600',
    fontSize: 16,
    flex: 1,
    marginRight: 12,
  },
  completedTask: {
    textDecorationLine: 'line-through',
    color: colors.onSurfaceVariant,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  taskDescription: {
    color: colors.onSurfaceVariant,
    marginBottom: 12,
    fontSize: 14,
    lineHeight: 20,
  },
  completedText: {
    color: colors.onSurfaceVariant,
    opacity: 0.6,
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskTags: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  priorityChip: {
    backgroundColor: 'transparent',
    height: 28,
    paddingHorizontal: 8,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  dueDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dueDate: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
  },
  overdue: {
    color: colors.error,
    fontWeight: '600',
  },
});