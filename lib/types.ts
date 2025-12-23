// Core type definitions for the AI-Powered Project Management System

export type UserRole = 'owner' | 'admin' | 'member' | 'guest';

export type TaskStatus = 'backlog' | 'todo' | 'in-progress' | 'review' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  color: string; // For cursor tracking
  isOnline: boolean;
  lastSeen?: Date;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logo: string;
  members: User[];
  createdAt: Date;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  organizationId: string;
  color: string;
  icon: string;
  members: ProjectMember[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectMember {
  userId: string;
  role: UserRole;
  joinedAt: Date;
}

export interface TaskDependency {
  taskId: string;
  type: 'blocks' | 'blocked-by' | 'related';
}

export interface Comment {
  id: string;
  taskId: string;
  userId: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
  parentId?: string; // For threaded comments
  reactions: { emoji: string; userIds: string[] }[];
}

export interface Attachment {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedBy: string;
  uploadedAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignees: string[]; // User IDs
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  estimatedHours?: number;
  actualHours?: number;
  tags: string[];
  dependencies: TaskDependency[];
  comments: Comment[];
  attachments: Attachment[];
  position: number; // For ordering within columns
}

export interface ActivityLog {
  id: string;
  type: 'task-created' | 'task-updated' | 'task-moved' | 'comment-added' | 'user-joined' | 'user-left';
  userId: string;
  taskId?: string;
  projectId: string;
  message: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface LiveCursor {
  userId: string;
  x: number;
  y: number;
  lastUpdate: Date;
}

export interface EditingIndicator {
  userId: string;
  taskId: string;
  field?: string;
  startedAt: Date;
}

export interface AITaskSuggestion {
  title: string;
  description: string;
  priority: TaskPriority;
  estimatedHours: number;
  suggestedAssignees: string[];
  tags: string[];
  confidence: number;
}

export interface AIInsight {
  id: string;
  type: 'risk' | 'suggestion' | 'optimization' | 'warning';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  affectedTasks: string[];
  actionable: boolean;
  action?: string;
  createdAt: Date;
}

export interface Permission {
  canCreateTask: boolean;
  canEditTask: boolean;
  canDeleteTask: boolean;
  canAssignTask: boolean;
  canComment: boolean;
  canManageProject: boolean;
  canInviteMembers: boolean;
  canManageRoles: boolean;
}
