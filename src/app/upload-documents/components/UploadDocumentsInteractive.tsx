'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import UploadZone from './UploadZone';
import FileUploadItem from './FileUploadItem';
import ProjectSelector from './ProjectSelector';
import MetadataPanel from './MetadataPanel';
import UploadSummary from './UploadSummary';
import AppIcon from '@/components/ui/AppIcon';

interface FileWithStatus {
  id: string;
  file: File;
  validationStatus: 'valid' | 'invalid';
  validationMessage?: string;
  progress: number;
  isUploading: boolean;
}

const ACCEPTED_FORMATS = [
  '.pdf',
  '.dwg',
  '.dxf',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.jpg',
  '.jpeg',
  '.png',
];
const MAX_FILE_SIZE = 50; // MB

export default function UploadDocumentsInteractive() {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [files, setFiles] = useState<FileWithStatus[]>([]);
  const [selectedProject, setSelectedProject] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [category, setCategory] = useState('');
  const [version, setVersion] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const validateFile = (
    file: File
  ): { isValid: boolean; message?: string } => {
    const extension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!ACCEPTED_FORMATS.includes(extension)) {
      return { isValid: false, message: 'Invalid file format' };
    }
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > MAX_FILE_SIZE) {
      return {
        isValid: false,
        message: `File size exceeds ${MAX_FILE_SIZE}MB`,
      };
    }
    return { isValid: true };
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const handleFilesSelected = (newFiles: File[]) => {
    const newFileItems: FileWithStatus[] = newFiles.map((file) => {
      const validation = validateFile(file);
      return {
        id: `${Date.now()}-${Math.random()}`,
        file,
        validationStatus: validation.isValid ? 'valid' : 'invalid',
        validationMessage: validation.message,
        progress: 0,
        isUploading: false,
      };
    });
    setFiles([...files, ...newFileItems]);
  };

  const handleRemoveFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  const getTotalSize = () => {
    const total = files.reduce((sum, f) => sum + f.file.size, 0);
    return formatFileSize(total);
  };

  const validFileCount = files.filter(
    (f) => f.validationStatus === 'valid'
  ).length;
  const invalidFileCount = files.filter(
    (f) => f.validationStatus === 'invalid'
  ).length;

  const simulateUpload = async () => {
    setIsUploading(true);
    const validFiles = files.filter((f) => f.validationStatus === 'valid');

    for (const fileId of validFiles.map((f) => f.id)) {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, isUploading: true, progress: 0 } : f
        )
      );

      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setFiles((prev) =>
          prev.map((f) =>
            f.id === fileId ? { ...f, progress } : f
          )
        );
      }

      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, isUploading: false } : f
        )
      );
    }

    setIsUploading(false);
    setShowSuccess(true);
    setTimeout(() => router.push('/project-documents'), 2000);
  };

  const handleUpload = () => {
    if (!selectedProject || !selectedFolder) {
      alert('Please select a project and destination folder');
      return;
    }
    if (validFileCount === 0) {
      alert('No valid files to upload');
      return;
    }
    simulateUpload();
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen pt-16 bg-background">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-48 bg-muted rounded"></div>
              </div>
              <div className="space-y-4">
                <div className="h-32 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen pt-16 bg-background">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Upload Documents</h1>
          <p className="text-muted-foreground mt-2">
            Upload and organize your project documents
          </p>
        </div>

        {showSuccess && (
          <div className="mb-8 p-4 bg-success/10 text-success rounded-lg flex items-center gap-2">
            <AppIcon name="CheckCircleIcon" size={20} />
            <span className="font-medium">Upload completed successfully!</span>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Upload Zone & Files */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload Zone */}
            <section>
              <h2 className="text-lg font-semibold mb-4">Add Files</h2>
              <UploadZone onFilesSelected={handleFilesSelected} />
            </section>

            {/* File List */}
            {files.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold mb-4">
                  Upload Queue ({files.length})
                </h2>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {files.map((file) => (
                    <FileUploadItem
                      key={file.id}
                      id={file.id}
                      fileName={file.file.name}
                      fileSize={formatFileSize(file.file.size)}
                      validationStatus={file.validationStatus}
                      validationMessage={file.validationMessage}
                      progress={file.progress}
                      isUploading={file.isUploading}
                      onRemove={() => handleRemoveFile(file.id)}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Project Selection */}
            <section className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold mb-4">Destination</h2>
              <ProjectSelector
                selectedProject={selectedProject}
                selectedFolder={selectedFolder}
                onProjectChange={setSelectedProject}
                onFolderChange={setSelectedFolder}
              />
            </section>

            {/* Metadata */}
            <section className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold mb-4">Metadata</h2>
              <MetadataPanel
                category={category}
                version={version}
                tags={tags}
                onCategoryChange={setCategory}
                onVersionChange={setVersion}
                onTagsChange={setTags}
              />
            </section>

            {/* Summary */}
            <UploadSummary
              totalFiles={files.length}
              validFiles={validFileCount}
              invalidFiles={invalidFileCount}
              totalSize={getTotalSize()}
              selectedProject={selectedProject}
              selectedFolder={selectedFolder}
            />

            {/* Upload Button */}
            <button
              onClick={handleUpload}
              disabled={isUploading || validFileCount === 0}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            >
              {isUploading ? 'Uploading...' : 'Upload Documents'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
