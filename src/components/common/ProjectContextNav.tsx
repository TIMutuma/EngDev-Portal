'use client';

import Link from 'next/link';
import AppIcon from '@/components/ui/AppIcon';

interface Breadcrumb {
  label: string;
  path?: string;
}

interface ProjectContextNavProps {
  breadcrumbs: Breadcrumb[];
  projectName?: string;
  currentFolder?: string;
}

export default function ProjectContextNav({
  breadcrumbs,
  projectName,
  currentFolder,
}: ProjectContextNavProps) {
  return (
    <div className="sticky top-16 z-[900] bg-card border-b border-border shadow-elevation-1">
      <div className="px-6 py-3 flex items-center justify-between">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 flex-wrap">
          {breadcrumbs.map((crumb, index) => (
            <div key={index} className="flex items-center gap-2">
              {index > 0 && (
                <AppIcon name="ChevronRightIcon" size={16} className="text-muted-foreground" />
              )}
              {crumb.path ? (
                <Link href={crumb.path} className="text-sm font-medium text-accent hover:underline">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-sm font-medium text-foreground">{crumb.label}</span>
              )}
            </div>
          ))}
        </div>

        {/* Project/Folder context */}
        {(projectName || currentFolder) && (
          <div className="hidden md:flex items-center gap-4 text-sm">
            {projectName && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>Project:</span>
                <span className="font-medium text-foreground">{projectName}</span>
              </div>
            )}
            {currentFolder && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>Folder:</span>
                <span className="font-medium text-foreground">{currentFolder}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
