'use client';

import { Task, TaskStatus, TaskPriority } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate, isOverdue } from '@/lib/utils';
import { Calendar, User, Edit, Trash2 } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  showActions?: boolean;
}

const statusColors = {
  [TaskStatus.TODO]: 'secondary',
  [TaskStatus.IN_PROGRESS]: 'info',
  [TaskStatus.DONE]: 'success',
} as const;

const priorityColors = {
  [TaskPriority.LOW]: 'secondary',
  [TaskPriority.MEDIUM]: 'warning',
  [TaskPriority.HIGH]: 'destructive',
} as const;

export function TaskCard({ task, onEdit, onDelete, showActions = true }: TaskCardProps) {
  const isDue = isOverdue(task.dueDate);

  return (
    <Card className={`transition-shadow hover:shadow-md ${isDue ? 'border-red-200' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{task.title}</CardTitle>
          <div className="flex gap-2">
            <Badge variant={statusColors[task.status]}>
              {task.status.replace('_', ' ')}
            </Badge>
            <Badge variant={priorityColors[task.priority]}>
              {task.priority}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {task.description && (
          <p className="text-sm text-gray-600 line-clamp-2">{task.description}</p>
        )}
        
        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
          {task.dueDate && (
            <div className={`flex items-center gap-1 ${isDue ? 'text-red-600' : ''}`}>
              <Calendar className="h-4 w-4" />
              <span>{formatDate(task.dueDate)}</span>
              {isDue && <span className="text-xs">(Overdue)</span>}
            </div>
          )}
          
          {task.assignedUser && (
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{task.assignedUser.firstName} {task.assignedUser.lastName}</span>
            </div>
          )}
        </div>
        
        <div className="text-xs text-gray-400">
          Created by {task.createdBy.firstName} {task.createdBy.lastName} on {formatDate(task.createdAt)}
        </div>
        
        {showActions && (
          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit?.(task)}
            >
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete?.(task)}
            >
              <Trash2 className="h-4 w-4 mr-1" />
              Delete
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
