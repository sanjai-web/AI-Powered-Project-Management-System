'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { KanbanBoard } from '@/components/kanban-board';
import { TaskDetailDrawer } from '@/components/task-detail-drawer';
import { LiveCursors } from '@/components/live-cursors';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AITaskCreator } from '@/components/ai-task-creator';
import { AIInsightsPanel } from '@/components/ai-insights-panel';
import { ActivityFeed } from '@/components/activity-feed';
import { LayoutGrid, Sparkles, Activity } from 'lucide-react';

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const currentUser = useStore((state) => state.currentUser);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !currentUser) {
      router.push('/');
    }
  }, [currentUser, router, mounted]);

  if (!mounted || !currentUser) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-screen overflow-hidden bg-background">
      {/* Live Cursors Overlay */}
      <LiveCursors />

      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <AppHeader />

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden p-6">
          <Tabs defaultValue="board" className="h-full">
            <TabsList className="mb-4">
              <TabsTrigger value="board" className="gap-2">
                <LayoutGrid className="h-4 w-4" />
                Board
              </TabsTrigger>
              <TabsTrigger value="ai-features" className="gap-2">
                <Sparkles className="h-4 w-4" />
                AI Features
              </TabsTrigger>
              <TabsTrigger value="activity" className="gap-2 lg:hidden">
                <Activity className="h-4 w-4" />
                Activity
              </TabsTrigger>
            </TabsList>

            <TabsContent value="board" className="h-[calc(100%-3rem)]">
              <div className="flex h-full gap-6">
                {/* Kanban Board */}
                <div className="flex-1 overflow-hidden">
                  <KanbanBoard />
                </div>

                {/* Activity Feed - Right Sidebar */}
                <div className="hidden w-80 lg:block">
                  <ActivityFeed />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="ai-features" className="h-[calc(100%-3rem)]">
              <div className="grid h-full gap-6 overflow-auto lg:grid-cols-2">
                <div>
                  <AITaskCreator />
                </div>
                <div>
                  <AIInsightsPanel />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="activity" className="h-[calc(100%-3rem)] lg:hidden">
              <ActivityFeed />
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Task Detail Drawer */}
      <TaskDetailDrawer />
    </div>
  );
}
