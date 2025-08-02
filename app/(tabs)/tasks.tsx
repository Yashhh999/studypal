import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Modal } from 'react-native';
import { 
  Text, 
  Card, 
  FAB, 
  Searchbar,
  SegmentedButtons,
  Button 
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Filter, Plus, Users } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { IconButton } from 'react-native-paper';
import { Task, TaskFormData } from '@/types/Task';
import { TaskService } from '@/services/TaskService';
import TaskForm from '@/components/TaskForm';
import TaskItem from '@/components/TaskItem';
import { v4 as uuidv4 } from 'react-native-uuid';

export default function TasksScreen() {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showHubView, setShowHubView] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [publicTasks, setPublicTasks] = useState<Task[]>([]);
  
  const styles = createStyles(colors);

  React.useEffect(() => {
    loadTasks();
    loadPublicTasks();
  }, []);

  const loadTasks = async () => {
    const loadedTasks = await TaskService.getLocalTasks();
    setTasks(loadedTasks);
  };

  const loadPublicTasks = async () => {
    const loadedPublicTasks = await TaskService.getPublicTasks();
    setPublicTasks(loadedPublicTasks);
  };

  const handleAddTask = async (formData: TaskFormData) => {
    const newTask: Task = {
      id: uuidv4() as string,
      ...formData,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      userId: 'current-user-id', 
      userName: 'John Smith', 
    };

    await TaskService.addTask(newTask);
    await loadTasks();
    setShowAddForm(false);
  };

  const handleEditTask = async (formData: TaskFormData) => {
    if (editingTask) {
      const updatedTask: Task = {
        ...editingTask,
        ...formData,
        updatedAt: new Date(),
      };

      await TaskService.updateTask(updatedTask);
      await loadTasks();
      setEditingTask(null);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    await TaskService.deleteTask(taskId);
    await loadTasks();
  };

  const handleToggleComplete = async (taskId: string) => {
    await TaskService.toggleTaskCompletion(taskId);
    await loadTasks();
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || 
                         (filter === 'pending' && !task.completed) ||
                         (filter === 'completed' && task.completed);
    
    return matchesSearch && matchesFilter;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.title}>Tasks</Text>
        <View style={styles.headerActions}>
          <Button
            mode="text"
            onPress={() => setShowHubView(!showHubView)}
            icon={() => <Users size={20} color={colors.primary} strokeWidth={2} />}
          >
            {showHubView ? 'My Tasks' : 'Hub'}
          </Button>
          <IconButton 
            icon={() => <Calendar size={24} color={colors.onSurface} strokeWidth={2} />}
            size={24}
          />
          <IconButton 
            icon={() => <Filter size={24} color={colors.onSurface} strokeWidth={2} />}
            size={24}
          />
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search tasks..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
          inputStyle={styles.searchInput}
        />
      </View>

      {!showHubView && (
        <>
          <View style={styles.filterContainer}>
            <SegmentedButtons
              value={filter}
              onValueChange={setFilter}
              buttons={[
                { value: 'all', label: 'All' },
                { value: 'pending', label: 'Pending' },
                { value: 'completed', label: 'Completed' },
              ]}
              style={styles.segmentedButtons}
            />
          </View>

          <ScrollView style={styles.tasksList} showsVerticalScrollIndicator={false}>
            {filteredTasks.length === 0 ? (
              <Card style={styles.emptyCard}>
                <Card.Content style={styles.emptyContent}>
                  <Text variant="bodyLarge" style={styles.emptyText}>
                    {searchQuery ? 'No tasks match your search' : 'No tasks yet'}
                  </Text>
                  <Text variant="bodySmall" style={styles.emptySubtext}>
                    {searchQuery ? 'Try adjusting your search terms' : 'Tap the + button to add your first task'}
                  </Text>
                </Card.Content>
              </Card>
            ) : (
              filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggleComplete={handleToggleComplete}
                  onEdit={setEditingTask}
                  onDelete={handleDeleteTask}
                />
              ))
            )}
          </ScrollView>
        </>
      )}

      {showHubView && (
        <ScrollView style={styles.tasksList} showsVerticalScrollIndicator={false}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Shared Tasks from Study Groups
          </Text>
          {publicTasks.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Card.Content style={styles.emptyContent}>
                <Text variant="bodyLarge" style={styles.emptyText}>
                  No shared tasks yet
                </Text>
                <Text variant="bodySmall" style={styles.emptySubtext}>
                  Tasks shared by your study group members will appear here
                </Text>
              </Card.Content>
            </Card>
          ) : (
            publicTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={() => {}} 
                onEdit={() => {}}
                onDelete={() => {}}
              />
            ))
          )}
        </ScrollView>
      )}

      { Floating Action Button */}
      {!showHubView && (
        <FAB
          icon={() => <Plus size={24} color={colors.onPrimary} strokeWidth={2} />}
          style={[styles.fab, { backgroundColor: colors.primary }]}
          onPress={() => setShowAddForm(true)}
          color={colors.onPrimary}
        />
      )}

      <Modal
        visible={showAddForm}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <TaskForm
            onSubmit={handleAddTask}
            onCancel={() => setShowAddForm(false)}
            submitLabel="Add Task"
          />
        </SafeAreaView>
      </Modal>

      <Modal
        visible={!!editingTask}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <TaskForm
            initialData={editingTask || undefined}
            onSubmit={handleEditTask}
            onCancel={() => setEditingTask(null)}
            submitLabel="Update Task"
          />
        </SafeAreaView>
      </Modal>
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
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
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  segmentedButtons: {
    backgroundColor: colors.surfaceVariant,
    borderRadius: 12,
  },
  tasksList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  sectionTitle: {
    color: colors.onSurface,
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 16,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    elevation: 1,
    borderRadius: 12,
    marginTop: 40,
  },
  emptyContent: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: 12,
  },
  emptySubtext: {
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 20,
    right: 0,
    bottom: 0,
    elevation: 4,
    borderRadius: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
});