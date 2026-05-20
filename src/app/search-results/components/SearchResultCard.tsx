'use client';

import Link from 'next/link';
import AppIcon from '@/components/ui/AppIcon';

interface SearchResultCardProps {
  id: string;
  title: string;
  project: string;
  fileType: string;
  modifiedDate: string;
  relevanceScore: number;
  snippet: string;
  author: string;
  tags: string[];
  fileSize: string;
  projectPath: string;
  selected?: boolean;
  onSelect?: (id: string) => void;
}

export default function SearchResultCard({
  id,
  title,
  project,
  fileType,
  modifiedDate,
  relevanceScore,
  snippet,
  author,
  tags,
  fileSize,
  projectPath,
  selected = false,
  onSelect,
}: SearchResultCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-elevation-2 transition-shadow">
      <div className="flex gap-4">
        {/* Checkbox */}
        {onSelect && (
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onSelect(id)}
            className="w-5 h-5 rounded border-border mt-1 flex-shrink-0"
          />
        )}

        {/* Content */}
        <Link href={`/document-details?id=${id}`} className="flex-1 min-w-0">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-semibold text-sm hover:text-accent transition-colors truncate">
                {title}
              </h3>
              <div className="flex-shrink-0 text-right">
                <div className="text-xs font-medium text-accent">
                  {Math.round(relevanceScore * 100)}% match
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
              {snippet}
            </p>

            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2 flex-wrap">
              <span>{project}</span>
              <span>•</span>
              <span>{fileType}</span>
              <span>•</span>
              <span>{fileSize}</span>
              <span>•</span>
              <span>{modifiedDate}</span>
            </div>

            {/* Tags */}
            <div className="flex gap-1 flex-wrap mb-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-xs text-muted-foreground">By {author}</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
