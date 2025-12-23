'use client';

import { Task } from '@/lib/types';
import { useStore } from '@/lib/store';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { cn } from '@/lib/utils';
import { Calendar, Clock, MessageSquare, Paperclip, AlertCircle, Link2 } from 'lucide-react';
import { format, isPast } from 'date-fns';
import { motion } from 'framer-motion';

interface TaskCardProps {
  task: Task;
  isDragging?: boolean;
}

export function TaskCard({ task, isDragging = false }: TaskCardProps) {
  const users = useStore((state) => state.users);
  const openTaskDetail = useStore((state) => state.openTaskDetail);
  const editingIndicators = useStore((state) => state.editingIndicators);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const assignees = users.filter((u) => task.assignees.includes(u.id));
  const isOverdue = task.dueDate && isPast(task.dueDate);
  const isBeingEdited = editingIndicators.some((i) => i.taskId === task.id);
  const editingUser = isBeingEdited
    ? users.find((u) => u.id === editingIndicators.find((i) => i.taskId === task.id)?.userId)
    : null;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'high':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'low':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      default:
        return '';
    }
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.02 }}
      className={cn(isDragging || isSortableDragging ? 'opacity-50' : '')}
    >
      <Card
        className={cn(
          'group cursor-pointer border-2 p-4 transition-all hover:border-primary/50 hover:shadow-lg',
          isBeingEdited && 'border-blue-500/50 ring-2 ring-blue-500/20'
        )}
        onClick={() => openTaskDetail(task.id)}
      >
        {/* Editing Indicator */}
        {isBeingEdited && editingUser && (
          <div className="mb-2 flex items-center gap-2 rounded-md bg-blue-500/10 px-2 py-1 text-xs text-blue-500">
            <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
            {editingUser.name} is editing...
          </div>
        )}

        {/* Priority & Tags */}
        <div className="mb-2 flex items-center gap-2">
          <Badge variant="outline" className={getPriorityColor(task.priority)}>
            {task.priority}
          </Badge>
          {task.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Title */}
        <h4 className="mb-2 font-semibold leading-tight">{task.title}</h4>

        {/* Description Preview */}
        {task.description && (
          <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
            {task.description}
          </p>
        )}

        {/* Dependencies Warning */}
        {task.dependencies.length > 0 && (
          <div className="mb-2 flex items-center gap-1 text-xs text-orange-500">
            <Link2 className="h-3 w-3" />
            <span>{task.dependencies.length} dependencies</span>
          </div>
        )}

        {/* Meta Info */}
        <div className="mb-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
          {task.dueDate && (
            <div className={cn('flex items-center gap-1', isOverdue && 'text-red-500')}>
              <Calendar className="h-3 w-3" />
              {format(task.dueDate, 'MMM d')}
              {isOverdue && <AlertCircle className="h-3 w-3" />}
            </div>
          )}
          {task.estimatedHours && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {task.estimatedHours}h
            </div>
          )}
          {task.comments.length > 0 && (
            <div className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              {task.comments.length}
            </div>
          )}
          {task.attachments.length > 0 && (
            <div className="flex items-center gap-1">
              <Paperclip className="h-3 w-3" />
              {task.attachments.length}
            </div>
          )}
        </div>

        {/* Assignees */}
        {assignees.length > 0 && (
          <div className="flex items-center gap-1">
            <TooltipProvider>
              {assignees.slice(0, 3).map((user) => (
                <Tooltip key={user.id}>
                  <TooltipTrigger>
                    <Avatar className="h-6 w-6 border-2 border-background">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="text-xs">{user.name[0]}</AvatarFallback>
                    </Avatar>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{user.name}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
              {assignees.length > 3 && (
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-medium">
                  +{assignees.length - 3}
                </div>
              )}
            </TooltipProvider>
          </div>
        )}
      </Card>
    </motion.div>
  );
}
