'use client';

import { useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface MetadataPanelProps {
  onCategoryChange: (category: string) => void;
  onVersionChange: (version: string) => void;
  onTagsChange: (tags: string[]) => void;
  category: string;
  version: string;
  tags: string[];
}

export default function MetadataPanel({
  onCategoryChange,
  onVersionChange,
  onTagsChange,
  category,
  version,
  tags,
}: MetadataPanelProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [tagInput, setTagInput] = useState('');

  const categories = [
    'Technical Documentation',
    'Design Plans',
    'Safety Reports',
    'Budget Reports',
    'Meeting Minutes',
    'Quality Assurance',
    'Compliance Documents',
    'Other',
  ];

  const suggestedTags = ['Engineering', 'Design', 'Technical', 'Q4 2025', 'Urgent'];

  const handleAddTag = (tag: string) => {
    const trimmed = tag.trim();
    if (trimmed && !tags.includes(trimmed)) {
      onTagsChange([...tags, trimmed]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (index: number) => {
    onTagsChange(tags.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      {/* Category */}
      <div>
        <label className="block text-sm font-medium mb-2">Category</label>
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full px-4 py-2 border border-border rounded-lg text-left hover:bg-muted transition-colors flex items-center justify-between"
          >
            <span>{category || 'Select category'}</span>
            <AppIcon
              name="ChevronDownIcon"
              size={16}
              className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 border border-border rounded-lg bg-card shadow-elevation-3 z-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    onCategoryChange(cat);
                    setIsDropdownOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg flex items-center justify-between"
                >
                  <span>{cat}</span>
                  {category === cat && (
                    <AppIcon name="CheckIcon" size={16} />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Version */}
      <div>
        <label className="block text-sm font-medium mb-2">Version</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={version}
            onChange={(e) => onVersionChange(e.target.value)}
            placeholder="e.g., v1.0, v2.1"
            className="flex-1 px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            onClick={() => onVersionChange(`v${new Date().toISOString().split('T')[0]}`)}
            className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors text-sm font-medium"
          >
            Auto
          </button>
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium mb-2">Tags</label>
        
        {/* Tag Input */}
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddTag(tagInput);
              }
            }}
            placeholder="Type and press Enter"
            className="flex-1 px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            onClick={() => handleAddTag(tagInput)}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-sm"
          >
            Add
          </button>
        </div>

        {/* Selected Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm flex items-center gap-2"
            >
              {tag}
              <button
                onClick={() => handleRemoveTag(index)}
                className="hover:opacity-70 transition-opacity"
              >
                <AppIcon name="XMarkIcon" size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Suggested Tags */}
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">Suggested tags:</p>
          <div className="flex flex-wrap gap-2">
            {suggestedTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleAddTag(tag)}
                className="bg-muted hover:bg-muted/80 px-3 py-1 rounded-full text-xs transition-colors"
              >
                + {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
