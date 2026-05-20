'use client';

import { useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onAdvancedSearch: () => void;
}

export default function SearchBar({ onSearch, onAdvancedSearch }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="flex-1 relative">
        <AppIcon
          name="MagnifyingGlassIcon"
          size={18}
          className="absolute left-3 top-3 text-muted-foreground pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search documents, projects..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
      <button
        type="button"
        onClick={onAdvancedSearch}
        className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2 text-sm font-medium"
      >
        <AppIcon name="FunnelIcon" size={16} />
        <span className="hidden sm:inline">Filters</span>
      </button>
      <button
        type="submit"
        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-sm"
      >
        Search
      </button>
    </form>
  );
}
