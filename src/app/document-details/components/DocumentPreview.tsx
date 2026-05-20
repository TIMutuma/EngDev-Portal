'use client';

import AppIcon from '@/components/ui/AppIcon';

export default function DocumentPreview() {
  return (
    <div className="bg-muted rounded-lg p-8 h-96 flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <AppIcon name="DocumentIcon" size={64} className="text-muted-foreground opacity-50" />
        </div>
        <div>
          <h3 className="font-semibold text-muted-foreground">Document Preview</h3>
          <p className="text-sm text-muted-foreground">
            Preview functionality would display document content here
          </p>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-sm">
          Open in Viewer
        </button>
      </div>
    </div>
  );
}
