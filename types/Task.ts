export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  priority: 'low' | 'medium' | 'high';
  isPublic: boolean;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId?: string;
  userName?: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  dueDate: Date;
  priority: 'low' | 'medium' | 'high';
  isPublic: boolean;
}