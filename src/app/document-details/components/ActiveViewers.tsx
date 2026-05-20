'use client';

import AppIcon from '@/components/ui/AppIcon';

interface ActiveViewer {
  id: string;
  name: string;
  avatar: string;
  alt: string;
  status: 'viewing' | 'editing';
}

interface ActiveViewersProps {
  viewers: ActiveViewer[];
}

export default function ActiveViewers({ viewers }: ActiveViewersProps) {
  return (
    <div className="mb-6 p-4 bg-card border border-border rounded-lg">
      <h3 className="font-semibold text-sm mb-3">Currently Viewing</h3>
      <div className="space-y-2">
        {viewers.map((viewer) => (
          <div key={viewer.id} className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-semibold">
              {viewer.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{viewer.name}</p>
              <p className="text-xs text-muted-foreground">
                {viewer.status === 'editing' ? 'Editing' : 'Viewing'}
              </p>
            </div>
            {viewer.status === 'editing' && (
              <span className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
