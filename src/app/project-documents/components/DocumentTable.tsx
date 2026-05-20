'use client';

import Link from 'next/link';
import AppIcon from '@/components/ui/AppIcon';

interface DocumentTableProps {
  documents: any[];
  selectedDocuments: Set<string>;
  onDocumentSelect: (id: string) => void;
  onDocumentClick: (id: string) => void;
  onSelectAll: (checked: boolean) => void;
}

export default function DocumentTable({
  documents,
  selectedDocuments,
  onDocumentSelect,
  onDocumentClick,
  onSelectAll,
}: DocumentTableProps) {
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

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      approved: 'bg-success/10 text-success',
      pending: 'bg-warning/10 text-warning',
      draft: 'bg-muted text-muted-foreground',
      rejected: 'bg-error/10 text-error',
    };
    return colors[status] || colors.draft;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left px-4 py-3 font-semibold">
              <input
                type="checkbox"
                checked={selectedDocuments.size === documents.length && documents.length > 0}
                onChange={(e) => onSelectAll(e.target.checked)}
                className="w-4 h-4 rounded border-border"
              />
            </th>
            <th className="text-left px-4 py-3 font-semibold">Name</th>
            <th className="text-left px-4 py-3 font-semibold">Type</th>
            <th className="text-left px-4 py-3 font-semibold">Status</th>
            <th className="text-left px-4 py-3 font-semibold">Author</th>
            <th className="text-left px-4 py-3 font-semibold">Modified</th>
            <th className="text-left px-4 py-3 font-semibold">Size</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc) => (
            <tr
              key={doc.id}
              className="border-b border-border hover:bg-muted transition-colors"
            >
              <td className="px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectedDocuments.has(doc.id)}
                  onChange={() => onDocumentSelect(doc.id)}
                  className="w-4 h-4 rounded border-border"
                  onClick={(e) => e.stopPropagation()}
                />
              </td>
              <td className="px-4 py-3">
                <Link
                  href={`/document-details?id=${doc.id}`}
                  onClick={() => onDocumentClick(doc.id)}
                  className="flex items-center gap-2 hover:text-accent transition-colors"
                >
                  <AppIcon name={getFileIcon(doc.type)} size={16} />
                  <span className="truncate">{doc.name}</span>
                </Link>
              </td>
              <td className="px-4 py-3 text-muted-foreground">{doc.type}</td>
              <td className="px-4 py-3">
                <span className={`text-xs font-medium px-2 py-1 rounded ${getStatusColor(doc.status)}`}>
                  {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                </span>
              </td>
              <td className="px-4 py-3 text-muted-foreground">{doc.author}</td>
              <td className="px-4 py-3 text-muted-foreground">{doc.lastModified}</td>
              <td className="px-4 py-3 text-muted-foreground">{doc.size}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {documents.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No documents found
        </div>
      )}
    </div>
  );
}
