import React from 'react';
import { useStore } from '../../store/useStore';
import { Permission, Role } from '../../types';
import { hasPermission } from '../../config/permissions';
import { Lock } from 'lucide-react';

interface AccessGuardProps {
  children: React.ReactNode;
  permission?: Permission;
  requiredRole?: Role[];
  fallback?: React.ReactNode;
  showRestrictedBadge?: boolean;
}

export const AccessGuard: React.FC<AccessGuardProps> = ({ 
  children, 
  permission, 
  requiredRole, 
  fallback = null,
  showRestrictedBadge = false 
}) => {
  const { user } = useStore();

  if (!user) return <>{fallback}</>;

  let hasAccess = true;

  // Check Role
  if (requiredRole && !requiredRole.includes(user.role)) {
    hasAccess = false;
  }

  // Check Specific Permission
  if (permission && !hasPermission(user.role, permission)) {
    hasAccess = false;
  }

  if (!hasAccess) {
    if (showRestrictedBadge) {
      return (
        <div className="relative group cursor-not-allowed opacity-60 grayscale" title="Access Denied">
           <div className="absolute inset-0 z-10 flex items-center justify-center">
             <span className="bg-black/75 text-white text-xs px-2 py-1 rounded flex items-center shadow-lg backdrop-blur-sm">
               <Lock size={10} className="mr-1" /> Restricted
             </span>
           </div>
           <div className="pointer-events-none">
             {children}
           </div>
        </div>
      );
    }
    return <>{fallback}</>;
  }

  return <>{children}</>;
};