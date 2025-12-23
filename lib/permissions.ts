import { UserRole, Permission } from './types';

// Permission matrix based on user roles
export const getPermissions = (role: UserRole): Permission => {
  const permissions: Record<UserRole, Permission> = {
    owner: {
      canCreateTask: true,
      canEditTask: true,
      canDeleteTask: true,
      canAssignTask: true,
      canComment: true,
      canManageProject: true,
      canInviteMembers: true,
      canManageRoles: true,
    },
    admin: {
      canCreateTask: true,
      canEditTask: true,
      canDeleteTask: true,
      canAssignTask: true,
      canComment: true,
      canManageProject: true,
      canInviteMembers: true,
      canManageRoles: false,
    },
    member: {
      canCreateTask: true,
      canEditTask: true,
      canDeleteTask: false,
      canAssignTask: true,
      canComment: true,
      canManageProject: false,
      canInviteMembers: false,
      canManageRoles: false,
    },
    guest: {
      canCreateTask: false,
      canEditTask: false,
      canDeleteTask: false,
      canAssignTask: false,
      canComment: true,
      canManageProject: false,
      canInviteMembers: false,
      canManageRoles: false,
    },
  };

  return permissions[role];
};

export const getPermissionTooltip = (action: keyof Permission, role: UserRole): string => {
  const tooltips: Record<keyof Permission, Record<UserRole, string>> = {
    canCreateTask: {
      owner: 'You can create tasks',
      admin: 'You can create tasks',
      member: 'You can create tasks',
      guest: 'Guests cannot create tasks. Ask an admin for member access.',
    },
    canEditTask: {
      owner: 'You can edit any task',
      admin: 'You can edit any task',
      member: 'You can edit tasks',
      guest: 'Guests cannot edit tasks. Ask an admin for member access.',
    },
    canDeleteTask: {
      owner: 'You can delete any task',
      admin: 'You can delete any task',
      member: 'Only admins and owners can delete tasks',
      guest: 'Guests cannot delete tasks',
    },
    canAssignTask: {
      owner: 'You can assign tasks to anyone',
      admin: 'You can assign tasks to anyone',
      member: 'You can assign tasks',
      guest: 'Guests cannot assign tasks',
    },
    canComment: {
      owner: 'You can comment on tasks',
      admin: 'You can comment on tasks',
      member: 'You can comment on tasks',
      guest: 'You can comment on tasks',
    },
    canManageProject: {
      owner: 'You can manage project settings',
      admin: 'You can manage project settings',
      member: 'Only admins and owners can manage projects',
      guest: 'Guests cannot manage projects',
    },
    canInviteMembers: {
      owner: 'You can invite new members',
      admin: 'You can invite new members',
      member: 'Only admins and owners can invite members',
      guest: 'Guests cannot invite members',
    },
    canManageRoles: {
      owner: 'You can change member roles',
      admin: 'Only owners can manage roles',
      member: 'Only owners can manage roles',
      guest: 'Guests cannot manage roles',
    },
  };

  return tooltips[action][role];
};
