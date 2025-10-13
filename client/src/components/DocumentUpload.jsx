import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, CreditCard, Plane, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const DOCUMENT_TYPES = [
  { id: 'aadhar', name: 'Aadhar Card', icon: CreditCard },
  { id: 'pan', name: 'PAN Card', icon: FileText },
  { id: 'passport', name: 'Passport', icon: Plane },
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
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-1 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Select Document Type</h2>
        <p className="text-muted-foreground mb-4">Choose the type of document you want to verify</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {DOCUMENT_TYPES.map((type) => {
            const Icon = type.icon;
            const isSelected = selectedType === type.id;
            return (
              <Card
                key={type.id}
                className={`p-6 cursor-pointer hover-elevate transition-all duration-300 border-2 ${
                  isSelected 
                    ? 'border-primary bg-primary/5 shadow-lg shadow-primary/20' 
                    : 'border-transparent hover:border-primary/30'
                }`}
                onClick={() => setSelectedType(type.id)}
                data-testid={`card-document-${type.id}`}
              >
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className={`p-4 rounded-xl transition-all duration-300 ${
                    isSelected 
                      ? 'bg-gradient-to-br from-primary to-primary/60 shadow-lg shadow-primary/30' 
                      : 'bg-primary/10'
                  }`}>
                    <Icon className={`h-6 w-6 ${isSelected ? 'text-primary-foreground' : 'text-primary'}`} />
                  </div>
                  <span className={`font-semibold ${isSelected ? 'text-primary' : ''}`}>{type.name}</span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-1 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Upload Document</h2>
        <p className="text-muted-foreground mb-4">Drag and drop or click to select your document</p>
        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
            isDragging 
              ? 'border-primary bg-gradient-to-br from-primary/10 to-primary/5 shadow-lg shadow-primary/20 scale-[1.02]' 
              : 'border-border hover:border-primary/50 hover:bg-accent/30'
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
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-center gap-4 p-6 bg-gradient-to-br from-accent to-accent/50 rounded-xl shadow-md">
                <div className="p-3 rounded-lg bg-primary/10">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-lg" data-testid="text-filename">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setFile(null)}
                  data-testid="button-remove-file"
                  className="hover:bg-destructive/10 hover:text-destructive"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <Button onClick={handleUpload} className="w-full h-12 text-base shadow-lg shadow-primary/30" data-testid="button-analyze">
                Analyze Document
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-xl shadow-primary/30 animate-bounce">
                <Upload className="h-10 w-10 text-primary-foreground" />
              </div>
              <div>
                <p className="text-xl font-semibold mb-2">Drop your document here</p>
                <p className="text-sm text-muted-foreground mb-6">
                  or click the button below to browse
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
                  <Button asChild variant="outline" className="border-2 hover:border-primary">
                    <span>Choose File</span>
                  </Button>
                </label>
              </div>
              <div className="flex gap-2 justify-center flex-wrap">
                <Badge variant="secondary" className="px-3 py-1">JPG</Badge>
                <Badge variant="secondary" className="px-3 py-1">PNG</Badge>
                <Badge variant="secondary" className="px-3 py-1">PDF</Badge>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
