'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import SearchBar from './SearchBar';
import SearchFilters from './SearchFilters';
import SearchResultCard from './SearchResultCard';
import SavedSearches from './SavedSearches';
import BulkActions from './BulkActions';
import AppIcon from '@/components/ui/AppIcon';

interface SearchResult {
  id: string;
  title: string;
  project: string;
  fileType: string;
  modifiedDate: string;
  relevanceScore: number;
  snippet: string;
  author: string;
  tags: string[];
  fileSize: string;
  projectPath: string;
}

interface FilterState {
  documentTypes: string[];
  tags: string[];
  dateRange: 'any' | '7days' | '30days' | '90days';
}

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get('q') || '';

  const [isHydrated, setIsHydrated] = useState(false);
  const [searchQuery, setSearchQuery] = useState(queryParam || 'structural analysis');
  const [sortBy, setSortBy] = useState<'relevance' | 'date' | 'project'>('relevance');
  const [selectedResults, setSelectedResults] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockResults: SearchResult[] = [
    {
      id: 'doc-1',
      title: 'Bridge Design v2.0',
      project: 'Bridge Construction 2024',
      fileType: 'PDF',
      modifiedDate: '2 hours ago',
      relevanceScore: 0.98,
      snippet: 'Comprehensive structural design documentation with detailed load calculations and stress analysis...',
      author: 'Sarah Mitchell',
      tags: ['Engineering', 'Design', 'Technical'],
      fileSize: '2.4 MB',
      projectPath: 'Bridge Construction > Design',
    },
    {
      id: 'doc-2',
      title: 'Traffic Analysis Report',
      project: 'Highway Expansion Phase 2',
      fileType: 'XLSX',
      modifiedDate: '5 hours ago',
      relevanceScore: 0.85,
      snippet: 'Detailed traffic flow analysis with peak hour modeling and impact assessment for the expansion project...',
      author: 'Alex Thompson',
      tags: ['Analysis', 'Traffic', 'Q4 2025'],
      fileSize: '1.2 MB',
      projectPath: 'Highway > Analysis',
    },
    {
      id: 'doc-3',
      title: 'Environmental Assessment',
      project: 'Water Treatment Facility',
      fileType: 'PDF',
      modifiedDate: '1 day ago',
      relevanceScore: 0.76,
      snippet: 'Environmental impact assessment including water quality analysis, ecological surveys, and mitigation strategies...',
      author: 'Rachel Green',
      tags: ['Environmental', 'Safety', 'Approved'],
      fileSize: '3.1 MB',
      projectPath: 'Water Treatment > Environmental',
    },
    {
      id: 'doc-4',
      title: 'Safety Compliance Report',
      project: 'Downtown Renovation',
      fileType: 'DOC',
      modifiedDate: '2 days ago',
      relevanceScore: 0.72,
      snippet: 'Comprehensive safety compliance documentation with OSHA regulations checklist and worker safety protocols...',
      author: 'John Smith',
      tags: ['Safety', 'Compliance', 'Q4 2025'],
      fileSize: '0.8 MB',
      projectPath: 'Downtown > Safety',
    },
    {
      id: 'doc-5',
      title: 'Structural Calculations',
      project: 'Bridge Construction 2024',
      fileType: 'PDF',
      modifiedDate: '3 days ago',
      relevanceScore: 0.68,
      snippet: 'Detailed structural calculations including foundation design, material specifications, and load testing results...',
      author: 'Mike Johnson',
      tags: ['Engineering', 'Technical'],
      fileSize: '4.2 MB',
      projectPath: 'Bridge Construction > Specifications',
    },
    {
      id: 'doc-6',
      title: 'Budget Forecast Q4',
      project: 'Highway Expansion Phase 2',
      fileType: 'XLSX',
      modifiedDate: '5 days ago',
      relevanceScore: 0.65,
      snippet: 'Financial projection and budget forecast for Q4 with cost breakdowns and resource allocation...',
      author: 'Lisa Chen',
      tags: ['Finance', 'Planning'],
      fileSize: '1.5 MB',
      projectPath: 'Highway > Finance',
    },
    {
      id: 'doc-7',
      title: 'Site Survey Report',
      project: 'Water Treatment Facility',
      fileType: 'PDF',
      modifiedDate: '1 week ago',
      relevanceScore: 0.58,
      snippet: 'Comprehensive site survey with geological analysis, soil composition tests, and topographic mapping...',
      author: 'Emma Taylor',
      tags: ['Survey', 'Technical'],
      fileSize: '5.8 MB',
      projectPath: 'Water Treatment > Surveys',
    },
    {
      id: 'doc-8',
      title: 'Construction Schedule',
      project: 'Downtown Renovation',
      fileType: 'XLSX',
      modifiedDate: '1 week ago',
      relevanceScore: 0.52,
      snippet: 'Detailed project timeline with milestones, phase schedules, and dependency tracking for the renovation...',
      author: 'Tom Harrison',
      tags: ['Planning', 'Schedule'],
      fileSize: '0.6 MB',
      projectPath: 'Downtown > Planning',
    },
    {
      id: 'doc-9',
      title: 'Quality Assurance Report',
      project: 'Bridge Construction 2024',
      fileType: 'PDF',
      modifiedDate: '2 weeks ago',
      relevanceScore: 0.45,
      snippet: 'QA compliance documentation with testing results, material certifications, and quality metrics...',
      author: 'David Park',
      tags: ['QA', 'Compliance'],
      fileSize: '2.3 MB',
      projectPath: 'Bridge Construction > QA',
    },
    {
      id: 'doc-10',
      title: 'Regulatory Approval Letter',
      project: 'Water Treatment Facility',
      fileType: 'PDF',
      modifiedDate: '2 weeks ago',
      relevanceScore: 0.38,
      snippet: 'Official approval letter from regulatory agencies with conditions and compliance requirements...',
      author: 'Jessica Brown',
      tags: ['Approval', 'Regulatory'],
      fileSize: '0.4 MB',
      projectPath: 'Water Treatment > Approvals',
    },
  ];

  useEffect(() => {
    let results = mockResults.filter(
      (r) =>
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.snippet.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortBy === 'date') {
      results = results.sort((a, b) =>
        new Date(b.modifiedDate).getTime() - new Date(a.modifiedDate).getTime()
      );
    } else if (sortBy === 'project') {
      results = results.sort((a, b) => a.project.localeCompare(b.project));
    }

    setFilteredResults(results);
    setCurrentPage(1);
    setSelectedResults([]);
  }, [searchQuery, sortBy]);

  const handleFilterChange = (filters: FilterState) => {
    let results = mockResults;

    if (filters.documentTypes.length > 0) {
      results = results.filter((r) => filters.documentTypes.includes(r.fileType));
    }

    if (filters.tags.length > 0) {
      results = results.filter((r) =>
        r.tags.some((tag) => filters.tags.includes(tag))
      );
    }

    setFilteredResults(results);
    setCurrentPage(1);
  };

  const handleSelectResult = (id: string) => {
    setSelectedResults((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleDownload = () => {
    console.log('Downloading', selectedResults);
  };

  const resultsPerPage = 10;
  const totalPages = Math.ceil(filteredResults.length / resultsPerPage);
  const startIndex = (currentPage - 1) * resultsPerPage;
  const paginatedResults = filteredResults.slice(
    startIndex,
    startIndex + resultsPerPage
  );

  if (!isHydrated) {
    return (
      <main className="min-h-screen pt-16 bg-background">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-10 bg-muted rounded w-1/3"></div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-16 bg-background pb-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <SearchBar
          initialQuery={searchQuery}
          onSearch={setSearchQuery}
        />

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="space-y-4">
            <SavedSearches onLoadSearch={setSearchQuery} />
            <SearchFilters onFilterChange={handleFilterChange} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Sort Controls */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
              <span className="text-sm text-muted-foreground">
                {filteredResults.length} results for "{searchQuery}"
              </span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-1 border border-border rounded-lg bg-card text-foreground text-sm"
                >
                  <option value="relevance">Relevance</option>
                  <option value="date">Date</option>
                  <option value="project">Project</option>
                </select>
              </div>
            </div>

            {/* Results */}
            {paginatedResults.length === 0 ? (
              <div className="text-center py-12">
                <AppIcon
                  name="MagnifyingGlassIcon"
                  size={48}
                  className="mx-auto mb-4 opacity-50 text-muted-foreground"
                />
                <p className="font-medium mb-2">No results found</p>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search terms or filters
                </p>
              </div>
            ) : (
              <div className="space-y-3 mb-6">
                {paginatedResults.map((result) => (
                  <SearchResultCard
                    key={result.id}
                    {...result}
                    selected={selectedResults.includes(result.id)}
                    onSelect={handleSelectResult}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border border-border rounded disabled:opacity-50"
                >
                  <AppIcon name="ChevronLeftIcon" size={16} />
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1 border rounded ${
                      currentPage === i + 1
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border hover:bg-muted'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border border-border rounded disabled:opacity-50"
                >
                  <AppIcon name="ChevronRightIcon" size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <BulkActions
        selectedCount={selectedResults.length}
        onDownload={handleDownload}
        onShare={() => console.log('Sharing', selectedResults)}
      />
    </main>
  );
}

export default function SearchResultsInteractive() {
  return (
    <Suspense fallback={
      <main className="min-h-screen pt-16 bg-background">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-10 bg-muted rounded w-1/3"></div>
            <div className="h-64 bg-muted rounded"></div>
          </div>
        </div>
      </main>
    }>
      <SearchResultsContent />
    </Suspense>
  );
}
