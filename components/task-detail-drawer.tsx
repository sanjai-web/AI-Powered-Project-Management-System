'use client';

import { useStore, selectUserRole } from '@/lib/store';
import { getPermissions, getPermissionTooltip } from '@/lib/permissions';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Calendar,
  Clock,
  Paperclip,
  Link2,
  Trash2,
  Edit3,
  Send,
  AlertCircle,
  CheckCircle2,
  Flag,
  Users,
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function TaskDetailDrawer() {
  const isOpen = useStore((state) => state.isTaskDetailOpen);
  const selectedTaskId = useStore((state) => state.selectedTaskId);
  const closeTaskDetail = useStore((state) => state.closeTaskDetail);
  const tasks = useStore((state) => state.tasks);
  const users = useStore((state) => state.users);
  const currentUser = useStore((state) => state.currentUser);
  const userRole = useStore(selectUserRole);
  const permissions = getPermissions(userRole);

  const [newComment, setNewComment] = useState('');

  const task = tasks.find((t) => t.id === selectedTaskId);

  if (!task) return null;

  const assignees = users.filter((u) => task.assignees.includes(u.id));
  const creator = users.find((u) => u.id === task.createdBy);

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'backlog':
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
      case 'todo':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'in-progress':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'review':
        return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'done':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      default:
        return '';
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={closeTaskDetail}>
      <SheetContent className="w-full sm:max-w-2xl">
        <SheetHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="mb-2 flex items-center gap-2">
                <Badge variant="outline" className={getPriorityColor(task.priority)}>
                  <Flag className="mr-1 h-3 w-3" />
                  {task.priority}
                </Badge>
                <Badge variant="outline" className={getStatusColor(task.status)}>
                  {task.status}
                </Badge>
              </div>
              <SheetTitle className="text-2xl">{task.title}</SheetTitle>
            </div>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={!permissions.canDeleteTask}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{getPermissionTooltip('canDeleteTask', userRole)}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-8rem)] pr-4">
          <div className="space-y-6 py-6">
            {/* Description */}
            <div>
              <Label className="mb-2 flex items-center gap-2">
                <Edit3 className="h-4 w-4" />
                Description
              </Label>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Textarea
                      value={task.description}
                      disabled={!permissions.canEditTask}
                      className="min-h-[100px]"
                      placeholder="Add a description..."
                    />
                  </TooltipTrigger>
                  {!permissions.canEditTask && (
                    <TooltipContent>
                      <p>{getPermissionTooltip('canEditTask', userRole)}</p>
                    </TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>
            </div>

            <Separator />

            {/* Meta Information */}
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Assignees */}
              <div>
                <Label className="mb-2 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Assignees
                </Label>
                <div className="flex flex-wrap gap-2">
                  {assignees.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center gap-2 rounded-full border bg-card px-3 py-1"
                    >
                      <Avatar className="h-5 w-5">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback className="text-xs">{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{user.name}</span>
                    </div>
                  ))}
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={!permissions.canAssignTask}
                          className="rounded-full"
                        >
                          + Add
                        </Button>
                      </TooltipTrigger>
                      {!permissions.canAssignTask && (
                        <TooltipContent>
                          <p>{getPermissionTooltip('canAssignTask', userRole)}</p>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>

              {/* Due Date */}
              <div>
                <Label className="mb-2 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Due Date
                </Label>
                <div className="flex items-center gap-2">
                  {task.dueDate ? (
                    <Badge variant="outline" className="text-sm">
                      {format(task.dueDate, 'PPP')}
                    </Badge>
                  ) : (
                    <span className="text-sm text-muted-foreground">No due date</span>
                  )}
                </div>
              </div>

              {/* Time Estimate */}
              <div>
                <Label className="mb-2 flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Time Estimate
                </Label>
                <div className="flex items-center gap-2">
                  {task.estimatedHours ? (
                    <Badge variant="outline" className="text-sm">
                      {task.estimatedHours}h estimated
                    </Badge>
                  ) : (
                    <span className="text-sm text-muted-foreground">No estimate</span>
                  )}
                  {task.actualHours && (
                    <Badge variant="secondary" className="text-sm">
                      {task.actualHours}h actual
                    </Badge>
                  )}
                </div>
              </div>

              {/* Creator */}
              <div>
                <Label className="mb-2">Created By</Label>
                {creator && (
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={creator.avatar} alt={creator.name} />
                      <AvatarFallback className="text-xs">{creator.name[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{creator.name}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Dependencies */}
            {task.dependencies.length > 0 && (
              <>
                <Separator />
                <div>
                  <Label className="mb-2 flex items-center gap-2">
                    <Link2 className="h-4 w-4" />
                    Dependencies
                  </Label>
                  <div className="space-y-2">
                    {task.dependencies.map((dep) => {
                      const depTask = tasks.find((t) => t.id === dep.taskId);
                      return depTask ? (
                        <div
                          key={dep.taskId}
                          className="flex items-center gap-2 rounded-lg border p-2"
                        >
                          <Badge variant="outline" className="text-xs">
                            {dep.type}
                          </Badge>
                          <span className="text-sm">{depTask.title}</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              </>
            )}

            {/* Tags */}
            {task.tags.length > 0 && (
              <>
                <Separator />
                <div>
                  <Label className="mb-2">Tags</Label>
                  <div className="flex flex-wrap gap-2">
                    {task.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Attachments */}
            <Separator />
            <div>
              <Label className="mb-2 flex items-center gap-2">
                <Paperclip className="h-4 w-4" />
                Attachments
              </Label>
              {task.attachments.length > 0 ? (
                <div className="space-y-2">
                  {task.attachments.map((attachment) => (
                    <div
                      key={attachment.id}
                      className="flex items-center gap-2 rounded-lg border p-3"
                    >
                      <Paperclip className="h-4 w-4 text-muted-foreground" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{attachment.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {(attachment.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border-2 border-dashed p-8 text-center">
                  <Paperclip className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">No attachments yet</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Add Attachment
                  </Button>
                </div>
              )}
            </div>

            {/* Comments */}
            <Separator />
            <div>
              <Label className="mb-3 flex items-center gap-2">
                <Send className="h-4 w-4" />
                Comments ({task.comments.length})
              </Label>
              
              {/* Comment Input */}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="mb-4">
                      <div className="flex gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={currentUser?.avatar} alt={currentUser?.name} />
                          <AvatarFallback>{currentUser?.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <Textarea
                            placeholder="Add a comment..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            disabled={!permissions.canComment}
                            className="mb-2"
                          />
                          <Button
                            size="sm"
                            disabled={!permissions.canComment || !newComment.trim()}
                          >
                            <Send className="mr-2 h-3 w-3" />
                            Comment
                          </Button>
                        </div>
                      </div>
                    </div>
                  </TooltipTrigger>
                  {!permissions.canComment && (
                    <TooltipContent>
                      <p>{getPermissionTooltip('canComment', userRole)}</p>
                    </TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>

              {/* Comments List */}
              <div className="space-y-4">
                {task.comments.length === 0 ? (
                  <p className="text-center text-sm text-muted-foreground">
                    No comments yet. Be the first to comment!
                  </p>
                ) : (
                  task.comments.map((comment) => {
                    const commentUser = users.find((u) => u.id === comment.userId);
                    return commentUser ? (
                      <div key={comment.id} className="flex gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={commentUser.avatar} alt={commentUser.name} />
                          <AvatarFallback>{commentUser.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 rounded-lg border bg-card p-3">
                          <div className="mb-1 flex items-center gap-2">
                            <span className="font-medium text-sm">{commentUser.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {format(comment.createdAt, 'PPp')}
                            </span>
                          </div>
                          <p className="text-sm">{comment.content}</p>
                        </div>
                      </div>
                    ) : null;
                  })
                )}
              </div>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
