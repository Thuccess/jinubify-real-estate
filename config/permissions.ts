import { Role, Permission } from '../types';

export const ROLES: Record<string, Role> = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MANAGER: 'manager',
  AGENT: 'agent',
  VIEWER: 'viewer',
};

// Permission Matrix
const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: [
    'manage_users',
    'manage_roles',
    'manage_settings',
    'delete_property',
    'approve_property',
    'edit_all_properties',
    'edit_own_property',
    'view_analytics',
    'view_leads',
    'export_data',
  ],
  admin: [
    'delete_property',
    'approve_property',
    'edit_all_properties',
    'edit_own_property',
    'view_analytics',
    'view_leads',
    'export_data',
  ],
  manager: [
    'edit_all_properties',
    'edit_own_property',
    'view_analytics',
    'view_leads',
  ],
  agent: [
    'edit_own_property',
    'view_leads',
  ],
  viewer: [], // Read-only access to dashboard
};

export const hasPermission = (userRole: Role, permission: Permission): boolean => {
  return ROLE_PERMISSIONS[userRole]?.includes(permission) ?? false;
};

export const canManageRole = (currentUserRole: Role, targetRole: Role): boolean => {
  if (currentUserRole !== 'super_admin') return false;
  // Super admin can manage everyone except other super admins (simplified logic)
  return true; 
};

export const getRoleBadgeColor = (role: Role) => {
  switch (role) {
    case 'super_admin': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-800';
    case 'admin': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800';
    case 'manager': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 border-orange-200 dark:border-orange-800';
    case 'agent': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800';
    default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700';
  }
};