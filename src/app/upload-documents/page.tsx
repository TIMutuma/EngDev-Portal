import Header from '@/components/common/Header';
import UploadDocumentsInteractive from './components/UploadDocumentsInteractive';

export default function UploadDocumentsPage() {
  return (
    <>
      <Header userRole="engineer" userName="John Smith" />
      <UploadDocumentsInteractive />
    </>
  );
}
