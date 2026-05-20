'use client';

import { useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  children?: Folder[];
  documentCount: number;
}

interface FolderTreeProps {
  folders: Folder[];
  selectedFolderId: string;
  onFolderSelect: (folderId: string) => void;
  isOpen?: boolean;
  onToggle?: () => void;
}

export default function FolderTree({
  folders,
  selectedFolderId,
  onFolderSelect,
  isOpen = true,
  onToggle,
}: FolderTreeProps) {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['root']));

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  };

  const FolderTreeItem = ({ folder }: { folder: Folder }) => {
    const isExpanded = expandedFolders.has(folder.id);
    const hasChildren = folder.children && folder.children.length > 0;

    return (
      <div key={folder.id}>
        <button
          onClick={() => {
            if (hasChildren) toggleFolder(folder.id);
            onFolderSelect(folder.id);
          }}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm transition-colors ${
            selectedFolderId === folder.id
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-muted'
          }`}
        >
          {hasChildren ? (
            <AppIcon
              name={isExpanded ? 'ChevronDownIcon' : 'ChevronRightIcon'}
              size={16}
            />
          ) : (
            <div className="w-4"></div>
          )}
          <AppIcon
            name={hasChildren ? 'FolderIcon' : 'FolderOpenIcon'}
            size={16}
          />
          <span className="flex-1 truncate">{folder.name}</span>
          <span className="text-xs opacity-75">{folder.documentCount}</span>
        </button>

        {hasChildren && isExpanded && (
          <div className="ml-2 border-l border-border">
            {folder.children!.map((child) => (
              <FolderTreeItem key={child.id} folder={child} />
            ))}
          </div>
        )}
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div className="bg-card border border-border rounded-lg p-4 h-fit">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-sm">Folders</h3>
        {onToggle && (
          <button onClick={onToggle} className="lg:hidden">
            <AppIcon name="XMarkIcon" size={16} />
          </button>
        )}
      </div>
      <div className="space-y-1">
        {folders.map((folder) => (
          <FolderTreeItem key={folder.id} folder={folder} />
        ))}
      </div>
    </div>
  );
}
