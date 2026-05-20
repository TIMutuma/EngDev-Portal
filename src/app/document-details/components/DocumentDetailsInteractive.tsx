'use client';

import { useEffect, useState } from 'react';
import DocumentPreview from './DocumentPreview';
import DocumentMetadata from './DocumentMetadata';
import VersionHistory from './VersionHistory';
import CommentThread from './CommentThread';
import DocumentActions from './DocumentActions';
import RelatedDocuments from './RelatedDocuments';
import ActiveViewers from './ActiveViewers';

interface MockDocumentData {
  id: string;
  name: string;
  type: string;
  size: string;
  author: string;
  lastModified: string;
  version: string;
  status: 'approved' | 'pending' | 'draft' | 'rejected';
  tags: string[];
  description: string;
  versionHistory: Array<{
    version: string;
    date: string;
    author: string;
    changes: string;
  }>;
  comments: Array<{
    id: string;
    author: string;
    content: string;
    timestamp: string;
    likes: number;
    isResolved: boolean;
    replies: Array<{
      id: string;
      author: string;
      content: string;
      timestamp: string;
      likes: number;
    }>;
  }>;
  relatedDocs: Array<{
    id: string;
    name: string;
    type: string;
    author: string;
    lastModified: string;
    project: string;
  }>;
  activeViewers: Array<{
    id: string;
    name: string;
    avatar: string;
    alt: string;
    status: 'viewing' | 'editing';
  }>;
}

export default function DocumentDetailsInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'comments' | 'history'>('details');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockDocument: MockDocumentData = {
    id: 'doc-1',
    name: 'Bridge Design v2.0',
    type: 'pdf',
    size: '2.4 MB',
    author: 'Sarah',
    lastModified: '2 hours ago',
    version: 'v2.0',
    status: 'approved',
    tags: ['Engineering', 'Design', 'Technical', 'Q4 2025'],
    description:
      'Comprehensive structural design documentation with detailed load calculations, safety margins, and material specifications for the bridge construction project. This version includes updated finite element analysis and stress distribution models.',
    versionHistory: [
      { version: 'v2.0', date: '2 hours ago', author: 'Sarah', changes: 'Updated load calculations and FEA' },
      { version: 'v1.9', date: '1 day ago', author: 'Mike', changes: 'Initial design review feedback incorporated' },
      { version: 'v1.8', date: '2 days ago', author: 'John', changes: 'Material specification refinement' },
      { version: 'v1.0', date: '1 week ago', author: 'John', changes: 'Initial draft' },
    ],
    comments: [
      {
        id: 'c1',
        author: 'Mike Chen',
        content: 'Great work on the stress analysis. The safety margins look solid.',
        timestamp: '3 hours ago',
        likes: 5,
        isResolved: false,
        replies: [
          {
            id: 'r1',
            author: 'Sarah',
            content: 'Thanks Mike! I used the latest AISC guidelines for the calculations.',
            timestamp: '2 hours ago',
            likes: 2,
          },
        ],
      },
      {
        id: 'c2',
        author: 'Rachel Kim',
        content: 'Should we review the foundation design separately?',
        timestamp: '1 day ago',
        likes: 3,
        isResolved: true,
        replies: [
          {
            id: 'r2',
            author: 'John',
            content: 'Yes, foundation review scheduled for next week.',
            timestamp: '23 hours ago',
            likes: 1,
          },
        ],
      },
    ],
    relatedDocs: [
      {
        id: 'doc-2',
        name: 'Foundation Design Specifications',
        type: 'pdf',
        author: 'John',
        lastModified: '3 days ago',
        project: 'Bridge Construction 2024',
      },
      {
        id: 'doc-3',
        name: 'Material Testing Report',
        type: 'pdf',
        author: 'Mike',
        lastModified: '5 days ago',
        project: 'Bridge Construction 2024',
      },
      {
        id: 'doc-4',
        name: 'Safety Analysis',
        type: 'pdf',
        author: 'Rachel',
        lastModified: '1 week ago',
        project: 'Bridge Construction 2024',
      },
    ],
    activeViewers: [
      { id: 'u1', name: 'John Smith', avatar: 'JS', alt: 'John Smith', status: 'viewing' },
      { id: 'u2', name: 'Mike Chen', avatar: 'MC', alt: 'Mike Chen', status: 'editing' },
      { id: 'u3', name: 'Rachel Kim', avatar: 'RK', alt: 'Rachel Kim', status: 'viewing' },
    ],
  };

  if (!isHydrated) {
    return (
      <main className="min-h-screen pt-16 bg-background">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="animate-pulse h-96 bg-muted rounded"></div>
            </div>
            <div className="space-y-4">
              <div className="animate-pulse h-64 bg-muted rounded"></div>
              <div className="animate-pulse h-48 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-16 bg-background">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Document Preview */}
            <DocumentPreview />

            {/* Tabs */}
            <div className="flex gap-2 border-b border-border">
              <button
                onClick={() => setActiveTab('details')}
                className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'details'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                Details & Metadata
              </button>
              <button
                onClick={() => setActiveTab('comments')}
                className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'comments'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                Comments (2)
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'history'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                History
              </button>
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {activeTab === 'details' && (
                <>
                  <DocumentMetadata
                    name={mockDocument.name}
                    type={mockDocument.type}
                    size={mockDocument.size}
                    author={mockDocument.author}
                    lastModified={mockDocument.lastModified}
                    version={mockDocument.version}
                    status={mockDocument.status}
                    tags={mockDocument.tags}
                    description={mockDocument.description}
                  />
                </>
              )}

              {activeTab === 'comments' && (
                <CommentThread comments={mockDocument.comments} />
              )}

              {activeTab === 'history' && (
                <VersionHistory versions={mockDocument.versionHistory} />
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Active Viewers */}
            <ActiveViewers viewers={mockDocument.activeViewers} />

            {/* Document Actions */}
            <DocumentActions
              status={mockDocument.status}
              userRole="engineer"
              onDownload={() => console.log('Download')}
              onShare={() => console.log('Share')}
              onApprove={() => console.log('Approve')}
              onReject={() => console.log('Reject')}
            />

            {/* Related Documents */}
            <RelatedDocuments documents={mockDocument.relatedDocs} />
          </div>
        </div>
      </div>
    </main>
  );
}
