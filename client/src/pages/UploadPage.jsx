import { useState } from 'react';
import Header from '@/components/Header';
import DocumentUpload from '@/components/DocumentUpload';
import ProcessingView from '@/components/ProcessingView';
import ResultsView from '@/components/ResultsView';

export default function UploadPage() {
  const [stage, setStage] = useState('upload');
  const [result, setResult] = useState(null);

  const handleUpload = (type, file) => {
    setStage('processing');
  };

  const handleProcessingComplete = () => {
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
    setResult(mockResult);
    setStage('results');
  };

  const handleNewScan = () => {
    setStage('upload');
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        {stage === 'upload' && <DocumentUpload onUpload={handleUpload} />}
        {stage === 'processing' && <ProcessingView onComplete={handleProcessingComplete} />}
        {stage === 'results' && result && (
          <ResultsView result={result} onNewScan={handleNewScan} />
        )}
      </main>
    </div>
  );
}
