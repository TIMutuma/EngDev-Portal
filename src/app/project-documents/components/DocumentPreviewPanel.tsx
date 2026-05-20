'use client';

import AppIcon from '@/components/ui/AppIcon';

interface DocumentMetadata {
  id: string;
  name: string;
  type: string;
  version: string;
  lastModified: string;
  author: string;
  size: string;
  status: 'approved' | 'pending' | 'draft' | 'rejected';
  thumbnail: string;
  thumbnailAlt: string;
  tags: string[];
  description: string;
  versionHistory: Array<{
    version: string;
    date: string;
    author: string;
    changes: string;
  }>;
}

interface DocumentPreviewPanelProps {
  document: DocumentMetadata | null;
  onClose: () => void;
}

export default function DocumentPreviewPanel({
  document,
  onClose,
}: DocumentPreviewPanelProps) {
  if (!document) return null;

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      approved: 'bg-success/10 text-success',
      pending: 'bg-warning/10 text-warning',
      draft: 'bg-muted text-muted-foreground',
      rejected: 'bg-error/10 text-error',
    };
    return colors[status] || colors.draft;
  };

  return (
    <div className="fixed lg:static inset-0 lg:inset-auto bottom-0 right-0 lg:w-80 bg-card border-l border-border shadow-elevation-3 lg:shadow-none rounded-t-lg lg:rounded-lg flex flex-col max-h-[70vh] lg:max-h-96 z-50 lg:z-0">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-semibold text-sm truncate">{document.name}</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-muted rounded lg:hidden"
        >
          <AppIcon name="XMarkIcon" size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Thumbnail Preview */}
        <div className="bg-muted rounded-lg h-32 flex items-center justify-center">
          <AppIcon
            name="DocumentIcon"
            size={48}
            className="text-muted-foreground opacity-50"
          />
        </div>

        {/* Metadata */}
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Type:</span>
            <span className="font-medium">{document.type}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Size:</span>
            <span className="font-medium">{document.size}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Author:</span>
            <span className="font-medium">{document.author}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Modified:</span>
            <span className="font-medium">{document.lastModified}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Status:</span>
            <span className={`text-xs font-medium px-2 py-1 rounded ${getStatusColor(document.status)}`}>
              {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
            </span>
          </div>
        </div>

        {/* Tags */}
        {document.tags.length > 0 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">Tags</p>
            <div className="flex flex-wrap gap-1">
              {document.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-accent/10 text-accent text-xs px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Description */}
        {document.description && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">
              Description
            </p>
            <p className="text-xs text-muted-foreground line-clamp-3">
              {document.description}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4 flex gap-2">
        <button className="flex-1 px-3 py-1 text-sm border border-border rounded-lg hover:bg-muted transition-colors flex items-center justify-center gap-1">
          <AppIcon name="ArrowDownTrayIcon" size={14} />
          <span>Download</span>
        </button>
        <button className="flex-1 px-3 py-1 text-sm bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-1">
          <AppIcon name="EyeIcon" size={14} />
          <span>View</span>
        </button>
      </div>
    </div>
  );
}
