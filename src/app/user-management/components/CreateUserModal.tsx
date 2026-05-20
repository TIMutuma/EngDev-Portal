'use client';

import { useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface CreateUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateUser: (user: {
    name: string;
    email: string;
    role: string;
    department: string;
  }) => void;
}

export default function CreateUserModal({
  isOpen,
  onClose,
  onCreateUser,
}: CreateUserModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('engineer');
  const [department, setDepartment] = useState('Engineering');
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [isDeptOpen, setIsDeptOpen] = useState(false);

  const handleSubmit = () => {
    if (name.trim() && email.trim()) {
      onCreateUser({ name, email, role, department });
      setName('');
      setEmail('');
      setRole('engineer');
      setDepartment('Engineering');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100]">
      <div className="bg-card rounded-lg shadow-elevation-3 max-w-md w-full mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-semibold text-lg">Create New User</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded"
          >
            <AppIcon name="XMarkIcon" size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            />
          </div>

          <div className="relative">
            <label className="block text-sm font-medium mb-1">Role</label>
            <button
              onClick={() => setIsRoleOpen(!isRoleOpen)}
              className="w-full flex items-center justify-between px-3 py-2 border border-border rounded-lg hover:bg-muted text-sm"
            >
              <span>{role.charAt(0).toUpperCase() + role.slice(1)}</span>
              <AppIcon name={isRoleOpen ? 'ChevronUpIcon' : 'ChevronDownIcon'} size={16} />
            </button>
            {isRoleOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-elevation-2 z-10">
                {['admin', 'manager', 'engineer', 'reviewer', 'viewer'].map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRole(r);
                      setIsRoleOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors ${
                      role === r ? 'bg-primary/10 text-primary' : ''
                    }`}
                  >
                    {r.charAt(0).toUpperCase() + r.slice(1)}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <label className="block text-sm font-medium mb-1">Department</label>
            <button
              onClick={() => setIsDeptOpen(!isDeptOpen)}
              className="w-full flex items-center justify-between px-3 py-2 border border-border rounded-lg hover:bg-muted text-sm"
            >
              <span>{department}</span>
              <AppIcon name={isDeptOpen ? 'ChevronUpIcon' : 'ChevronDownIcon'} size={16} />
            </button>
            {isDeptOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-elevation-2 z-10">
                {['Engineering', 'Design', 'Project Mgmt', 'Quality', 'Admin'].map((d) => (
                  <button
                    key={d}
                    onClick={() => {
                      setDepartment(d);
                      setIsDeptOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors ${
                      department === d ? 'bg-primary/10 text-primary' : ''
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors font-medium text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name.trim() || !email.trim()}
            className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity font-medium text-sm"
          >
            Create User
          </button>
        </div>
      </div>
    </div>
  );
}
