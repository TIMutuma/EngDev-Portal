'use client';

import Link from 'next/link';
import AppIcon from '@/components/ui/AppIcon';

interface RelatedDoc {
  id: string;
  name: string;
  type: string;
  author: string;
  lastModified: string;
  project: string;
}

interface RelatedDocumentsProps {
  documents: RelatedDoc[];
}

export default function RelatedDocuments({ documents }: RelatedDocumentsProps) {
  const getFileIcon = (type: string) => {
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
    return iconMap[type.toLowerCase()] || 'DocumentIcon';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-semibold mb-4">Related Documents</h3>
      <div className="space-y-2">
        {documents.map((doc) => (
          <Link
            key={doc.id}
            href={`/document-details?id=${doc.id}`}
            className="block p-3 border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <div className="flex items-start gap-2 mb-1">
              <AppIcon name={getFileIcon(doc.type)} size={14} className="flex-shrink-0 mt-1" />
              <p className="text-sm font-medium truncate flex-1">{doc.name}</p>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground ml-6">
              <span>{doc.author}</span>
              <span>{doc.lastModified}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
