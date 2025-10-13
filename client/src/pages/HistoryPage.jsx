import Header from '@/components/Header';
import HistoryTable from '@/components/HistoryTable';

const mockDocuments = [
  {
    id: '1',
    fileName: 'aadhar_front.jpg',
    type: 'aadhar',
    status: 'verified',
    confidence: 92,
    date: '2024-01-15',
  },
  {
    id: '2',
    fileName: 'pan_card.png',
    type: 'pan',
    status: 'suspicious',
    confidence: 65,
    date: '2024-01-14',
  },
  {
    id: '3',
    fileName: 'passport_scan.pdf',
    type: 'passport',
    status: 'invalid',
    confidence: 23,
    date: '2024-01-13',
  },
  {
    id: '4',
    fileName: 'aadhar_back.jpg',
    type: 'aadhar',
    status: 'verified',
    confidence: 88,
    date: '2024-01-12',
  },
];

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mb-2">Document History</h1>
          <p className="text-muted-foreground text-lg">
            View and manage your scanned documents
          </p>
        </div>
        <HistoryTable documents={mockDocuments} />
      </main>
    </div>
  );
}
