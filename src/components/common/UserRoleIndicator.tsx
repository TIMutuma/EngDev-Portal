'use client';

import AppIcon from '@/components/ui/AppIcon';

interface UserRoleIndicatorProps {
  role: string;
  permissions?: string[];
  showPermissions?: boolean;
}

export default function UserRoleIndicator({
  role,
  permissions,
  showPermissions = false,
}: UserRoleIndicatorProps) {
  const roleConfig: Record<string, { color: string; icon: string; label: string }> = {
    admin: {
      color: 'bg-error/10 text-error',
      icon: 'ShieldCheckIcon',
      label: 'Administrator',
    },
    manager: {
      color: 'bg-warning/10 text-warning',
      icon: 'UserGroupIcon',
      label: 'Manager',
    },
    engineer: {
      color: 'bg-primary/10 text-primary',
      icon: 'WrenchScrewdriverIcon',
      label: 'Engineer',
    },
    reviewer: {
      color: 'bg-accent/10 text-accent',
      icon: 'DocumentCheckIcon',
      label: 'Reviewer',
    },
    viewer: {
      color: 'bg-secondary/10 text-secondary',
      icon: 'EyeIcon',
      label: 'Viewer',
    },
  };

  const config = roleConfig[role] || roleConfig.viewer;

  return (
    <div className="space-y-2">
      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg w-fit ${config.color}`}>
        <AppIcon name={config.icon} size={16} />
        <span className="text-sm font-medium">{config.label}</span>
      </div>

      {showPermissions && permissions && permissions.length > 0 && (
        <div className="text-xs space-y-1">
          <p className="font-medium text-muted-foreground">Permissions:</p>
          <ul className="list-disc list-inside text-muted-foreground">
            {permissions.map((perm, idx) => (
              <li key={idx}>{perm}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
