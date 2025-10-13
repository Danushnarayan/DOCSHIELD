import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, CreditCard, Passport, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const DOCUMENT_TYPES = [
  { id: 'aadhar', name: 'Aadhar Card', icon: CreditCard },
  { id: 'pan', name: 'PAN Card', icon: FileText },
  { id: 'passport', name: 'Passport', icon: Passport },
];

export default function DocumentUpload({ onUpload }) {
  const [selectedType, setSelectedType] = useState('aadhar');
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith('image/')) {
      setFile(droppedFile);
    }
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = () => {
    if (file && onUpload) {
      console.log('Uploading:', { type: selectedType, file });
      onUpload(selectedType, file);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2">Select Document Type</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {DOCUMENT_TYPES.map((type) => {
            const Icon = type.icon;
            return (
              <Card
                key={type.id}
                className={`p-4 cursor-pointer hover-elevate transition-all ${
                  selectedType === type.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedType(type.id)}
                data-testid={`card-document-${type.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium">{type.name}</span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Upload Document</h2>
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging ? 'border-primary bg-primary/5' : 'border-border'
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          data-testid="dropzone-upload"
        >
          {file ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3 p-4 bg-accent rounded-md">
                <FileText className="h-8 w-8 text-primary" />
                <div className="flex-1 text-left">
                  <p className="font-medium" data-testid="text-filename">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setFile(null)}
                  data-testid="button-remove-file"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <Button onClick={handleUpload} className="w-full" data-testid="button-analyze">
                Analyze Document
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="text-lg font-medium mb-1">Drop your document here</p>
                <p className="text-sm text-muted-foreground mb-4">
                  or click to browse
                </p>
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileSelect}
                  data-testid="input-file"
                />
                <label htmlFor="file-upload">
                  <Button asChild variant="outline">
                    <span>Choose File</span>
                  </Button>
                </label>
              </div>
              <div className="flex gap-2 justify-center flex-wrap">
                <Badge variant="secondary">JPG</Badge>
                <Badge variant="secondary">PNG</Badge>
                <Badge variant="secondary">PDF</Badge>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
