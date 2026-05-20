import Header from '@/components/common/Header';
import ProjectContextNav from '@/components/common/ProjectContextNav';
import DocumentDetailsInteractive from './components/DocumentDetailsInteractive';

export default function DocumentDetailsPage() {
  return (
    <>
      <Header userRole="engineer" userName="Alex Thompson" />
      <ProjectContextNav
        breadcrumbs={[
          { label: 'Dashboard', path: '/engineer-dashboard' },
          { label: 'Projects', path: '/project-documents' },
          { label: 'Bridge Construction 2024', path: '/project-documents' },
          { label: 'Bridge Design v2.0' },
        ]}
      />
      <DocumentDetailsInteractive />
    </>
  );
}
