'use client';

import Link from 'next/link';
import AppIcon from '@/components/ui/AppIcon';

interface PendingReviewCardProps {
  id: string;
  documentName: string;
  submittedBy: string;
  submittedDate: string;
  priority: 'high' | 'medium' | 'low';
}

export default function PendingReviewCard({
  id,
  documentName,
  submittedBy,
  submittedDate,
  priority,
}: PendingReviewCardProps) {
  const priorityColors = {
    high: 'bg-error/10 text-error',
    medium: 'bg-warning/10 text-warning',
    low: 'bg-secondary/10 text-secondary',
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h4 className="font-medium text-sm">{documentName}</h4>
          <p className="text-xs text-muted-foreground mt-1">
            Submitted by {submittedBy}
          </p>
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded ${priorityColors[priority]}`}>
          {priority.charAt(0).toUpperCase() + priority.slice(1)}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{submittedDate}</span>
        <Link
          href={`/document-details?id=${id}`}
          className="text-xs font-medium text-accent hover:underline flex items-center gap-1"
        >
          Review
          <AppIcon name="ArrowRightIcon" size={12} />
        </Link>
      </div>
    </div>
  );
}
