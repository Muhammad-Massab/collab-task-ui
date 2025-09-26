'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { Navbar } from '@/components/layout/Navbar';
import { TaskList } from '@/components/tasks/TaskList';
import { TaskModal } from '@/components/tasks/TaskModal';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '@/hooks/useTasks';
import { Task, CreateTaskRequest, UpdateTaskRequest } from '@/types';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

export default function DashboardPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'my' | 'created'>('all');

  // Queries
  const { data: allTasks = [], isLoading: isLoadingAll } = useTasks(true);
  const { data: myTasks = [], isLoading: isLoadingMy } = useTasks();
  
  // Mutations
  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();
  const deleteTaskMutation = useDeleteTask();

  // Get current tasks based on active tab
  const getCurrentTasks = () => {
    switch (activeTab) {
      case 'my':
        return myTasks;
      case 'all':
        return allTasks;
      default:
        return allTasks;
    }
  };

  const getCurrentLoading = () => {
    switch (activeTab) {
      case 'my':
        return isLoadingMy;
      case 'all':
        return isLoadingAll;
      default:
        return isLoadingAll;
    }
  };

  const handleCreateTask = async (data: CreateTaskRequest) => {
    await createTaskMutation.mutateAsync(data);
  };

  const handleUpdateTask = async (data: UpdateTaskRequest) => {
    if (editingTask) {
      await updateTaskMutation.mutateAsync({
        id: editingTask.id,
        data,
      });
    }
  };

  const handleDeleteTask = async (task: Task) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTaskMutation.mutateAsync(task.id);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
  };

  const closeModal = () => {
    setIsCreateModalOpen(false);
    setEditingTask(null);
  };

  // Calculate stats
  const stats = {
    total: allTasks.length,
    todo: allTasks.filter(t => t.status === 'todo').length,
    inProgress: allTasks.filter(t => t.status === 'in_progress').length,
    done: allTasks.filter(t => t.status === 'done').length,
    myTasks: myTasks.length,
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="mt-2 text-gray-600">
              Manage and track your tasks efficiently
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Tasks</CardDescription>
                <CardTitle className="text-2xl">{stats.total}</CardTitle>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>My Tasks</CardDescription>
                <CardTitle className="text-2xl">{stats.myTasks}</CardTitle>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Todo</CardDescription>
                <CardTitle className="text-2xl text-gray-600">{stats.todo}</CardTitle>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>In Progress</CardDescription>
                <CardTitle className="text-2xl text-blue-600">{stats.inProgress}</CardTitle>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Completed</CardDescription>
                <CardTitle className="text-2xl text-green-600">{stats.done}</CardTitle>
              </CardHeader>
            </Card>
          </div>

          {/* Tab Navigation */}
          <div className="mb-6">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('all')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'all'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                All Tasks
              </button>
              <button
                onClick={() => setActiveTab('my')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'my'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Tasks
              </button>
            </nav>
          </div>

          {/* Task List */}
          <TaskList
            tasks={getCurrentTasks()}
            isLoading={getCurrentLoading()}
            onCreateTask={() => setIsCreateModalOpen(true)}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
          />
        </main>

        {/* Modals */}
        <TaskModal
          isOpen={isCreateModalOpen}
          onClose={closeModal}
          onSubmit={handleCreateTask}
          isLoading={createTaskMutation.isPending}
        />
        
        {editingTask && (
          <TaskModal
            isOpen={true}
            onClose={closeModal}
            onSubmit={(data) => handleUpdateTask(data as UpdateTaskRequest)}
            task={editingTask}
            isLoading={updateTaskMutation.isPending}
          />
        )}
      </div>
    </ProtectedRoute>
  );
}
