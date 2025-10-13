import DocumentUpload from '../DocumentUpload';

export default function DocumentUploadExample() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <DocumentUpload onUpload={(type, file) => console.log('Upload:', type, file)} />
    </div>
  );
}
