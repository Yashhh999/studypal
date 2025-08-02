import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, Platform } from 'react-native';
import { 
  Text, 
  TextInput, 
  Button, 
  Card, 
  SegmentedButtons,
  Switch,
} from 'react-native-paper';

import { Calendar, Clock } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { TaskFormData } from '@/types/Task';

interface TaskFormProps {
  initialData?: Partial<TaskFormData>;
  onSubmit: (data: TaskFormData) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export default function TaskForm({ 
  initialData, 
  onSubmit, 
  onCancel, 
  submitLabel = 'Add Task' 
}: TaskFormProps) {
  const { colors } = useTheme();
  const [formData, setFormData] = useState<TaskFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    dueDate: initialData?.dueDate || new Date(),
    priority: initialData?.priority || 'medium',
    isPublic: initialData?.isPublic || false,
  });

  const styles = createStyles(colors);

  const handleSubmit = () => {
    if (formData.title.trim()) {
      onSubmit(formData);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const handleDatePress = () => {
       const tomorrow = new Date(formData.dueDate);
    tomorrow.setDate(tomorrow.getDate() + 1);
    setFormData({ ...formData, dueDate: tomorrow });
  };

  const handleTimePress = () => {
    const newTime = new Date(formData.dueDate);
    newTime.setHours(newTime.getHours() + 1);
    setFormData({ ...formData, dueDate: newTime });
  };
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Card style={styles.formCard}>
        <Card.Content style={styles.formContent}>
          <Text variant="headlineSmall" style={styles.formTitle}>
            {submitLabel}
          </Text>

          <View style={styles.inputGroup}>
            <Text variant="bodyMedium" style={styles.inputLabel}>
              Task Title *
            </Text>
            <TextInput
              value={formData.title}
              onChangeText={(text) => setFormData({ ...formData, title: text })}
              placeholder="Enter task title..."
              style={styles.textInput}
              mode="outlined"
              outlineColor={colors.outline}
              activeOutlineColor={colors.primary}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text variant="bodyMedium" style={styles.inputLabel}>
              Description
            </Text>
            <TextInput
              value={formData.description}
              onChangeText={(text) => setFormData({ ...formData, description: text })}
              placeholder="Add task description..."
              style={styles.textInput}
              mode="outlined"
              multiline
              numberOfLines={3}
              outlineColor={colors.outline}
              activeOutlineColor={colors.primary}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text variant="bodyMedium" style={styles.inputLabel}>
              Due Date & Time
            </Text>
            <View style={styles.dateTimeRow}>
              <Button
                mode="outlined"
                onPress={handleDatePress}
                style={styles.dateTimeButton}
                icon={() => <Calendar size={16} color={colors.primary} strokeWidth={2} />}
              >
                {formatDate(formData.dueDate)}
              </Button>
              <Button
                mode="outlined"
                onPress={handleTimePress}
                style={styles.dateTimeButton}
                icon={() => <Clock size={16} color={colors.primary} strokeWidth={2} />}
              >
                {formatTime(formData.dueDate)}
              </Button>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text variant="bodyMedium" style={styles.inputLabel}>
              Priority Level
            </Text>
            <SegmentedButtons
              value={formData.priority}
              onValueChange={(value) => setFormData({ ...formData, priority: value as any })}
              buttons={[
                { value: 'low', label: 'Low' },
                { value: 'medium', label: 'Medium' },
                { value: 'high', label: 'High' },
              ]}
              style={styles.segmentedButtons}
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text variant="bodyMedium" style={styles.inputLabel}>
                  Share with Study Group
                </Text>
                <Text variant="bodySmall" style={styles.toggleDescription}>
                  Make this task visible to your study group members
                </Text>
              </View>
              <Switch
                value={formData.isPublic}
                onValueChange={(value) => setFormData({ ...formData, isPublic: value })}
                color={colors.primary}
              />
            </View>
          </View>

          <View style={styles.actionButtons}>
            <Button
              mode="outlined"
              onPress={onCancel}
              style={styles.cancelButton}
            >
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleSubmit}
              style={styles.submitButton}
              disabled={!formData.title.trim()}
            >
              {submitLabel}
            </Button>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  formCard: {
    margin: 20,
    backgroundColor: colors.surface,
    elevation: 3,
    borderRadius: 16,
  },
  formContent: {
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  formTitle: {
    color: colors.onSurface,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 24,
  },
  inputLabel: {
    color: colors.onSurface,
    fontWeight: '600',
    marginBottom: 12,
  },
  textInput: {
    backgroundColor: colors.surface,
  },
  dateTimeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dateTimeButton: {
    flex: 1,
    borderColor: colors.outline,
  },
  segmentedButtons: {
    backgroundColor: colors.surfaceVariant,
    borderRadius: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleInfo: {
    flex: 1,
    marginRight: 16,
  },
  toggleDescription: {
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
    borderColor: colors.outline,
  },
  submitButton: {
    flex: 1,
  },
});