import { api } from '../api';
import { Task, CreateTaskRequest, UpdateTaskRequest } from '@/types';

export const tasksApi = {
  // Get all tasks (with optional filter for all vs user-specific)
  getTasks: async (all?: boolean): Promise<Task[]> => {
    const params = all ? { all: 'true' } : {};
    const response = await api.get<Task[]>('/tasks', { params });
    return response.data;
  },

  // Get tasks assigned to current user
  getMyTasks: async (): Promise<Task[]> => {
    const response = await api.get<Task[]>('/tasks/my-tasks');
    return response.data;
  },

  // Get tasks created by current user
  getCreatedTasks: async (): Promise<Task[]> => {
    const response = await api.get<Task[]>('/tasks/created-tasks');
    return response.data;
  },

  // Get single task
  getTask: async (id: string): Promise<Task> => {
    const response = await api.get<Task>(`/tasks/${id}`);
    return response.data;
  },

  // Create new task
  createTask: async (taskData: CreateTaskRequest): Promise<Task> => {
    const response = await api.post<Task>('/tasks', taskData);
    return response.data;
  },

  // Update task
  updateTask: async (id: string, taskData: UpdateTaskRequest): Promise<Task> => {
    const response = await api.patch<Task>(`/tasks/${id}`, taskData);
    return response.data;
  },

  // Delete task
  deleteTask: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};
