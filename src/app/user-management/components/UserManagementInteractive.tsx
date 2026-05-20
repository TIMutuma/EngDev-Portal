'use client';

import { useEffect, useState } from 'react';
import UserTableRow from './UserTableRow';
import UserFilters from './UserFilters';
import CreateUserModal from './CreateUserModal';
import BulkActionsBar from './BulkActionsBar';
import ActivityMonitor from './ActivityMonitor';
import AppIcon from '@/components/ui/AppIcon';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'engineer' | 'reviewer' | 'viewer';
  department: string;
  status: 'active' | 'inactive' | 'pending';
  lastActivity: string;
}

interface ActivityLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  details?: string;
}

export default function UserManagementInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isActivityMonitorOpen, setIsActivityMonitorOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    role: null as string | null,
    department: null as string | null,
    status: null as string | null,
  });

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockUsers: User[] = [
    {
      id: 'u1',
      name: 'John Smith',
      email: 'john.smith@company.com',
      role: 'engineer',
      department: 'Engineering',
      status: 'active',
      lastActivity: '10 minutes ago',
    },
    {
      id: 'u2',
      name: 'Sarah Johnson',
      email: 'sarah.j@company.com',
      role: 'manager',
      department: 'Project Mgmt',
      status: 'active',
      lastActivity: '5 minutes ago',
    },
    {
      id: 'u3',
      name: 'Mike Chen',
      email: 'mike.chen@company.com',
      role: 'engineer',
      department: 'Engineering',
      status: 'active',
      lastActivity: '2 hours ago',
    },
    {
      id: 'u4',
      name: 'Rachel Kim',
      email: 'rachel.k@company.com',
      role: 'reviewer',
      department: 'Quality',
      status: 'active',
      lastActivity: '1 day ago',
    },
    {
      id: 'u5',
      name: 'Alex Thompson',
      email: 'alex.t@company.com',
      role: 'engineer',
      department: 'Design',
      status: 'active',
      lastActivity: '3 days ago',
    },
    {
      id: 'u6',
      name: 'Emma Davis',
      email: 'emma.d@company.com',
      role: 'viewer',
      department: 'Admin',
      status: 'inactive',
      lastActivity: '1 week ago',
    },
    {
      id: 'u7',
      name: 'David Wilson',
      email: 'david.w@company.com',
      role: 'manager',
      department: 'Engineering',
      status: 'pending',
      lastActivity: 'Never',
    },
    {
      id: 'u8',
      name: 'Lisa Anderson',
      email: 'lisa.a@company.com',
      role: 'admin',
      department: 'Admin',
      status: 'active',
      lastActivity: '30 minutes ago',
    },
    {
      id: 'u9',
      name: 'Tom Garcia',
      email: 'tom.g@company.com',
      role: 'engineer',
      department: 'Design',
      status: 'active',
      lastActivity: '2 hours ago',
    },
    {
      id: 'u10',
      name: 'Nina Martinez',
      email: 'nina.m@company.com',
      role: 'reviewer',
      department: 'Quality',
      status: 'active',
      lastActivity: '45 minutes ago',
    },
    {
      id: 'u11',
      name: 'Chris Brown',
      email: 'chris.b@company.com',
      role: 'engineer',
      department: 'Engineering',
      status: 'active',
      lastActivity: '1 hour ago',
    },
    {
      id: 'u12',
      name: 'Sophie Lee',
      email: 'sophie.l@company.com',
      role: 'manager',
      department: 'Project Mgmt',
      status: 'active',
      lastActivity: '4 hours ago',
    },
  ];

  const activityLogs: ActivityLog[] = [
    {
      id: 'a1',
      user: 'Lisa Anderson',
      action: 'Created user',
      timestamp: '10 minutes ago',
      details: 'David Wilson (Manager)',
    },
    {
      id: 'a2',
      user: 'Sarah Johnson',
      action: 'Changed user status',
      timestamp: '1 hour ago',
      details: 'Emma Davis - Inactive',
    },
    {
      id: 'a3',
      user: 'John Smith',
      action: 'Updated user role',
      timestamp: '2 hours ago',
      details: 'Mike Chen - Engineer',
    },
    {
      id: 'a4',
      user: 'Lisa Anderson',
      action: 'Deleted user',
      timestamp: '1 day ago',
      details: 'Temporary Account',
    },
    {
      id: 'a5',
      user: 'Sarah Johnson',
      action: 'Exported user list',
      timestamp: '2 days ago',
      details: 'Engineering Department',
    },
  ];

  const filteredUsers = mockUsers.filter((user) => {
    if (filters.role && user.role !== filters.role) return false;
    if (filters.department && user.department !== filters.department) return false;
    if (filters.status && user.status !== filters.status) return false;
    return true;
  });

  const itemsPerPage = 10;
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIdx, startIdx + itemsPerPage);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const handleUserSelect = (id: string) => {
    setSelectedUsers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(new Set(paginatedUsers.map((u) => u.id)));
    } else {
      setSelectedUsers(new Set());
    }
  };

  const handleStatusChange = (id: string, status: string) => {
    // In a real app, this would update the user
    console.log(`Changed user ${id} status to ${status}`);
  };

  const handleEdit = (id: string) => {
    console.log(`Edit user ${id}`);
  };

  if (!isHydrated) {
    return (
      <main className="min-h-screen pt-16 bg-background">
        <div className="flex gap-6 max-w-7xl mx-auto px-6 py-8">
          <div className="lg:w-72 hidden lg:block">
            <div className="animate-pulse h-96 bg-muted rounded"></div>
          </div>
          <div className="flex-1">
            <div className="animate-pulse space-y-4">
              <div className="h-12 bg-muted rounded"></div>
              <div className="h-96 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-16 bg-background pb-20">
      <div className="flex gap-6 max-w-7xl mx-auto px-6 py-8">
        {/* Sidebar - Filters */}
        <div className="hidden lg:block lg:w-72 flex-shrink-0">
          <UserFilters onFilterChange={setFilters} />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold">User Management</h1>
              <p className="text-sm text-muted-foreground">
                {filteredUsers.length} users total
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsActivityMonitorOpen(true)}
                className="p-2 border border-border rounded-lg hover:bg-muted transition-colors"
                title="Activity Monitor"
              >
                <AppIcon name="ClockIcon" size={16} />
              </button>
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-sm flex items-center gap-2"
              >
                <AppIcon name="PlusIcon" size={16} />
                <span>Add User</span>
              </button>
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-4 py-3 font-semibold">
                    <input
                      type="checkbox"
                      checked={
                        selectedUsers.size === paginatedUsers.length &&
                        paginatedUsers.length > 0
                      }
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="w-4 h-4 rounded border-border"
                    />
                  </th>
                  <th className="text-left px-4 py-3 font-semibold">User</th>
                  <th className="text-left px-4 py-3 font-semibold">Role</th>
                  <th className="text-left px-4 py-3 font-semibold">Department</th>
                  <th className="text-left px-4 py-3 font-semibold">Status</th>
                  <th className="text-left px-4 py-3 font-semibold">Last Activity</th>
                  <th className="text-left px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.map((user) => (
                  <UserTableRow
                    key={user.id}
                    {...user}
                    selected={selectedUsers.has(user.id)}
                    onSelect={handleUserSelect}
                    onStatusChange={handleStatusChange}
                    onEdit={handleEdit}
                  />
                ))}
              </tbody>
            </table>

            {paginatedUsers.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No users found
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-muted-foreground">
                Showing {startIdx + 1} to {Math.min(startIdx + itemsPerPage, filteredUsers.length)} of{' '}
                {filteredUsers.length}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border border-border rounded hover:bg-muted disabled:opacity-50 text-sm"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1 text-sm rounded transition-colors ${
                      currentPage === i + 1
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-border hover:bg-muted'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border border-border rounded hover:bg-muted disabled:opacity-50 text-sm"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <CreateUserModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateUser={(user) => {
          console.log('Creating user:', user);
          // In real app, would add user to list
        }}
      />

      <ActivityMonitor
        isOpen={isActivityMonitorOpen}
        onClose={() => setIsActivityMonitorOpen(false)}
        activities={activityLogs}
      />

      {/* Bulk Actions Bar */}
      <BulkActionsBar
        selectedCount={selectedUsers.size}
        onActivate={() => {
          console.log('Activate', selectedUsers);
          setSelectedUsers(new Set());
        }}
        onDeactivate={() => {
          console.log('Deactivate', selectedUsers);
          setSelectedUsers(new Set());
        }}
        onDelete={() => {
          console.log('Delete', selectedUsers);
          setSelectedUsers(new Set());
        }}
      />
    </main>
  );
}
