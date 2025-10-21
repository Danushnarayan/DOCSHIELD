import { useState } from 'react';
import Header from '@/components/Header';
import DocumentUpload from '@/components/DocumentUpload';
import ProcessingView from '@/components/ProcessingView';
import ResultsView from '@/components/ResultsView';

export default function UploadPage() {
  const [stage, setStage] = useState('upload');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null); // For handling API errors

  // This function now sends the file to your backend
  const handleUpload = async (type, file) => {
    setStage('processing'); // Show the loading/processing screen
    setError(null); // Clear previous errors

    const formData = new FormData();
    formData.append('file', file);

    try {
      // Fetch data from your Express backend's API endpoint
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`);
      }

      const data = await response.json();
      setResult(data); // Store the real result from the backend
      setStage('results'); // Switch to the results view
    } catch (err) {
      console.error('Failed to upload and process document:', err);
      setError('Sorry, something went wrong. Please try again.');
      setStage('upload'); // Go back to the upload screen on error
    }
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

        {/* The ProcessingView now acts as a loading indicator while we wait for the API */}
        {stage === 'processing' && <ProcessingView />}

        {stage === 'results' && result && (
          <ResultsView result={result} onNewScan={handleNewScan} />
        )}

        {/* Display an error message if the API call fails */}
        {error && stage === 'upload' && (
           <p className="text-center text-red-500 mt-4 font-semibold">{error}</p>
        )}
      </main>
    </div>
  );
}