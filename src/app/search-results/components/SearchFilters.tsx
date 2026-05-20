'use client';

import { useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface SearchFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

interface FilterState {
  documentTypes: string[];
  tags: string[];
  dateRange: 'any' | '7days' | '30days' | '90days';
}

export default function SearchFilters({ onFilterChange }: SearchFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    documentTypes: [],
    tags: [],
    dateRange: 'any',
  });

  const documentTypes = ['PDF', 'DWG', 'DOC', 'XLSX', 'JPG'];
  const availableTags = ['Engineering', 'Design', 'Technical', 'Safety', 'Approved'];

  const handleDocTypeChange = (type: string) => {
    const newTypes = filters.documentTypes.includes(type)
      ? filters.documentTypes.filter((t) => t !== type)
      : [...filters.documentTypes, type];
    const newFilters = { ...filters, documentTypes: newTypes };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleTagChange = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];
    const newFilters = { ...filters, tags: newTags };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleDateRangeChange = (
    range: 'any' | '7days' | '30days' | '90days'
  ) => {
    const newFilters = { ...filters, dateRange: range };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-6">
      {/* Document Types */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Document Type</h3>
        <div className="space-y-2">
          {documentTypes.map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.documentTypes.includes(type)}
                onChange={() => handleDocTypeChange(type)}
                className="w-4 h-4 rounded border-border"
              />
              <span className="text-sm">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Tags</h3>
        <div className="space-y-2">
          {availableTags.map((tag) => (
            <label key={tag} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.tags.includes(tag)}
                onChange={() => handleTagChange(tag)}
                className="w-4 h-4 rounded border-border"
              />
              <span className="text-sm">{tag}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Date Range */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Modified Date</h3>
        <div className="space-y-2">
          {[
            { value: 'any', label: 'Any time' },
            { value: '7days', label: 'Last 7 days' },
            { value: '30days', label: 'Last 30 days' },
            { value: '90days', label: 'Last 90 days' },
          ].map(({ value, label }) => (
            <label
              key={value}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                name="dateRange"
                value={value}
                checked={filters.dateRange === value}
                onChange={() =>
                  handleDateRangeChange(
                    value as 'any' | '7days' | '30days' | '90days'
                  )
                }
                className="w-4 h-4 rounded-full border-border"
              />
              <span className="text-sm">{label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
