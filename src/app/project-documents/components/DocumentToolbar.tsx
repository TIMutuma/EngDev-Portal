'use client';

import AppIcon from '@/components/ui/AppIcon';

interface DocumentToolbarProps {
  selectedCount: number;
  viewMode: 'list' | 'grid';
  onViewModeChange: (mode: 'list' | 'grid') => void;
  onUpload: () => void;
  onDownload: () => void;
  onDelete: () => void;
}

export default function DocumentToolbar({
  selectedCount,
  viewMode,
  onViewModeChange,
  onUpload,
  onDownload,
  onDelete,
}: DocumentToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b border-border">
      {/* Left: View Mode */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onViewModeChange('list')}
          className={`p-2 rounded-lg transition-colors ${
            viewMode === 'list'
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-muted'
          }`}
          title="List view"
        >
          <AppIcon name="Bars3Icon" size={16} />
        </button>
        <button
          onClick={() => onViewModeChange('grid')}
          className={`p-2 rounded-lg transition-colors ${
            viewMode === 'grid'
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-muted'
          }`}
          title="Grid view"
        >
          <AppIcon name="Squares2X2Icon" size={16} />
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {selectedCount > 0 && (
          <>
            <button
              onClick={onDownload}
              className="px-3 py-1 text-sm border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-1"
              title="Download selected"
            >
              <AppIcon name="ArrowDownTrayIcon" size={14} />
              <span className="hidden sm:inline">Download</span>
            </button>
            <button
              onClick={onDelete}
              className="px-3 py-1 text-sm border border-error text-error rounded-lg hover:bg-error/5 transition-colors flex items-center gap-1"
              title="Delete selected"
            >
              <AppIcon name="TrashIcon" size={14} />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </>
        )}
        <button
          onClick={onUpload}
          className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center gap-1"
        >
          <AppIcon name="ArrowUpTrayIcon" size={14} />
          <span className="hidden sm:inline">Upload</span>
        </button>
      </div>
    </div>
  );
}
