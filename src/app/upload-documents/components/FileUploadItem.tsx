'use client';

import AppIcon from '@/components/ui/AppIcon';

interface FileUploadItemProps {
  id: string;
  fileName: string;
  fileSize: string;
  validationStatus: 'valid' | 'invalid';
  validationMessage?: string;
  progress?: number;
  isUploading?: boolean;
  onRemove: () => void;
}

export default function FileUploadItem({
  id,
  fileName,
  fileSize,
  validationStatus,
  validationMessage,
  progress = 0,
  isUploading = false,
  onRemove,
}: FileUploadItemProps) {
  const getFileIcon = (name: string) => {
    const ext = name.split('.').pop()?.toLowerCase() || '';
    const iconMap: Record<string, string> = {
      pdf: 'DocumentIcon',
      dwg: 'DocumentIcon',
      dxf: 'DocumentIcon',
      doc: 'DocumentIcon',
      docx: 'DocumentIcon',
      xls: 'TableCellsIcon',
      xlsx: 'TableCellsIcon',
      jpg: 'PhotoIcon',
      jpeg: 'PhotoIcon',
      png: 'PhotoIcon',
    };
    return iconMap[ext] || 'DocumentIcon';
  };

  const statusColor =
    validationStatus === 'valid'
      ? 'text-success'
      : 'text-error';

  const statusIcon =
    validationStatus === 'valid'
      ? 'CheckCircleIcon'
      : 'ExclamationCircleIcon';

  return (
    <div className="border border-border rounded-lg p-4 hover:bg-muted transition-colors">
      <div className="flex items-start gap-3">
        {/* File Icon */}
        <div className="bg-muted p-2 rounded-lg">
          <AppIcon name={getFileIcon(fileName)} size={20} />
        </div>

        {/* File Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-medium text-sm truncate">{fileName}</p>
              <p className="text-xs text-muted-foreground">{fileSize}</p>
            </div>
            <div className={`flex-shrink-0 ${statusColor}`}>
              <AppIcon name={statusIcon} size={20} />
            </div>
          </div>

          {/* Validation Message */}
          {validationMessage && (
            <p
              className={`text-xs mt-2 ${
                validationStatus === 'valid'
                  ? 'text-success'
                  : 'text-error'
              }`}
            >
              {validationMessage}
            </p>
          )}

          {/* Progress Bar */}
          {isUploading && (
            <div className="mt-3">
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-muted rounded-full h-1.5">
                  <div
                    className="bg-accent h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <span className="text-xs text-muted-foreground">{progress}%</span>
              </div>
            </div>
          )}
        </div>

        {/* Remove Button */}
        {!isUploading && (
          <button
            onClick={onRemove}
            className="p-1 hover:bg-background rounded transition-colors flex-shrink-0"
          >
            <AppIcon name="XMarkIcon" size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
