import Header from '@/components/common/Header';
import ProjectContextNav from '@/components/common/ProjectContextNav';
import ProjectDocumentsInteractive from './components/ProjectDocumentsInteractive';

export default function ProjectDocumentsPage() {
  return (
    <>
      <Header userRole="engineer" userName="John Smith" />
      <ProjectContextNav
        breadcrumbs={[
          { label: 'Dashboard', path: '/engineer-dashboard' },
          { label: 'Projects' },
        ]}
      />
      <ProjectDocumentsInteractive />
    </>
  );
}
