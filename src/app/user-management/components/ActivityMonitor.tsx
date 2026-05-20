'use client';

import AppIcon from '@/components/ui/AppIcon';

interface ActivityLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  details?: string;
}

interface ActivityMonitorProps {
  isOpen: boolean;
  onClose: () => void;
  activities: ActivityLog[];
}

export default function ActivityMonitor({
  isOpen,
  onClose,
  activities,
}: ActivityMonitorProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40"
          onClick={onClose}
        ></div>
      )}

      {/* Slide-in Panel */}
      <div
        className={`fixed right-0 top-0 bottom-0 w-96 bg-card border-l border-border shadow-elevation-3 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card">
          <h2 className="font-semibold text-lg">Activity Monitor</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded"
          >
            <AppIcon name="XMarkIcon" size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto h-[calc(100vh-80px)] p-6 space-y-4">
          {activities.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No recent activity</p>
            </div>
          ) : (
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div key={activity.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xs font-semibold">
                      {activity.user.charAt(0)}
                    </div>
                    {index !== activities.length - 1 && (
                      <div className="w-0.5 h-12 bg-border mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-2">
                    <p className="font-medium text-sm">{activity.user}</p>
                    <p className="text-xs text-muted-foreground">{activity.action}</p>
                    {activity.details && (
                      <p className="text-xs text-muted-foreground mt-1">{activity.details}</p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">{activity.timestamp}</p>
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
