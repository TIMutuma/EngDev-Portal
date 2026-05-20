'use client';

import Link from 'next/link';
import AppIcon from '@/components/ui/AppIcon';

interface RecentDocumentCardProps {
  id: string;
  name: string;
  project: string;
  lastModified: string;
  author: string;
  status: 'approved' | 'pending' | 'draft' | 'rejected';
}

export default function RecentDocumentCard({
  id,
  name,
  project,
  lastModified,
  author,
  status,
}: RecentDocumentCardProps) {
  const statusColors = {
    approved: 'bg-success/10 text-success',
    pending: 'bg-warning/10 text-warning',
    draft: 'bg-muted text-muted-foreground',
    rejected: 'bg-error/10 text-error',
  };

  const statusIcons = {
    approved: 'CheckCircleIcon',
    pending: 'ExclamationIcon',
    draft: 'DocumentIcon',
    rejected: 'XCircleIcon',
  };

  return (
    <Link href={`/document-details?id=${id}`}>
      <div className="bg-card border border-border rounded-lg p-4 hover:shadow-elevation-2 transition-shadow cursor-pointer">
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg ${statusColors[status]}`}>
            <AppIcon name={statusIcons[status]} size={16} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm truncate">{name}</h4>
            <p className="text-xs text-muted-foreground">{project}</p>
            <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
              <span>{author}</span>
              <span>{lastModified}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
