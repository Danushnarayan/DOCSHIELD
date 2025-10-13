import ResultsView from '../ResultsView';

const mockResult = {
  status: 'verified',
  documentType: 'Aadhar Card',
  confidence: 92,
  extractedData: {
    name: 'John Doe',
    documentNumber: '1234 5678 9012',
    dateOfBirth: '01/01/1990',
  },
  validationRules: [
    { name: 'Format Validation', passed: true },
    { name: 'Checksum Verification', passed: true },
    { name: 'Date Format Check', passed: true },
  ],
  forgeryProbability: 8,
  mlFindings: [
    'Document structure matches expected pattern',
    'Font consistency verified',
    'No tampering detected in security features',
  ],
};

export default function ResultsViewExample() {
  return (
    <div className="p-6">
      <ResultsView result={mockResult} onNewScan={() => console.log('New scan')} />
    </div>
  );
}
