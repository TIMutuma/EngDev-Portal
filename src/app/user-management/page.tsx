import Header from '@/components/common/Header';
import ProjectContextNav from '@/components/common/ProjectContextNav';
import UserManagementInteractive from './components/UserManagementInteractive';

export default function UserManagementPage() {
  return (
    <>
      <Header userRole="admin" userName="Admin User" />
      <ProjectContextNav
        breadcrumbs={[
          { label: 'Dashboard', path: '/engineer-dashboard' },
          { label: 'User Management' },
        ]}
      />
      <UserManagementInteractive />
    </>
  );
}
