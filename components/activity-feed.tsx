'use client';

import { useStore } from '@/lib/store';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import {
  MessageSquare,
  GitCommit,
  UserPlus,
  ArrowRight,
  Plus,
} from 'lucide-react';

export function ActivityFeed() {
  const activityLogs = useStore((state) => state.activityLogs);
  const users = useStore((state) => state.users);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'task-created':
        return <Plus className="h-4 w-4" />;
      case 'task-moved':
        return <ArrowRight className="h-4 w-4" />;
      case 'task-updated':
        return <GitCommit className="h-4 w-4" />;
      case 'comment-added':
        return <MessageSquare className="h-4 w-4" />;
      case 'user-joined':
        return <UserPlus className="h-4 w-4" />;
      default:
        return <GitCommit className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'task-created':
        return 'bg-green-500/10 text-green-500';
      case 'task-moved':
        return 'bg-blue-500/10 text-blue-500';
      case 'task-updated':
        return 'bg-yellow-500/10 text-yellow-500';
      case 'comment-added':
        return 'bg-purple-500/10 text-purple-500';
      case 'user-joined':
        return 'bg-pink-500/10 text-pink-500';
      default:
        return 'bg-gray-500/10 text-gray-500';
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GitCommit className="h-5 w-5" />
          Activity Feed
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[calc(100vh-12rem)]">
          <div className="space-y-4 p-4">
            {activityLogs.map((log) => {
              const user = users.find((u) => u.id === log.userId);
              if (!user) return null;

              return (
                <div key={log.id} className="flex gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between">
                      <p className="text-sm">
                        <span className="font-medium">{user.name}</span>{' '}
                        <span className="text-muted-foreground">{log.message}</span>
                      </p>
                      <Badge
                        variant="outline"
                        className={`ml-2 ${getActivityColor(log.type)}`}
                      >
                        {getActivityIcon(log.type)}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(log.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
