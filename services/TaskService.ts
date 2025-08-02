import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '@/types/Task';

const TASKS_STORAGE_KEY = '@studypal_tasks';

export class TaskService {
  static async getLocalTasks(): Promise<Task[]> {
    try {
      const tasksJson = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
      if (tasksJson) {
        const tasks = JSON.parse(tasksJson);
        return tasks.map((task: any) => ({
          ...task,
          dueDate: new Date(task.dueDate),
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt),
        }));
      }
      return [];
    } catch (error) {
      console.error('Error loading tasks:', error);
      return [];
    }
  }

  static async saveLocalTasks(tasks: Task[]): Promise<void> {
    try {
      await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  }

  static async addTask(task: Task): Promise<void> {
    const tasks = await this.getLocalTasks();
    tasks.push(task);
    await this.saveLocalTasks(tasks);
    
    if (task.isPublic) {
      await this.syncPublicTask(task);
    }
  }

  static async updateTask(updatedTask: Task): Promise<void> {
    const tasks = await this.getLocalTasks();
    const index = tasks.findIndex(task => task.id === updatedTask.id);
    if (index !== -1) {
      tasks[index] = { ...updatedTask, updatedAt: new Date() };
      await this.saveLocalTasks(tasks);
      
      if (updatedTask.isPublic) {
        await this.syncPublicTask(updatedTask);
      }
    }
  }

  static async deleteTask(taskId: string): Promise<void> {
    const tasks = await this.getLocalTasks();
    const filteredTasks = tasks.filter(task => task.id !== taskId);
    await this.saveLocalTasks(filteredTasks);
    
    await this.removePublicTask(taskId);
  }

  static async toggleTaskCompletion(taskId: string): Promise<void> {
    const tasks = await this.getLocalTasks();
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      task.updatedAt = new Date();
      await this.saveLocalTasks(tasks);
      
      if (task.isPublic) {
        await this.syncPublicTask(task);
      }
    }
  }

  static async syncPublicTask(task: Task): Promise<void> {
    try {
      console.log('Syncing public task to Firebase:', task.title);
    } catch (error) {
      console.error('Error syncing public task:', error);
    }
  }

  static async removePublicTask(taskId: string): Promise<void> {
    try {
      console.log('Removing public task from Firebase:', taskId);
    } catch (error) {
      console.error('Error removing public task:', error);
    }
  }

  static async getPublicTasks(): Promise<Task[]> {
    try {
      console.log('Fetching public tasks from Firebase');
      return [];
    } catch (error) {
      console.error('Error fetching public tasks:', error);
      return [];
    }
  }
}