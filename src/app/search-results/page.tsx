import Header from '@/components/common/Header';
import ProjectContextNav from '@/components/common/ProjectContextNav';
import SearchResultsInteractive from './components/SearchResultsInteractive';

export default function SearchResultsPage() {
  return (
    <>
      <Header userRole="engineer" userName="John Smith" />
      <ProjectContextNav
        breadcrumbs={[
          { label: 'Dashboard', path: '/engineer-dashboard' },
          { label: 'Search Results' },
        ]}
      />
      <SearchResultsInteractive />
    </>
  );
}
