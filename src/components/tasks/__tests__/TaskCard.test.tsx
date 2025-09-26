import { render, screen, fireEvent } from '@testing-library/react';
import { TaskCard } from '../TaskCard';
import { Task, TaskStatus, TaskPriority } from '@/types';

const mockTask: Task = {
  id: '1',
  title: 'Test Task',
  description: 'This is a test task',
  status: TaskStatus.TODO,
  priority: TaskPriority.MEDIUM,
  dueDate: '2024-12-31',
  assignedUser: {
    id: '2',
    email: 'user@example.com',
    firstName: 'John',
    lastName: 'Doe',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  createdBy: {
    id: '3',
    email: 'creator@example.com',
    firstName: 'Jane',
    lastName: 'Smith',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  createdById: '3',
  assignedUserId: '2',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

describe('TaskCard', () => {
  it('renders task information correctly', () => {
    render(<TaskCard task={mockTask} />);
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('This is a test task')).toBeInTheDocument();
    expect(screen.getByText('todo')).toBeInTheDocument();
    expect(screen.getByText('medium')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('handles edit button click', () => {
    const onEdit = jest.fn();
    render(<TaskCard task={mockTask} onEdit={onEdit} />);
    
    fireEvent.click(screen.getByText('Edit'));
    expect(onEdit).toHaveBeenCalledWith(mockTask);
  });

  it('handles delete button click', () => {
    const onDelete = jest.fn();
    render(<TaskCard task={mockTask} onDelete={onDelete} />);
    
    fireEvent.click(screen.getByText('Delete'));
    expect(onDelete).toHaveBeenCalledWith(mockTask);
  });

  it('hides actions when showActions is false', () => {
    render(<TaskCard task={mockTask} showActions={false} />);
    
    expect(screen.queryByText('Edit')).not.toBeInTheDocument();
    expect(screen.queryByText('Delete')).not.toBeInTheDocument();
  });

  it('shows overdue indicator for past due dates', () => {
    const overdueTask = {
      ...mockTask,
      dueDate: '2020-01-01',
    };
    
    render(<TaskCard task={overdueTask} />);
    expect(screen.getByText('(Overdue)')).toBeInTheDocument();
  });

  it('renders without assigned user', () => {
    const unassignedTask = {
      ...mockTask,
      assignedUser: undefined,
      assignedUserId: undefined,
    };
    
    render(<TaskCard task={unassignedTask} />);
    expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
  });
});
