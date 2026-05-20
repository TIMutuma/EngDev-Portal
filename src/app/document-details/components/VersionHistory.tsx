'use client';

import AppIcon from '@/components/ui/AppIcon';

interface Version {
  version: string;
  date: string;
  author: string;
  changes: string;
}

interface VersionHistoryProps {
  versions: Version[];
}

export default function VersionHistory({ versions }: VersionHistoryProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-semibold mb-4">Version History</h3>
      <div className="space-y-4">
        {versions.map((v, index) => (
          <div key={v.version} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-semibold">
                {v.version.replace('v', '')}
              </div>
              {index !== versions.length - 1 && (
                <div className="w-0.5 h-12 bg-border mt-2"></div>
              )}
            </div>
            <div className="flex-1 pb-4">
              <div className="flex items-center justify-between mb-1">
                <p className="font-medium text-sm">{v.version}</p>
                <span className="text-xs text-muted-foreground">{v.date}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">by {v.author}</p>
              <p className="text-sm text-muted-foreground">{v.changes}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
