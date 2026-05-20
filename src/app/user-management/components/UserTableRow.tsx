'use client';

import AppIcon from '@/components/ui/AppIcon';

interface UserTableRowProps {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'engineer' | 'reviewer' | 'viewer';
  department: string;
  status: 'active' | 'inactive' | 'pending';
  lastActivity: string;
  selected?: boolean;
  onSelect?: (id: string) => void;
  onStatusChange?: (id: string, status: string) => void;
  onEdit?: (id: string) => void;
}

export default function UserTableRow({
  id,
  name,
  email,
  role,
  department,
  status,
  lastActivity,
  selected = false,
  onSelect,
  onStatusChange,
  onEdit,
}: UserTableRowProps) {
  const getRoleColor = (r: string) => {
    const colors: Record<string, string> = {
      admin: 'text-error',
      manager: 'text-warning',
      engineer: 'text-primary',
      reviewer: 'text-accent',
      viewer: 'text-secondary',
    };
    return colors[r] || colors.viewer;
  };

  const getStatusColor = (s: string) => {
    const colors: Record<string, string> = {
      active: 'bg-success/10 text-success',
      inactive: 'bg-muted text-muted-foreground',
      pending: 'bg-warning/10 text-warning',
    };
    return colors[s] || colors.inactive;
  };

  return (
    <tr className="border-b border-border hover:bg-muted transition-colors">
      <td className="px-4 py-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onSelect?.(id)}
          className="w-4 h-4 rounded border-border"
        />
      </td>
      <td className="px-4 py-3">
        <div>
          <p className="font-medium text-sm">{name}</p>
          <p className="text-xs text-muted-foreground">{email}</p>
        </div>
      </td>
      <td className="px-4 py-3">
        <p className={`text-sm font-medium ${getRoleColor(role)}`}>
          {role.charAt(0).toUpperCase() + role.slice(1)}
        </p>
      </td>
      <td className="px-4 py-3 text-sm text-muted-foreground">{department}</td>
      <td className="px-4 py-3">
        <span className={`text-xs font-medium px-2 py-1 rounded ${getStatusColor(status)}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </td>
      <td className="px-4 py-3 text-sm text-muted-foreground">{lastActivity}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onStatusChange?.(id, status === 'active' ? 'inactive' : 'active')}
            className="p-1 hover:bg-muted rounded transition-colors"
            title={status === 'active' ? 'Deactivate' : 'Activate'}
          >
            <AppIcon
              name={status === 'active' ? 'CheckCircleIcon' : 'XCircleIcon'}
              size={16}
              className={status === 'active' ? 'text-success' : 'text-error'}
            />
          </button>
          <button
            onClick={() => onEdit?.(id)}
            className="p-1 hover:bg-muted rounded transition-colors"
            title="Edit user"
          >
            <AppIcon name="PencilIcon" size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}
