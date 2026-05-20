'use client';

import Link from 'next/link';
import AppIcon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  alt: string;
  role: string;
}

interface ProjectCardProps {
  id: string;
  name: string;
  description: string;
  documentCount: number;
  progress: number;
  status: 'active' | 'review' | 'completed';
  lastUpdated: string;
  teamMembers: TeamMember[];
  priority: 'high' | 'medium' | 'low';
  unreadUpdates: number;
}

export default function ProjectCard({
  id,
  name,
  description,
  documentCount,
  progress,
  status,
  lastUpdated,
  teamMembers,
  priority,
  unreadUpdates,
}: ProjectCardProps) {
  const statusColors = {
    active: 'bg-success/10 text-success',
    review: 'bg-warning/10 text-warning',
    completed: 'bg-primary/10 text-primary',
  };

  const priorityColors = {
    high: 'text-error',
    medium: 'text-warning',
    low: 'text-secondary',
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow h-full flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg">{name}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
        {unreadUpdates > 0 && (
          <div className="bg-error text-error-foreground text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 ml-2">
            {unreadUpdates}
          </div>
        )}
      </div>

      <div className="space-y-3 flex-1">
        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium">Progress</span>
            <span className="text-xs text-muted-foreground">{progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="bg-muted p-2 rounded">
            <p className="text-xs text-muted-foreground">Documents</p>
            <p className="font-semibold">{documentCount}</p>
          </div>
          <div className="bg-muted p-2 rounded">
            <p className="text-xs text-muted-foreground">Updated</p>
            <p className="font-semibold text-xs">{lastUpdated}</p>
          </div>
        </div>

        {/* Status & Priority */}
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2 py-1 rounded ${statusColors[status]}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
          <span className={`text-xs font-medium px-2 py-1 rounded bg-muted ${priorityColors[priority]}`}>
            {priority.charAt(0).toUpperCase() + priority.slice(1)} Priority
          </span>
        </div>

        {/* Team Members */}
        <div className="flex items-center -space-x-2 pt-2">
          {teamMembers.slice(0, 4).map((member) => (
            <div
              key={member.id}
              className="w-8 h-8 rounded-full border-2 border-card bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold"
              title={member.name}
            >
              {member.name.charAt(0)}
            </div>
          ))}
          {teamMembers.length > 4 && (
            <div className="w-8 h-8 rounded-full border-2 border-card bg-muted text-foreground flex items-center justify-center text-xs font-semibold">
              +{teamMembers.length - 4}
            </div>
          )}
        </div>
      </div>

      {/* Action Button */}
      <Link
        href={`/project-documents?project=${id}`}
        className="mt-4 w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity text-center text-sm"
      >
        View Project
      </Link>
    </div>
  );
}
