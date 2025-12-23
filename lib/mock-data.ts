import {
  User,
  Organization,
  Project,
  Task,
  Comment,
  ActivityLog,
  AIInsight,
  TaskStatus,
  TaskPriority,
  UserRole,
} from './types';

// Generate realistic user data
export const generateUsers = (): User[] => {
  const users: User[] = [
    {
      id: 'user-1',
      name: 'Sarah Chen',
      email: 'sarah.chen@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      role: 'owner',
      color: '#3B82F6',
      isOnline: true,
    },
    {
      id: 'user-2',
      name: 'Marcus Rodriguez',
      email: 'marcus.r@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
      role: 'admin',
      color: '#10B981',
      isOnline: true,
    },
    {
      id: 'user-3',
      name: 'Aisha Patel',
      email: 'aisha.patel@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha',
      role: 'member',
      color: '#F59E0B',
      isOnline: false,
      lastSeen: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
    },
    {
      id: 'user-4',
      name: 'James Wilson',
      email: 'james.w@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
      role: 'member',
      color: '#8B5CF6',
      isOnline: true,
    },
    {
      id: 'user-5',
      name: 'Emma Thompson',
      email: 'emma.t@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      role: 'guest',
      color: '#EC4899',
      isOnline: false,
      lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    },
  ];

  return users;
};

// Generate organizations
export const generateOrganizations = (users: User[]): Organization[] => {
  return [
    {
      id: 'org-1',
      name: 'Acme Corporation',
      slug: 'acme-corp',
      logo: '🏢',
      members: users,
      createdAt: new Date('2024-01-15'),
    },
    {
      id: 'org-2',
      name: 'TechStart Inc',
      slug: 'techstart',
      logo: '🚀',
      members: users.slice(0, 3),
      createdAt: new Date('2024-03-20'),
    },
  ];
};

// Generate projects
export const generateProjects = (): Project[] => {
  return [
    {
      id: 'project-1',
      name: 'AI Platform Redesign',
      description: 'Complete redesign of the AI-powered analytics platform',
      organizationId: 'org-1',
      color: '#3B82F6',
      icon: '🎨',
      members: [
        { userId: 'user-1', role: 'owner', joinedAt: new Date('2024-06-01') },
        { userId: 'user-2', role: 'admin', joinedAt: new Date('2024-06-02') },
        { userId: 'user-3', role: 'member', joinedAt: new Date('2024-06-05') },
        { userId: 'user-4', role: 'member', joinedAt: new Date('2024-06-10') },
        { userId: 'user-5', role: 'guest', joinedAt: new Date('2024-06-15') },
      ],
      createdAt: new Date('2024-06-01'),
      updatedAt: new Date(),
    },
    {
      id: 'project-2',
      name: 'Mobile App Launch',
      description: 'Q1 2025 mobile application launch',
      organizationId: 'org-1',
      color: '#10B981',
      icon: '📱',
      members: [
        { userId: 'user-1', role: 'owner', joinedAt: new Date('2024-08-01') },
        { userId: 'user-2', role: 'admin', joinedAt: new Date('2024-08-01') },
        { userId: 'user-4', role: 'member', joinedAt: new Date('2024-08-05') },
      ],
      createdAt: new Date('2024-08-01'),
      updatedAt: new Date(),
    },
    {
      id: 'project-3',
      name: 'Customer Portal',
      description: 'Self-service customer support portal',
      organizationId: 'org-1',
      color: '#F59E0B',
      icon: '👥',
      members: [
        { userId: 'user-1', role: 'owner', joinedAt: new Date('2024-09-01') },
        { userId: 'user-3', role: 'member', joinedAt: new Date('2024-09-02') },
      ],
      createdAt: new Date('2024-09-01'),
      updatedAt: new Date(),
    },
  ];
};

// Generate tasks
export const generateTasks = (): Task[] => {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  return [
    {
      id: 'task-1',
      title: 'Design new dashboard layout',
      description: 'Create wireframes and high-fidelity mockups for the new dashboard interface',
      projectId: 'project-1',
      status: 'in-progress',
      priority: 'high',
      assignees: ['user-3'],
      createdBy: 'user-1',
      createdAt: new Date('2024-12-15'),
      updatedAt: new Date(),
      dueDate: tomorrow,
      estimatedHours: 16,
      actualHours: 8,
      tags: ['design', 'ui/ux', 'dashboard'],
      dependencies: [],
      comments: [],
      attachments: [],
      position: 0,
    },
    {
      id: 'task-2',
      title: 'Implement authentication system',
      description: 'Set up OAuth2 authentication with social login support',
      projectId: 'project-1',
      status: 'review',
      priority: 'critical',
      assignees: ['user-2', 'user-4'],
      createdBy: 'user-1',
      createdAt: new Date('2024-12-10'),
      updatedAt: new Date(),
      dueDate: tomorrow,
      estimatedHours: 24,
      actualHours: 22,
      tags: ['backend', 'security', 'authentication'],
      dependencies: [],
      comments: [],
      attachments: [],
      position: 0,
    },
    {
      id: 'task-3',
      title: 'Write API documentation',
      description: 'Document all REST API endpoints with examples',
      projectId: 'project-1',
      status: 'todo',
      priority: 'medium',
      assignees: ['user-4'],
      createdBy: 'user-2',
      createdAt: new Date('2024-12-18'),
      updatedAt: new Date(),
      dueDate: nextWeek,
      estimatedHours: 12,
      tags: ['documentation', 'api'],
      dependencies: [{ taskId: 'task-2', type: 'blocked-by' }],
      comments: [],
      attachments: [],
      position: 0,
    },
    {
      id: 'task-4',
      title: 'Set up CI/CD pipeline',
      description: 'Configure automated testing and deployment workflows',
      projectId: 'project-1',
      status: 'done',
      priority: 'high',
      assignees: ['user-2'],
      createdBy: 'user-1',
      createdAt: new Date('2024-12-05'),
      updatedAt: new Date('2024-12-20'),
      estimatedHours: 8,
      actualHours: 10,
      tags: ['devops', 'automation'],
      dependencies: [],
      comments: [],
      attachments: [],
      position: 0,
    },
    {
      id: 'task-5',
      title: 'User research interviews',
      description: 'Conduct 10 user interviews to gather feedback on current platform',
      projectId: 'project-1',
      status: 'backlog',
      priority: 'medium',
      assignees: ['user-3'],
      createdBy: 'user-1',
      createdAt: new Date('2024-12-20'),
      updatedAt: new Date(),
      estimatedHours: 20,
      tags: ['research', 'user-testing'],
      dependencies: [],
      comments: [],
      attachments: [],
      position: 0,
    },
    {
      id: 'task-6',
      title: 'Optimize database queries',
      description: 'Improve performance of slow-running queries identified in monitoring',
      projectId: 'project-1',
      status: 'in-progress',
      priority: 'high',
      assignees: ['user-2', 'user-4'],
      createdBy: 'user-2',
      createdAt: new Date('2024-12-19'),
      updatedAt: new Date(),
      dueDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
      estimatedHours: 16,
      actualHours: 6,
      tags: ['backend', 'performance', 'database'],
      dependencies: [],
      comments: [],
      attachments: [],
      position: 1,
    },
    {
      id: 'task-7',
      title: 'Mobile responsive testing',
      description: 'Test all pages on various mobile devices and fix layout issues',
      projectId: 'project-1',
      status: 'todo',
      priority: 'low',
      assignees: ['user-3'],
      createdBy: 'user-1',
      createdAt: new Date('2024-12-21'),
      updatedAt: new Date(),
      estimatedHours: 8,
      tags: ['testing', 'mobile', 'ui/ux'],
      dependencies: [{ taskId: 'task-1', type: 'blocked-by' }],
      comments: [],
      attachments: [],
      position: 1,
    },
  ];
};

// Generate AI insights
export const generateAIInsights = (): AIInsight[] => {
  return [
    {
      id: 'insight-1',
      type: 'risk',
      title: 'High Risk: Authentication Task Overdue',
      description: 'Critical authentication task is due tomorrow but still in review. This may block 3 dependent tasks.',
      severity: 'high',
      affectedTasks: ['task-2', 'task-3'],
      actionable: true,
      action: 'Consider extending deadline or adding resources',
      createdAt: new Date(),
    },
    {
      id: 'insight-2',
      type: 'suggestion',
      title: 'Optimize Task Assignment',
      description: 'User "Marcus Rodriguez" has 3 high-priority tasks. Consider redistributing workload.',
      severity: 'medium',
      affectedTasks: ['task-2', 'task-6'],
      actionable: true,
      action: 'Reassign one task to available team member',
      createdAt: new Date(),
    },
    {
      id: 'insight-3',
      type: 'optimization',
      title: 'Parallel Task Opportunity',
      description: 'Tasks "Mobile responsive testing" and "User research interviews" can be executed in parallel.',
      severity: 'low',
      affectedTasks: ['task-5', 'task-7'],
      actionable: true,
      action: 'Start both tasks simultaneously',
      createdAt: new Date(),
    },
  ];
};

// Generate activity logs
export const generateActivityLogs = (): ActivityLog[] => {
  const now = new Date();
  return [
    {
      id: 'activity-1',
      type: 'task-moved',
      userId: 'user-2',
      taskId: 'task-2',
      projectId: 'project-1',
      message: 'moved "Implement authentication system" to Review',
      timestamp: new Date(now.getTime() - 1000 * 60 * 5), // 5 mins ago
    },
    {
      id: 'activity-2',
      type: 'comment-added',
      userId: 'user-4',
      taskId: 'task-2',
      projectId: 'project-1',
      message: 'commented on "Implement authentication system"',
      timestamp: new Date(now.getTime() - 1000 * 60 * 12), // 12 mins ago
    },
    {
      id: 'activity-3',
      type: 'task-updated',
      userId: 'user-3',
      taskId: 'task-1',
      projectId: 'project-1',
      message: 'updated "Design new dashboard layout"',
      timestamp: new Date(now.getTime() - 1000 * 60 * 25), // 25 mins ago
    },
    {
      id: 'activity-4',
      type: 'task-created',
      userId: 'user-1',
      taskId: 'task-7',
      projectId: 'project-1',
      message: 'created "Mobile responsive testing"',
      timestamp: new Date(now.getTime() - 1000 * 60 * 60), // 1 hour ago
    },
  ];
};
