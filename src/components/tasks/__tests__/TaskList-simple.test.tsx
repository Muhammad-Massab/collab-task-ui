import { render, screen, fireEvent } from '@testing-library/react';
import { TaskList } from '../TaskList';
import { Task, TaskStatus, TaskPriority } from '@/types';

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Task 1',
    description: 'First task',
    status: TaskStatus.TODO,
    priority: TaskPriority.HIGH,
    createdBy: {
      id: '1',
      email: 'user@example.com',
      firstName: 'John',
      lastName: 'Doe',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
    createdById: '1',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

describe('TaskList - Simple Tests', () => {
  it('renders tasks correctly', () => {
    render(<TaskList tasks={mockTasks} />);
    expect(screen.getByText('Task 1')).toBeInTheDocument();
  });

  it('shows empty state when no tasks', () => {
    render(<TaskList tasks={[]} />);
    expect(screen.getByText('No tasks found')).toBeInTheDocument();
  });

  it('shows loading spinner when loading', () => {
    render(<TaskList tasks={[]} isLoading={true} />);
    // Just check that the loading component renders without error
    const loadingElement = document.querySelector('.animate-spin');
    expect(loadingElement).toBeInTheDocument();
  });
});
