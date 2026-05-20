import Header from '@/components/common/Header';
import EngineerDashboardInteractive from './components/EngineerDashboardInteractive';

export default function EngineerDashboardPage() {
  return (
    <>
      <Header userRole="engineer" userName="John Smith" />
      <EngineerDashboardInteractive />
    </>
  );
}
