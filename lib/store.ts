import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import {
  User,
  Organization,
  Project,
  Task,
  ActivityLog,
  LiveCursor,
  EditingIndicator,
  AIInsight,
  UserRole,
  TaskStatus,
} from './types';
import {
  generateUsers,
  generateOrganizations,
  generateProjects,
  generateTasks,
  generateActivityLogs,
  generateAIInsights,
} from './mock-data';

interface AppState {
  // Current user and session
  currentUser: User | null;
  currentOrganizationId: string | null;
  currentProjectId: string | null;
  theme: 'light' | 'dark';

  // Data
  users: User[];
  organizations: Organization[];
  projects: Project[];
  tasks: Task[];
  activityLogs: ActivityLog[];
  aiInsights: AIInsight[];

  // Real-time collaboration
  liveCursors: LiveCursor[];
  editingIndicators: EditingIndicator[];

  // UI State
  isSidebarOpen: boolean;
  isTaskDetailOpen: boolean;
  selectedTaskId: string | null;

  // Actions
  setCurrentUser: (user: User) => void;
  setCurrentOrganization: (orgId: string) => void;
  setCurrentProject: (projectId: string) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  
  // Task actions
  openTaskDetail: (taskId: string) => void;
  closeTaskDetail: () => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  updateTaskPosition: (taskId: string, status: TaskStatus, position: number) => void;
  createTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;

  // Collaboration actions
  updateLiveCursor: (userId: string, x: number, y: number) => void;
  addEditingIndicator: (userId: string, taskId: string, field?: string) => void;
  removeEditingIndicator: (userId: string, taskId: string) => void;
  addActivityLog: (log: Omit<ActivityLog, 'id' | 'timestamp'>) => void;

  // Initialize data
  initializeData: () => void;
}

export const useStore = create<AppState>()(
  devtools(
    (set, get) => ({
      // Initial state
      currentUser: null,
      currentOrganizationId: null,
      currentProjectId: null,
      theme: 'dark',
      users: [],
      organizations: [],
      projects: [],
      tasks: [],
      activityLogs: [],
      aiInsights: [],
      liveCursors: [],
      editingIndicators: [],
      isSidebarOpen: true,
      isTaskDetailOpen: false,
      selectedTaskId: null,

        // Actions
        setCurrentUser: (user) => set({ currentUser: user }),
        
        setCurrentOrganization: (orgId) => set({ currentOrganizationId: orgId }),
        
        setCurrentProject: (projectId) => set({ currentProjectId: projectId }),
        
        toggleTheme: () =>
          set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
        
        toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

        openTaskDetail: (taskId) =>
          set({ isTaskDetailOpen: true, selectedTaskId: taskId }),
        
        closeTaskDetail: () =>
          set({ isTaskDetailOpen: false, selectedTaskId: null }),

        updateTaskStatus: (taskId, status) =>
          set((state) => {
            const tasks = state.tasks.map((task) =>
              task.id === taskId
                ? { ...task, status, updatedAt: new Date() }
                : task
            );
            
            // Add activity log
            const task = state.tasks.find((t) => t.id === taskId);
            if (task && state.currentUser) {
              const activityLog: ActivityLog = {
                id: `activity-${Date.now()}`,
                type: 'task-moved',
                userId: state.currentUser.id,
                taskId,
                projectId: task.projectId,
                message: `moved "${task.title}" to ${status}`,
                timestamp: new Date(),
              };
              return {
                tasks,
                activityLogs: [activityLog, ...state.activityLogs],
              };
            }
            
            return { tasks };
          }),

        updateTaskPosition: (taskId, status, position) =>
          set((state) => ({
            tasks: state.tasks.map((task) =>
              task.id === taskId
                ? { ...task, status, position, updatedAt: new Date() }
                : task
            ),
          })),

        createTask: (taskData) =>
          set((state) => {
            const newTask: Task = {
              ...taskData,
              id: `task-${Date.now()}`,
              createdAt: new Date(),
              updatedAt: new Date(),
              comments: [],
              attachments: [],
              dependencies: [],
            };

            const activityLog: ActivityLog = {
              id: `activity-${Date.now()}`,
              type: 'task-created',
              userId: state.currentUser?.id || '',
              taskId: newTask.id,
              projectId: newTask.projectId,
              message: `created "${newTask.title}"`,
              timestamp: new Date(),
            };

            return {
              tasks: [...state.tasks, newTask],
              activityLogs: [activityLog, ...state.activityLogs],
            };
          }),

        updateTask: (taskId, updates) =>
          set((state) => {
            const tasks = state.tasks.map((task) =>
              task.id === taskId
                ? { ...task, ...updates, updatedAt: new Date() }
                : task
            );

            const task = state.tasks.find((t) => t.id === taskId);
            if (task && state.currentUser) {
              const activityLog: ActivityLog = {
                id: `activity-${Date.now()}`,
                type: 'task-updated',
                userId: state.currentUser.id,
                taskId,
                projectId: task.projectId,
                message: `updated "${task.title}"`,
                timestamp: new Date(),
              };
              return {
                tasks,
                activityLogs: [activityLog, ...state.activityLogs],
              };
            }

            return { tasks };
          }),

        deleteTask: (taskId) =>
          set((state) => ({
            tasks: state.tasks.filter((task) => task.id !== taskId),
          })),

        updateLiveCursor: (userId, x, y) =>
          set((state) => {
            const existingIndex = state.liveCursors.findIndex(
              (cursor) => cursor.userId === userId
            );
            const newCursor: LiveCursor = {
              userId,
              x,
              y,
              lastUpdate: new Date(),
            };

            if (existingIndex >= 0) {
              const cursors = [...state.liveCursors];
              cursors[existingIndex] = newCursor;
              return { liveCursors: cursors };
            }

            return { liveCursors: [...state.liveCursors, newCursor] };
          }),

        addEditingIndicator: (userId, taskId, field) =>
          set((state) => ({
            editingIndicators: [
              ...state.editingIndicators,
              { userId, taskId, field, startedAt: new Date() },
            ],
          })),

        removeEditingIndicator: (userId, taskId) =>
          set((state) => ({
            editingIndicators: state.editingIndicators.filter(
              (indicator) =>
                !(indicator.userId === userId && indicator.taskId === taskId)
            ),
          })),

        addActivityLog: (logData) =>
          set((state) => ({
            activityLogs: [
              {
                ...logData,
                id: `activity-${Date.now()}`,
                timestamp: new Date(),
              },
              ...state.activityLogs,
            ],
          })),

        initializeData: () => {
          const users = generateUsers();
          const organizations = generateOrganizations(users);
          const projects = generateProjects();
          const tasks = generateTasks();
          const activityLogs = generateActivityLogs();
          const aiInsights = generateAIInsights();

          set({
            users,
            organizations,
            projects,
            tasks,
            activityLogs,
            aiInsights,
            currentUser: users[0], // Default to first user (owner)
            currentOrganizationId: organizations[0].id,
            currentProjectId: projects[0].id,
          });
        },
      })
  )
);

// Selectors
export const selectCurrentProject = (state: AppState) =>
  state.projects.find((p) => p.id === state.currentProjectId);

export const selectCurrentOrganization = (state: AppState) =>
  state.organizations.find((o) => o.id === state.currentOrganizationId);

export const selectProjectTasks = (state: AppState) =>
  state.tasks.filter((t) => t.projectId === state.currentProjectId);

export const selectTasksByStatus = (state: AppState, status: TaskStatus) =>
  state.tasks
    .filter((t) => t.projectId === state.currentProjectId && t.status === status)
    .sort((a, b) => a.position - b.position);

export const selectUserRole = (state: AppState): UserRole => {
  const project = selectCurrentProject(state);
  if (!project || !state.currentUser) return 'guest';
  
  const member = project.members.find((m) => m.userId === state.currentUser?.id);
  return member?.role || 'guest';
};
