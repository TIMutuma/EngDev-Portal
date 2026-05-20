'use client';

import AppIcon from '@/components/ui/AppIcon';

interface DocumentActionsProps {
  status: 'approved' | 'pending' | 'draft' | 'rejected';
  userRole: 'engineer' | 'reviewer' | 'manager' | 'admin' | 'viewer';
  onDownload: () => void;
  onShare: () => void;
  onApprove?: () => void;
  onReject?: () => void;
}

export default function DocumentActions({
  status,
  userRole,
  onDownload,
  onShare,
  onApprove,
  onReject,
}: DocumentActionsProps) {
  const canReview = userRole === 'reviewer' || userRole === 'manager' || userRole === 'admin';
  const isPending = status === 'pending' || status === 'draft';

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-semibold mb-4">Actions</h3>
      <div className="space-y-2">
        <button
          onClick={onDownload}
          className="w-full px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors text-sm font-medium flex items-center justify-center gap-2"
        >
          <AppIcon name="ArrowDownTrayIcon" size={16} />
          Download
        </button>

        <button
          onClick={onShare}
          className="w-full px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors text-sm font-medium flex items-center justify-center gap-2"
        >
          <AppIcon name="ShareIcon" size={16} />
          Share
        </button>

        {canReview && isPending && (
          <>
            <button
              onClick={onApprove}
              className="w-full px-4 py-2 bg-success text-success-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-medium flex items-center justify-center gap-2"
            >
              <AppIcon name="CheckCircleIcon" size={16} />
              Approve
            </button>

            <button
              onClick={onReject}
              className="w-full px-4 py-2 bg-error text-error-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-medium flex items-center justify-center gap-2"
            >
              <AppIcon name="XCircleIcon" size={16} />
              Reject
            </button>
          </>
        )}

        {status === 'approved' && (
          <div className="px-4 py-2 bg-success/10 text-success rounded-lg text-sm font-medium flex items-center justify-center gap-2">
            <AppIcon name="CheckCircleIcon" size={16} />
            Approved
          </div>
        )}

        {status === 'rejected' && (
          <div className="px-4 py-2 bg-error/10 text-error rounded-lg text-sm font-medium flex items-center justify-center gap-2">
            <AppIcon name="XCircleIcon" size={16} />
            Rejected
          </div>
        )}
      </div>
    </div>
  );
}
