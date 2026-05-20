'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import QuickStatsCard from './QuickStatsCard';
import ProjectCard from './ProjectCard';
import RecentDocumentCard from './RecentDocumentCard';
import PendingReviewCard from './PendingReviewCard';
import QuickUploadZone from './QuickUploadZone';
import ActivityFeedItem from './ActivityFeedItem';
import SearchBar from './SearchBar';

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  alt: string;
  role: string;
}

interface Project {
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

export default function EngineerDashboardInteractive() {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const projects: Project[] = [
    {
      id: 'proj-1',
      name: 'Bridge Construction 2024',
      description: 'New bridge over the river',
      documentCount: 47,
      progress: 75,
      status: 'active',
      lastUpdated: '2 days ago',
      teamMembers: [
        { id: '1', name: 'Sarah', avatar: 'S', alt: 'S', role: 'Lead Engineer' },
        { id: '2', name: 'Mike', avatar: 'M', alt: 'M', role: 'Structural' },
        { id: '3', name: 'Emma', avatar: 'E', alt: 'E', role: 'QA' },
        { id: '4', name: 'John', avatar: 'J', alt: 'J', role: 'Safety' },
      ],
      priority: 'high',
      unreadUpdates: 3,
    },
    {
      id: 'proj-2',
      name: 'Highway Expansion Phase 2',
      description: 'Expanding existing highway',
      documentCount: 62,
      progress: 45,
      status: 'active',
      lastUpdated: '1 week ago',
      teamMembers: [
        { id: '1', name: 'Alex', avatar: 'A', alt: 'A', role: 'Project Manager' },
        { id: '2', name: 'Lisa', avatar: 'L', alt: 'L', role: 'Civil Engineer' },
      ],
      priority: 'medium',
      unreadUpdates: 0,
    },
    {
      id: 'proj-3',
      name: 'Water Treatment Facility',
      description: 'New water treatment plant',
      documentCount: 38,
      progress: 60,
      status: 'review',
      lastUpdated: '3 days ago',
      teamMembers: [
        { id: '1', name: 'David', avatar: 'D', alt: 'D', role: 'Lead Engineer' },
        { id: '2', name: 'Rachel', avatar: 'R', alt: 'R', role: 'Environmental' },
      ],
      priority: 'high',
      unreadUpdates: 1,
    },
    {
      id: 'proj-4',
      name: 'Downtown Renovation',
      description: 'Urban development project',
      documentCount: 51,
      progress: 30,
      status: 'active',
      lastUpdated: '5 days ago',
      teamMembers: [
        { id: '1', name: 'Tom', avatar: 'T', alt: 'T', role: 'Architect' },
        { id: '2', name: 'Jessica', avatar: 'J', alt: 'J', role: 'Urban Planner' },
        { id: '3', name: 'Mark', avatar: 'M', alt: 'M', role: 'Construction' },
      ],
      priority: 'low',
      unreadUpdates: 2,
    },
  ];

  const recentDocuments = [
    {
      id: 'doc-1',
      name: 'Bridge Design v2.0',
      project: 'Bridge Construction 2024',
      lastModified: '2 hours ago',
      author: 'Sarah',
      status: 'approved' as const,
    },
    {
      id: 'doc-2',
      name: 'Traffic Analysis Report',
      project: 'Highway Expansion Phase 2',
      lastModified: '5 hours ago',
      author: 'Alex',
      status: 'pending' as const,
    },
    {
      id: 'doc-3',
      name: 'Environmental Assessment',
      project: 'Water Treatment Facility',
      lastModified: '1 day ago',
      author: 'Rachel',
      status: 'draft' as const,
    },
  ];

  const pendingReviews = [
    {
      id: 'rev-1',
      documentName: 'Structural Calculations',
      submittedBy: 'Mike Johnson',
      submittedDate: '2 days ago',
      priority: 'high' as const,
    },
    {
      id: 'rev-2',
      documentName: 'Safety Compliance Report',
      submittedBy: 'John Smith',
      submittedDate: '3 days ago',
      priority: 'high' as const,
    },
    {
      id: 'rev-3',
      documentName: 'Budget Forecast',
      submittedBy: 'Lisa Chen',
      submittedDate: '5 days ago',
      priority: 'medium' as const,
    },
  ];

  const activities = [
    {
      id: 'act-1',
      type: 'upload' as const,
      title: 'New document uploaded',
      description: 'Bridge Design v2.0 uploaded to Bridge Construction 2024',
      timestamp: '2 hours ago',
      userName: 'Sarah',
    },
    {
      id: 'act-2',
      type: 'comment' as const,
      title: 'Comment added',
      description: 'New comment on Traffic Analysis Report',
      timestamp: '5 hours ago',
      userName: 'Mike',
    },
    {
      id: 'act-3',
      type: 'approval' as const,
      title: 'Document approved',
      description: 'Environmental Assessment approved',
      timestamp: '1 day ago',
      userName: 'Manager',
    },
    {
      id: 'act-4',
      type: 'update' as const,
      title: 'Document updated',
      description: 'Structural Calculations updated',
      timestamp: '2 days ago',
      userName: 'Emma',
    },
  ];

  const handleSearch = (query: string) => {
    router.push(`/search-results?q=${encodeURIComponent(query)}`);
  };

  const handleAdvancedSearch = () => {
    router.push('/search-results');
  };

  const handleUploadClick = () => {
    router.push('/upload-documents');
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen pt-16 bg-background">
        <div className="max-w-[1600px] mx-auto px-6 py-8">
          {/* Skeleton */}
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="grid lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen pt-16 bg-background">
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-8">Engineer Dashboard</h1>

        {/* Quick Stats */}
        <div className="grid lg:grid-cols-4 gap-4 mb-8">
          <QuickStatsCard
            title="Active Projects"
            value="12"
            trend={2}
            icon="FolderOpenIcon"
            color="primary"
          />
          <QuickStatsCard
            title="Documents Uploaded"
            value="247"
            trend={18}
            icon="DocumentIcon"
            color="accent"
          />
          <QuickStatsCard
            title="Pending Reviews"
            value="8"
            trend={-3}
            icon="DocumentCheckIcon"
            color="warning"
          />
          <QuickStatsCard
            title="Team Members"
            value="34"
            trend={5}
            icon="UserGroupIcon"
            color="success"
          />
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar
            onSearch={handleSearch}
            onAdvancedSearch={handleAdvancedSearch}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid xl:grid-cols-3 gap-8">
          {/* Left & Center Column */}
          <div className="xl:col-span-2 space-y-8">
            {/* Projects */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Active Projects</h2>
              <div className="grid lg:grid-cols-2 gap-4">
                {projects.slice(0, 4).map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
              </div>
            </section>

            {/* Quick Upload */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Quick Upload</h2>
              <QuickUploadZone onUploadClick={handleUploadClick} />
            </section>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* Recent Documents */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Recent Documents</h2>
              <div className="space-y-3">
                {recentDocuments.map((doc) => (
                  <RecentDocumentCard key={doc.id} {...doc} />
                ))}
              </div>
            </section>

            {/* Pending Reviews */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Pending Reviews</h2>
              <div className="space-y-3">
                {pendingReviews.map((review) => (
                  <PendingReviewCard key={review.id} {...review} />
                ))}
              </div>
            </section>

            {/* Activity Feed */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
              <div className="bg-card border border-border rounded-lg p-4 space-y-4">
                {activities.map((activity) => (
                  <ActivityFeedItem key={activity.id} {...activity} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
