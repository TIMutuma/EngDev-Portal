'use client';

import { useRef, useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface QuickUploadZoneProps {
  onUploadClick: () => void;
}

export default function QuickUploadZone({ onUploadClick }: QuickUploadZoneProps) {
  const dragCounter = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current = 0;
    setIsDragging(false);
    onUploadClick();
  };

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={onUploadClick}
      className={`bg-card border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
        isDragging
          ? 'border-primary bg-primary/5 scale-[1.02]'
          : 'border-border hover:border-primary'
      }`}
    >
      <div className={`flex justify-center mb-4 transition-transform ${isDragging ? 'scale-110' : ''}`}>
        <div className="bg-primary/10 text-primary p-3 rounded-lg">
          <AppIcon name="ArrowUpTrayIcon" size={24} />
        </div>
      </div>
      <h3 className="font-semibold mb-1">Upload Documents</h3>
      <p className="text-sm text-muted-foreground">
        Drag and drop files or click to browse
      </p>
    </div>
  );
}
