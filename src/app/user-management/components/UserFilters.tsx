'use client';

import { useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface UserFiltersProps {
  onFilterChange: (filters: {
    role?: string;
    department?: string;
    status?: string;
    sortBy?: string;
  }) => void;
}

export default function UserFilters({ onFilterChange }: UserFiltersProps) {
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [isDeptOpen, setIsDeptOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('name');

  const handleRoleChange = (role: string) => {
    const newRole = selectedRole === role ? null : role;
    setSelectedRole(newRole);
    onFilterChange({ role: newRole, department: selectedDept, status: selectedStatus, sortBy });
  };

  const handleDeptChange = (dept: string) => {
    const newDept = selectedDept === dept ? null : dept;
    setSelectedDept(newDept);
    onFilterChange({ role: selectedRole, department: newDept, status: selectedStatus, sortBy });
  };

  const handleStatusChange = (status: string) => {
    const newStatus = selectedStatus === status ? null : status;
    setSelectedStatus(newStatus);
    onFilterChange({ role: selectedRole, department: selectedDept, status: newStatus, sortBy });
  };

  const handleSortChange = (newSort: string) => {
    setSortBy(newSort);
    onFilterChange({ role: selectedRole, department: selectedDept, status: selectedStatus, sortBy: newSort });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-4">
      <h3 className="font-semibold text-sm">Filters</h3>

      {/* Role Filter */}
      <div className="relative">
        <button
          onClick={() => setIsRoleOpen(!isRoleOpen)}
          className="w-full flex items-center justify-between px-3 py-2 border border-border rounded-lg hover:bg-muted text-sm"
        >
          <span className="truncate">Role: {selectedRole || 'All'}</span>
          <AppIcon name={isRoleOpen ? 'ChevronUpIcon' : 'ChevronDownIcon'} size={16} />
        </button>
        {isRoleOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-elevation-2 z-10">
            {['admin', 'manager', 'engineer', 'reviewer', 'viewer'].map((role) => (
              <button
                key={role}
                onClick={() => handleRoleChange(role)}
                className={`w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors flex items-center gap-2 ${
                  selectedRole === role ? 'bg-primary/10' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedRole === role}
                  onChange={() => {}}
                  className="w-3 h-3"
                />
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Department Filter */}
      <div className="relative">
        <button
          onClick={() => setIsDeptOpen(!isDeptOpen)}
          className="w-full flex items-center justify-between px-3 py-2 border border-border rounded-lg hover:bg-muted text-sm"
        >
          <span className="truncate">Department: {selectedDept || 'All'}</span>
          <AppIcon name={isDeptOpen ? 'ChevronUpIcon' : 'ChevronDownIcon'} size={16} />
        </button>
        {isDeptOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-elevation-2 z-10">
            {['Engineering', 'Design', 'Project Mgmt', 'Quality', 'Admin'].map((dept) => (
              <button
                key={dept}
                onClick={() => handleDeptChange(dept)}
                className={`w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors flex items-center gap-2 ${
                  selectedDept === dept ? 'bg-primary/10' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedDept === dept}
                  onChange={() => {}}
                  className="w-3 h-3"
                />
                {dept}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Status Filter */}
      <div className="relative">
        <button
          onClick={() => setIsStatusOpen(!isStatusOpen)}
          className="w-full flex items-center justify-between px-3 py-2 border border-border rounded-lg hover:bg-muted text-sm"
        >
          <span className="truncate">Status: {selectedStatus || 'All'}</span>
          <AppIcon name={isStatusOpen ? 'ChevronUpIcon' : 'ChevronDownIcon'} size={16} />
        </button>
        {isStatusOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-elevation-2 z-10">
            {['active', 'inactive', 'pending'].map((status) => (
              <button
                key={status}
                onClick={() => handleStatusChange(status)}
                className={`w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors flex items-center gap-2 ${
                  selectedStatus === status ? 'bg-primary/10' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedStatus === status}
                  onChange={() => {}}
                  className="w-3 h-3"
                />
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Sort */}
      <div className="relative">
        <button
          onClick={() => {}}
          className="w-full flex items-center justify-between px-3 py-2 border border-border rounded-lg hover:bg-muted text-sm"
        >
          <span className="truncate">Sort: {sortBy === 'name' ? 'Name' : 'Activity'}</span>
          <AppIcon name="ArrowUpDownIcon" size={16} />
        </button>
      </div>

      {/* Reset */}
      {(selectedRole || selectedDept || selectedStatus) && (
        <button
          onClick={() => {
            setSelectedRole(null);
            setSelectedDept(null);
            setSelectedStatus(null);
            onFilterChange({ sortBy });
          }}
          className="w-full px-3 py-2 border border-border rounded-lg hover:bg-muted text-sm text-muted-foreground transition-colors"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
