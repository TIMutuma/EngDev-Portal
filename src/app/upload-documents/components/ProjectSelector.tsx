'use client';

import { useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface SelectOption {
  id: string;
  name: string;
  children?: SelectOption[];
}

interface ProjectSelectorProps {
  onProjectChange: (projectId: string) => void;
  onFolderChange: (folderId: string) => void;
  selectedProject: string;
  selectedFolder: string;
}

export default function ProjectSelector({
  onProjectChange,
  onFolderChange,
  selectedProject,
  selectedFolder,
}: ProjectSelectorProps) {
  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const [isFolderOpen, setIsFolderOpen] = useState(false);

  const projects: SelectOption[] = [
    { id: 'proj-1', name: 'Bridge Construction 2024' },
    { id: 'proj-2', name: 'Highway Expansion Phase 2' },
    { id: 'proj-3', name: 'Water Treatment Facility' },
  ];

  const folders: Record<string, SelectOption[]> = {
    'proj-1': [
      { id: 'proj-1-design', name: 'Design Documents' },
      { id: 'proj-1-specs', name: 'Technical Specifications' },
      { id: 'proj-1-reports', name: 'Progress Reports' },
    ],
    'proj-2': [
      { id: 'proj-2-blueprints', name: 'Blueprints' },
      { id: 'proj-2-surveys', name: 'Site Surveys' },
    ],
    'proj-3': [
      { id: 'proj-3-plans', name: 'Technical Plans' },
      { id: 'proj-3-approvals', name: 'Regulatory Approvals' },
    ],
  };

  const getProjectName = () => {
    return projects.find((p) => p.id === selectedProject)?.name || 'Select project';
  };

  const getFolderName = () => {
    if (!selectedProject) return 'Select folder';
    return (
      folders[selectedProject]?.find((f) => f.id === selectedFolder)?.name ||
      'Select folder'
    );
  };

  const handleProjectSelect = (projectId: string) => {
    onProjectChange(projectId);
    onFolderChange('');
    setIsProjectOpen(false);
  };

  const handleFolderSelect = (folderId: string) => {
    onFolderChange(folderId);
    setIsFolderOpen(false);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Project *</label>
        <div className="relative">
          <button
            onClick={() => setIsProjectOpen(!isProjectOpen)}
            className="w-full px-4 py-2 border border-border rounded-lg text-left hover:bg-muted transition-colors flex items-center justify-between"
          >
            <span>{getProjectName()}</span>
            <AppIcon
              name="ChevronDownIcon"
              size={16}
              className={`transition-transform ${isProjectOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isProjectOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 border border-border rounded-lg bg-card shadow-elevation-3 z-10">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleProjectSelect(project.id)}
                  className="w-full text-left px-4 py-2 hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg flex items-center justify-between"
                >
                  <span>{project.name}</span>
                  {selectedProject === project.id && (
                    <AppIcon name="CheckIcon" size={16} />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Destination Folder *</label>
        <div className="relative">
          <button
            onClick={() => setIsFolderOpen(!isFolderOpen)}
            disabled={!selectedProject}
            className="w-full px-4 py-2 border border-border rounded-lg text-left hover:bg-muted transition-colors flex items-center justify-between disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{getFolderName()}</span>
            <AppIcon
              name="ChevronDownIcon"
              size={16}
              className={`transition-transform ${isFolderOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isFolderOpen && selectedProject && (
            <div className="absolute top-full left-0 right-0 mt-2 border border-border rounded-lg bg-card shadow-elevation-3 z-10">
              {folders[selectedProject]?.map((folder) => (
                <button
                  key={folder.id}
                  onClick={() => handleFolderSelect(folder.id)}
                  className="w-full text-left px-4 py-2 hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg flex items-center justify-between"
                >
                  <span>{folder.name}</span>
                  {selectedFolder === folder.id && (
                    <AppIcon name="CheckIcon" size={16} />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
