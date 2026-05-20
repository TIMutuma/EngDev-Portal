'use client';

import Link from 'next/link';
import { useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface NavigationItem {
  label: string;
  href: string;
  roles?: string[];
}

interface HeaderProps {
  userRole?: string;
  userName?: string;
}

export default function Header({
  userRole = 'engineer',
  userName = 'John Smith',
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const primaryNav: NavigationItem[] = [
    { label: 'Dashboard', href: '/engineer-dashboard' },
    { label: 'Projects', href: '/project-documents' },
    { label: 'Upload', href: '/upload-documents' },
    { label: 'Search', href: '/search-results' },
  ];

  const secondaryNav: NavigationItem[] = [
    { label: 'User Management', href: '/user-management', roles: ['admin', 'manager'] },
  ];

  const hasAccess = (item: NavigationItem) => {
    if (!item.roles) return true;
    return item.roles.includes(userRole || '');
  };

  const notifications = [
    {
      id: '1',
      type: 'comment',
      title: 'New comment on Bridge Design v2',
      message: 'Sarah commented on your document',
      timestamp: '2 hours ago',
      read: false,
    },
    {
      id: '2',
      type: 'approval',
      title: 'Document approved',
      message: 'Highway Expansion Phase 2 approved by Manager',
      timestamp: '5 hours ago',
      read: true,
    },
    {
      id: '3',
      type: 'update',
      title: 'New version available',
      message: 'Technical Specifications updated by Alex',
      timestamp: '1 day ago',
      read: true,
    },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getRoleColor = () => {
    const colors: Record<string, string> = {
      admin: 'bg-error/10 text-error',
      manager: 'bg-warning/10 text-warning',
      engineer: 'bg-primary/10 text-primary',
      reviewer: 'bg-accent/10 text-accent',
      viewer: 'bg-secondary/10 text-secondary',
    };
    return colors[userRole || 'engineer'] || colors.engineer;
  };

  return (
    <header className="fixed top-0 z-[1000] w-full bg-card border-b border-border h-16 shadow-elevation-1">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
            ED
          </div>
          <span className="font-semibold text-lg hidden sm:inline">
            EngiDocs
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-muted"
            >
              {item.label}
            </Link>
          ))}

          {/* More dropdown */}
          {secondaryNav.some(hasAccess) && (
            <div className="relative group">
              <button className="px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-muted">
                More ▼
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-card border border-border rounded-lg shadow-elevation-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                {secondaryNav.map((item) =>
                  hasAccess(item) ? (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-sm hover:bg-muted first:rounded-t-lg last:rounded-b-lg"
                    >
                      {item.label}
                    </Link>
                  ) : null
                )}
              </div>
            </div>
          )}
        </nav>

        {/* Right section */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-colors relative"
            >
              <AppIcon name="BellIcon" size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
              )}
            </button>

            {isNotificationOpen && (
              <div className="absolute right-0 mt-2 w-96 bg-card border border-border rounded-lg shadow-elevation-3 max-h-96 overflow-y-auto">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <h3 className="font-semibold">Notifications</h3>
                  {unreadCount > 0 && (
                    <button className="text-sm text-accent hover:underline">
                      Mark all as read
                    </button>
                  )}
                </div>

                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    <AppIcon name="BellIcon" size={24} className="mx-auto mb-2 opacity-50" />
                    <p>No notifications</p>
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-4 hover:bg-muted cursor-pointer transition-colors ${
                          !notif.read ? 'bg-accent/5' : ''
                        }`}
                      >
                        <div className="flex gap-2">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{notif.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {notif.message}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {notif.timestamp}
                            </p>
                          </div>
                          {!notif.read && (
                            <div className="w-2 h-2 bg-accent rounded-full mt-1 flex-shrink-0"></div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium">{userName}</p>
              <p className={`text-xs px-2 py-1 rounded-full w-fit ${getRoleColor()}`}>
                {userRole}
              </p>
            </div>
            <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
              {userName?.charAt(0) || 'U'}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:bg-muted rounded-lg"
          >
            <AppIcon name={isMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-black/20 z-40" onClick={() => setIsMenuOpen(false)} />
      )}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-16 right-0 w-full max-w-sm bg-card border-b border-border shadow-elevation-3 z-50">
          <nav className="p-4 space-y-2">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-2 rounded-md hover:bg-muted transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {secondaryNav.map((item) =>
              hasAccess(item) ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-2 rounded-md hover:bg-muted transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : null
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
