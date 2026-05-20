'use client';

import { useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface Notification {
  id: string;
  type: 'comment' | 'approval' | 'update' | 'mention' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  metadata?: {
    documentName?: string;
    userName?: string;
    projectName?: string;
  };
}

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  onNotificationClick?: (notification: Notification) => void;
}

export default function NotificationCenter({
  isOpen,
  onClose,
  onNotificationClick,
}: NotificationCenterProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'comment',
      title: 'New comment on Bridge Design v2',
      message: 'Sarah commented on your document',
      timestamp: '2 hours ago',
      read: false,
      metadata: { documentName: 'Bridge Design v2', userName: 'Sarah' },
    },
    {
      id: '2',
      type: 'approval',
      title: 'Document approved',
      message: 'Highway Expansion Phase 2 approved',
      timestamp: '5 hours ago',
      read: true,
      metadata: { projectName: 'Highway Expansion Phase 2' },
    },
    {
      id: '3',
      type: 'update',
      title: 'New version available',
      message: 'Technical Specifications updated',
      timestamp: '1 day ago',
      read: true,
    },
    {
      id: '4',
      type: 'mention',
      title: 'You were mentioned',
      message: 'Alex mentioned you in a comment',
      timestamp: '2 days ago',
      read: true,
      metadata: { userName: 'Alex' },
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notif) => ({ ...notif, read: true }))
    );
  };

  const filteredNotifications =
    filter === 'unread'
      ? notifications.filter((n) => !n.read)
      : notifications;

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 lg:hidden z-40"
        onClick={onClose}
      ></div>

      {/* Panel */}
      <div className="fixed lg:absolute top-0 lg:top-20 right-0 z-50 w-full lg:w-96 h-screen lg:h-auto lg:max-h-[600px] bg-card border-b lg:border lg:border-t-0 border-border shadow-elevation-3 rounded-b-lg lg:rounded-lg flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="font-semibold">Notifications</h3>
          <button
            onClick={onClose}
            className="lg:hidden p-1 hover:bg-muted rounded"
          >
            <AppIcon name="XMarkIcon" size={20} />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="px-4 pt-4 flex gap-2 border-b border-border">
          <button
            onClick={() => setFilter('all')}
            className={`pb-2 text-sm font-medium transition-colors border-b-2 ${
              filter === 'all'
                ? 'border-accent text-accent'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`pb-2 text-sm font-medium transition-colors border-b-2 ${
              filter === 'unread'
                ? 'border-accent text-accent'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Unread ({unreadCount})
          </button>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="pb-2 text-sm font-medium text-accent hover:underline ml-auto"
            >
              Mark all as read
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto">
          {filteredNotifications.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <AppIcon
                name="BellIcon"
                size={32}
                className="mx-auto mb-2 opacity-50"
              />
              <p>
                {filter === 'unread' ? 'No unread notifications' : 'No notifications'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredNotifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => {
                    markAsRead(notif.id);
                    onNotificationClick?.(notif);
                    onClose();
                  }}
                  className={`p-4 hover:bg-muted cursor-pointer transition-colors ${
                    !notif.read ? 'bg-accent/5' : ''
                  }`}
                >
                  <div className="flex gap-3">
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
      </div>
    </>
  );
}
