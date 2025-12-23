'use client';

import { useStore, selectTasksByStatus, selectUserRole } from '@/lib/store';
import { useShallow } from 'zustand/react/shallow';
import { TaskStatus } from '@/lib/types';
import { TaskCard } from './task-card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { cn } from '@/lib/utils';
import { getPermissions } from '@/lib/permissions';

interface KanbanColumnProps {
  id: TaskStatus;
  title: string;
  color: string;
}

export function KanbanColumn({ id, title, color }: KanbanColumnProps) {
  const tasks = useStore(useShallow((state) => selectTasksByStatus(state, id)));
  const userRole = useStore(selectUserRole);
  const permissions = getPermissions(userRole);
  const { setNodeRef, isOver } = useDroppable({ id });

  const taskIds = tasks.map(t => t.id);

  return (
    <div className="flex min-w-[320px] flex-col rounded-lg border bg-card">
      {/* Column Header */}
      <div className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-2">
          <div className={cn('h-3 w-3 rounded-full', color)} />
          <h3 className="font-semibold">{title}</h3>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
            {tasks.length}
          </span>
        </div>
        {permissions.canCreateTask && (
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <Plus className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Tasks List */}
      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 space-y-3 overflow-y-auto p-4 transition-colors',
          isOver && 'bg-accent/50'
        )}
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <div className="flex h-32 items-center justify-center rounded-lg border-2 border-dashed text-sm text-muted-foreground">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
}
