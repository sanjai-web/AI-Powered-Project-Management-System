'use client';

import { useStore, selectCurrentOrganization, selectCurrentProject } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  Settings,
  ChevronDown,
  Plus,
  Sparkles,
  BarChart3,
  Menu,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppSidebar() {
  const isSidebarOpen = useStore((state) => state.isSidebarOpen);
  const toggleSidebar = useStore((state) => state.toggleSidebar);
  const currentOrg = useStore(selectCurrentOrganization);
  const currentProject = useStore(selectCurrentProject);
  const organizations = useStore((state) => state.organizations);
  const projects = useStore((state) => state.projects);
  const setCurrentOrganization = useStore((state) => state.setCurrentOrganization);
  const setCurrentProject = useStore((state) => state.setCurrentProject);

  if (!currentOrg || !currentProject) return null;

  const orgProjects = projects.filter((p) => p.organizationId === currentOrg.id);

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 h-full w-64 border-r bg-card transition-transform duration-300 lg:relative lg:translate-x-0',
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo & Close Button */}
          <div className="flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/50">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">AI PM</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={toggleSidebar}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <Separator />

          {/* Organization Selector */}
          <div className="p-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{currentOrg.logo}</span>
                    <span className="truncate">{currentOrg.name}</span>
                  </div>
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Organizations</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {organizations.map((org) => (
                  <DropdownMenuItem
                    key={org.id}
                    onClick={() => setCurrentOrganization(org.id)}
                    className={cn(
                      org.id === currentOrg.id && 'bg-accent'
                    )}
                  >
                    <span className="mr-2 text-xl">{org.logo}</span>
                    {org.name}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Plus className="mr-2 h-4 w-4" />
                  New Organization
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 px-3">
            <div className="space-y-1">
              <Button variant="ghost" className="w-full justify-start">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <BarChart3 className="mr-2 h-4 w-4" />
                Analytics
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Users className="mr-2 h-4 w-4" />
                Team
              </Button>
            </div>

            <Separator className="my-4" />

            {/* Projects */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-semibold uppercase text-muted-foreground">
                  Projects
                </span>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
              <div className="space-y-1">
                {orgProjects.map((project) => (
                  <Button
                    key={project.id}
                    variant={project.id === currentProject.id ? 'secondary' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => setCurrentProject(project.id)}
                  >
                    <span className="mr-2 text-lg">{project.icon}</span>
                    <span className="truncate">{project.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            <Separator className="my-4" />

            {/* AI Features */}
            <div className="space-y-1">
              <div className="px-2">
                <span className="text-xs font-semibold uppercase text-muted-foreground">
                  AI Features
                </span>
              </div>
              <Button variant="ghost" className="w-full justify-start">
                <Sparkles className="mr-2 h-4 w-4 text-purple-500" />
                Smart Scheduling
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Sparkles className="mr-2 h-4 w-4 text-blue-500" />
                Risk Analysis
              </Button>
            </div>
          </ScrollArea>

          {/* Settings */}
          <div className="border-t p-3">
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed left-4 top-4 z-40 lg:hidden"
        onClick={toggleSidebar}
      >
        <Menu className="h-5 w-5" />
      </Button>
    </>
  );
}
