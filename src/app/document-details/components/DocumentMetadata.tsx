'use client';

import AppIcon from '@/components/ui/AppIcon';

interface DocumentMetadataProps {
  name: string;
  type: string;
  size: string;
  author: string;
  lastModified: string;
  version: string;
  status: 'approved' | 'pending' | 'draft' | 'rejected';
  tags: string[];
  description: string;
}

export default function DocumentMetadata({
  name,
  type,
  size,
  author,
  lastModified,
  version,
  status,
  tags,
  description,
}: DocumentMetadataProps) {
  const getStatusColor = (s: string) => {
    const colors: Record<string, string> = {
      approved: 'bg-success/10 text-success',
      pending: 'bg-warning/10 text-warning',
      draft: 'bg-muted text-muted-foreground',
      rejected: 'bg-error/10 text-error',
    };
    return colors[s] || colors.draft;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-4">
      <div>
        <h3 className="font-semibold mb-3">Document Information</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Name:</span>
            <span className="font-medium">{name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Type:</span>
            <span className="font-medium">{type.toUpperCase()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Size:</span>
            <span className="font-medium">{size}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Version:</span>
            <span className="font-medium">{version}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Author:</span>
            <span className="font-medium">{author}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Modified:</span>
            <span className="font-medium">{lastModified}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status:</span>
            <span className={`text-xs font-medium px-2 py-1 rounded ${getStatusColor(status)}`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          </div>
        </div>
      </div>

      {tags.length > 0 && (
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-medium mb-2">Tags</h4>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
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

      {description && (
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-medium mb-2">Description</h4>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      )}
    </div>
  );
}
