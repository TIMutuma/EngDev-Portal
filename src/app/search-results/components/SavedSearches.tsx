'use client';

import AppIcon from '@/components/ui/AppIcon';

interface SavedSearchesProps {
  onLoadSearch: (query: string) => void;
}

export default function SavedSearches({ onLoadSearch }: SavedSearchesProps) {
  const savedSearches = [
    'structural analysis',
    'safety reports Q4',
    'approved documents',
    'latest updates bridge project',
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h3 className="font-semibold text-sm mb-3">Saved Searches</h3>
      <div className="space-y-2">
        {savedSearches.map((search) => (
          <button
            key={search}
            onClick={() => onLoadSearch(search)}
            className="w-full text-left px-3 py-2 rounded hover:bg-muted transition-colors text-sm flex items-center gap-2 group"
          >
            <AppIcon name="MagnifyingGlassIcon" size={14} className="text-muted-foreground" />
            <span className="truncate">{search}</span>
            <AppIcon
              name="ArrowRightIcon"
              size={14}
              className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-auto"
            />
          </button>
        ))}
      </div>
      <button className="w-full text-left px-3 py-2 rounded hover:bg-muted transition-colors text-sm mt-3 text-accent font-medium flex items-center gap-2">
        <AppIcon name="HeartIcon" size={14} />
        Save current search
      </button>
    </div>
  );
}
