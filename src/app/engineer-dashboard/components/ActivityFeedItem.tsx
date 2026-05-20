'use client';

import AppIcon from '@/components/ui/AppIcon';

interface ActivityFeedItemProps {
  id: string;
  type: 'upload' | 'comment' | 'approval' | 'update';
  title: string;
  description: string;
  timestamp: string;
  userName: string;
}

export default function ActivityFeedItem({
  id,
  type,
  title,
  description,
  timestamp,
  userName,
}: ActivityFeedItemProps) {
  const iconMap = {
    upload: 'ArrowUpTrayIcon',
    comment: 'ChatBubbleLeftIcon',
    approval: 'CheckCircleIcon',
    update: 'PencilSquareIcon',
  };

  const colorMap = {
    upload: 'bg-accent/10 text-accent',
    comment: 'bg-primary/10 text-primary',
    approval: 'bg-success/10 text-success',
    update: 'bg-warning/10 text-warning',
  };

  return (
    <div className="flex gap-3 pb-4 last:pb-0">
      <div className={`p-2 rounded-lg h-fit ${colorMap[type]}`}>
        <AppIcon name={iconMap[type]} size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
          <span>{userName}</span>
          <span>•</span>
          <span>{timestamp}</span>
        </div>
      </div>
    </div>
  );
}
