import HistoryTable from '../HistoryTable';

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
];

export default function HistoryTableExample() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <HistoryTable documents={mockDocuments} />
    </div>
  );
}
