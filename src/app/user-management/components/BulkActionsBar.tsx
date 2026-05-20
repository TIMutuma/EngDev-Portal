'use client';

import AppIcon from '@/components/ui/AppIcon';

interface BulkActionsBarProps {
  selectedCount: number;
  onActivate: () => void;
  onDeactivate: () => void;
  onDelete: () => void;
}

export default function BulkActionsBar({
  selectedCount,
  onActivate,
  onDeactivate,
  onDelete,
}: BulkActionsBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="sticky bottom-0 bg-primary text-primary-foreground p-4 flex items-center justify-between gap-4 shadow-elevation-3">
      <span className="font-medium">{selectedCount} selected</span>
      <div className="flex items-center gap-2">
        <button
          onClick={onActivate}
          className="px-3 py-1 text-sm bg-primary-foreground text-primary rounded hover:opacity-90 transition-opacity font-medium flex items-center gap-1"
        >
          <AppIcon name="CheckCircleIcon" size={14} />
          Activate
        </button>
        <button
          onClick={onDeactivate}
          className="px-3 py-1 text-sm bg-primary-foreground text-primary rounded hover:opacity-90 transition-opacity font-medium flex items-center gap-1"
        >
          <AppIcon name="XCircleIcon" size={14} />
          Deactivate
        </button>
        <button
          onClick={onDelete}
          className="px-3 py-1 text-sm border border-primary-foreground text-primary-foreground rounded hover:bg-primary-foreground/10 transition-colors font-medium flex items-center gap-1"
        >
          <AppIcon name="TrashIcon" size={14} />
          Delete
        </button>
      </div>
    </div>
  );
}
