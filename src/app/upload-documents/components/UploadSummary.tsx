'use client';

import AppIcon from '@/components/ui/AppIcon';

interface UploadSummaryProps {
  totalFiles: number;
  validFiles: number;
  invalidFiles: number;
  totalSize: string;
  selectedProject: string;
  selectedFolder: string;
}

export default function UploadSummary({
  totalFiles,
  validFiles,
  invalidFiles,
  totalSize,
  selectedProject,
  selectedFolder,
}: UploadSummaryProps) {
  const isReady = validFiles > 0 && selectedProject && selectedFolder;

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-3">
      <h3 className="font-semibold">Upload Summary</h3>

      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between pb-2 border-b border-border">
          <span className="text-muted-foreground">Total files</span>
          <span className="font-medium">{totalFiles}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AppIcon name="CheckCircleIcon" size={16} className="text-success" />
            <span className="text-muted-foreground">Valid files</span>
          </div>
          <span className="font-medium text-success">{validFiles}</span>
        </div>

        {invalidFiles > 0 && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AppIcon name="ExclamationIcon" size={16} className="text-error" />
              <span className="text-muted-foreground">Invalid files</span>
            </div>
            <span className="font-medium text-error">{invalidFiles}</span>
          </div>
        )}

        <div className="flex items-center justify-between pb-2 border-b border-border">
          <span className="text-muted-foreground">Total size</span>
          <span className="font-medium">{totalSize}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Destination</span>
          <span className="font-medium text-xs truncate text-right">
            {selectedProject && selectedFolder ? 'Ready' : 'Select project & folder'}
          </span>
        </div>
      </div>

      <div className={`p-2 rounded text-xs ${
        isReady ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
      }`}>
        {isReady
          ? '✓ Ready to upload'
          : invalidFiles > 0 ? 'Please remove invalid files before uploading' : 'Please select a project and folder'}
      </div>
    </div>
  );
}
