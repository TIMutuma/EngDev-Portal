'use client';

import { useEffect, useState } from 'react';
import FolderTree from './FolderTree';
import DocumentTable from './DocumentTable';
import DocumentToolbar from './DocumentToolbar';
import DocumentPreviewPanel from './DocumentPreviewPanel';
import UploadModal from './UploadModal';
import AppIcon from '@/components/ui/AppIcon';

interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  children?: Folder[];
  documentCount: number;
}

interface DocumentMetadata {
  id: string;
  name: string;
  type: string;
  version: string;
  lastModified: string;
  author: string;
  size: string;
  status: 'approved' | 'pending' | 'draft' | 'rejected';
  thumbnail: string;
  thumbnailAlt: string;
  folderId: string;
  tags: string[];
  description: string;
  versionHistory: Array<{
    version: string;
    date: string;
    author: string;
    changes: string;
  }>;
}

export default function ProjectDocumentsInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedFolderId, setSelectedFolderId] = useState<string>('root');
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [selectedDocument, setSelectedDocument] = useState<DocumentMetadata | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isMobileFolderOpen, setIsMobileFolderOpen] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const folders: Folder[] = [
    {
      id: 'root',
      name: 'All Projects',
      parentId: null,
      documentCount: 198,
      children: [
        {
          id: 'proj-1',
          name: 'Bridge Construction 2024',
          parentId: 'root',
          documentCount: 47,
          children: [
            {
              id: 'proj-1-design',
              name: 'Design Documents',
              parentId: 'proj-1',
              documentCount: 12,
            },
            {
              id: 'proj-1-specs',
              name: 'Technical Specifications',
              parentId: 'proj-1',
              documentCount: 18,
            },
            {
              id: 'proj-1-reports',
              name: 'Progress Reports',
              parentId: 'proj-1',
              documentCount: 17,
            },
          ],
        },
        {
          id: 'proj-2',
          name: 'Highway Expansion Phase 2',
          parentId: 'root',
          documentCount: 62,
          children: [
            {
              id: 'proj-2-blueprints',
              name: 'Blueprints',
              parentId: 'proj-2',
              documentCount: 35,
            },
            {
              id: 'proj-2-surveys',
              name: 'Site Surveys',
              parentId: 'proj-2',
              documentCount: 27,
            },
          ],
        },
        {
          id: 'proj-3',
          name: 'Water Treatment Facility',
          parentId: 'root',
          documentCount: 38,
          children: [
            {
              id: 'proj-3-plans',
              name: 'Technical Plans',
              parentId: 'proj-3',
              documentCount: 22,
            },
            {
              id: 'proj-3-approvals',
              name: 'Regulatory Approvals',
              parentId: 'proj-3',
              documentCount: 16,
            },
          ],
        },
      ],
    },
  ];

  const allDocuments: DocumentMetadata[] = [
    {
      id: 'doc-1',
      name: 'Bridge Design v2.0',
      type: 'pdf',
      version: 'v2.0',
      lastModified: '2 hours ago',
      author: 'Sarah',
      size: '2.4 MB',
      status: 'approved',
      thumbnail: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789',
      thumbnailAlt: 'Bridge',
      folderId: 'proj-1-design',
      tags: ['Engineering', 'Design', 'Technical'],
      description: 'Comprehensive structural design documentation with detailed load calculations.',
      versionHistory: [
        { version: 'v2.0', date: '2 hours ago', author: 'Sarah', changes: 'Updated load calculations' },
        { version: 'v1.9', date: '1 day ago', author: 'Mike', changes: 'Initial design review' },
        { version: 'v1.0', date: '1 week ago', author: 'John', changes: 'Initial draft' },
      ],
    },
    {
      id: 'doc-2',
      name: 'Traffic Analysis Report',
      type: 'xlsx',
      version: 'v1.0',
      lastModified: '5 hours ago',
      author: 'Alex',
      size: '1.2 MB',
      status: 'pending',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
      thumbnailAlt: 'Traffic',
      folderId: 'proj-2-surveys',
      tags: ['Analysis', 'Traffic', 'Q4 2025'],
      description: 'Detailed traffic flow analysis with peak hour modeling.',
      versionHistory: [
        { version: 'v1.0', date: '5 hours ago', author: 'Alex', changes: 'Initial report' },
      ],
    },
    {
      id: 'doc-3',
      name: 'Environmental Assessment',
      type: 'pdf',
      version: 'v1.0',
      lastModified: '1 day ago',
      author: 'Rachel',
      size: '3.1 MB',
      status: 'draft',
      thumbnail: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a',
      thumbnailAlt: 'Environment',
      folderId: 'proj-3-plans',
      tags: ['Environmental', 'Safety', 'Approved'],
      description: 'Environmental impact assessment including water quality analysis.',
      versionHistory: [
        { version: 'v1.0', date: '1 day ago', author: 'Rachel', changes: 'Initial draft' },
      ],
    },
    {
      id: 'doc-4',
      name: 'Safety Compliance Report',
      type: 'doc',
      version: 'v1.0',
      lastModified: '2 days ago',
      author: 'John',
      size: '0.8 MB',
      status: 'approved',
      thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97',
      thumbnailAlt: 'Safety',
      folderId: 'proj-1-specs',
      tags: ['Safety', 'Compliance', 'Q4 2025'],
      description: 'Comprehensive safety compliance documentation with OSHA regulations.',
      versionHistory: [
        { version: 'v1.0', date: '2 days ago', author: 'John', changes: 'Initial report' },
      ],
    },
    {
      id: 'doc-5',
      name: 'Structural Calculations',
      type: 'pdf',
      version: 'v1.0',
      lastModified: '3 days ago',
      author: 'Mike',
      size: '4.2 MB',
      status: 'pending',
      thumbnail: 'https://images.unsplash.com/photo-1551837315-94d6e7a21b41',
      thumbnailAlt: 'Calculations',
      folderId: 'proj-1-specs',
      tags: ['Engineering', 'Technical'],
      description: 'Detailed structural calculations including foundation design.',
      versionHistory: [
        { version: 'v1.0', date: '3 days ago', author: 'Mike', changes: 'Initial calculations' },
      ],
    },
  ];

  const filteredDocuments = allDocuments.filter((doc) => {
    if (selectedFolderId === 'root') return true;
    return doc.folderId === selectedFolderId || doc.folderId.startsWith(selectedFolderId);
  });

  const handleDocumentSelect = (documentId: string) => {
    setSelectedDocuments((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(documentId)) newSet.delete(documentId);
      else newSet.add(documentId);
      return newSet;
    });
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedDocuments(new Set(filteredDocuments.map((d) => d.id)));
    } else {
      setSelectedDocuments(new Set());
    }
  };

  const handleDocumentClick = (documentId: string) => {
    const doc = allDocuments.find((d) => d.id === documentId);
    if (doc) {
      setSelectedDocument(doc);
    }
  };

  if (!isHydrated) {
    return (
      <main className="min-h-screen pt-16 bg-background">
        <div className="flex gap-6 max-w-7xl mx-auto px-6 py-8">
          <div className="lg:w-64 hidden lg:block">
            <div className="animate-pulse h-96 bg-muted rounded"></div>
          </div>
          <div className="flex-1">
            <div className="animate-pulse space-y-4">
              <div className="h-10 bg-muted rounded"></div>
              <div className="h-64 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-16 bg-background">
      <div className="flex gap-6 max-w-7xl mx-auto px-6 py-8">
        {/* Mobile Folder Toggle */}
        <div className="lg:hidden mb-4">
          <button
            onClick={() => setIsMobileFolderOpen(!isMobileFolderOpen)}
            className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted"
          >
            <AppIcon name="FolderIcon" size={16} />
            <span>Folders</span>
          </button>
        </div>

        {/* Left Sidebar - Folder Tree */}
        <div className="hidden lg:block lg:w-64 flex-shrink-0">
          <FolderTree
            folders={folders}
            selectedFolderId={selectedFolderId}
            onFolderSelect={setSelectedFolderId}
          />
        </div>

        {/* Mobile Folder Overlay */}
        {isMobileFolderOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/20 z-30 lg:hidden"
              onClick={() => setIsMobileFolderOpen(false)}
            ></div>
            <div className="fixed left-0 top-32 bottom-0 w-64 bg-card border-r border-border z-40 lg:hidden">
              <FolderTree
                folders={folders}
                selectedFolderId={selectedFolderId}
                onFolderSelect={(id) => {
                  setSelectedFolderId(id);
                  setIsMobileFolderOpen(false);
                }}
                isOpen={true}
                onToggle={() => setIsMobileFolderOpen(false)}
              />
            </div>
          </>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <div className="space-y-4">
            {/* Toolbar */}
            <DocumentToolbar
              selectedCount={selectedDocuments.size}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              onUpload={() => setIsUploadModalOpen(true)}
              onDownload={() => console.log('Download', selectedDocuments)}
              onDelete={() => {
                setSelectedDocuments(new Set());
              }}
            />

            {/* Document Table */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <DocumentTable
                documents={filteredDocuments}
                selectedDocuments={selectedDocuments}
                onDocumentSelect={handleDocumentSelect}
                onDocumentClick={handleDocumentClick}
                onSelectAll={handleSelectAll}
              />
            </div>
          </div>
        </div>

        {/* Right Panel - Document Preview (Desktop) */}
        <div className="hidden lg:block lg:w-80 flex-shrink-0">
          <DocumentPreviewPanel
            document={selectedDocument}
            onClose={() => setSelectedDocument(null)}
          />
        </div>
      </div>

      {/* Mobile Document Preview (Bottom Sheet) */}
      {selectedDocument && (
        <DocumentPreviewPanel
          document={selectedDocument}
          onClose={() => setSelectedDocument(null)}
        />
      )}

      {/* Upload Modal */}
      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={() => {
          // Optionally refresh documents list
        }}
      />
    </main>
  );
}
