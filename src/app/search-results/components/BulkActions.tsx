'use client';

import AppIcon from '@/components/ui/AppIcon';

interface BulkActionsProps {
  selectedCount: number;
  onDownload: () => void;
  onShare: () => void;
}

export default function BulkActions({
  selectedCount,
  onDownload,
  onShare,
}: BulkActionsProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="sticky bottom-0 left-0 right-0 bg-primary text-primary-foreground shadow-elevation-3 p-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <AppIcon name="CheckCircleIcon" size={20} />
        <span className="font-medium">{selectedCount} selected</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onDownload}
          className="px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium text-sm"
        >
          <AppIcon name="ArrowDownTrayIcon" size={16} />
          Download
        </button>
        <button
          onClick={onShare}
          className="px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium text-sm"
        >
          <AppIcon name="ShareIcon" size={16} />
          Share
        </button>
      </div>
    </div>
  );
}
