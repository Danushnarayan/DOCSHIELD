import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FileText, CreditCard, Plane, Search, Download, Eye, Trash2 } from 'lucide-react';

const DOCUMENT_ICONS = {
  aadhar: CreditCard,
  pan: FileText,
  passport: Plane,
};

export default function HistoryTable({ documents = [] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const getStatusBadge = (status) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-chart-2/10 text-chart-2 border-chart-2/20">Verified</Badge>;
      case 'suspicious':
        return <Badge className="bg-chart-3/10 text-chart-3 border-chart-3/20">Suspicious</Badge>;
      case 'invalid':
        return <Badge variant="destructive">Invalid</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.fileName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || doc.type === filterType;
    const matchesStatus = filterStatus === 'all' || doc.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <Card className="p-6 shadow-lg border-primary/10 bg-gradient-to-br from-card to-card/50">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>

          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[180px]" data-testid="select-type">
              <SelectValue placeholder="Document Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="aadhar">Aadhar Card</SelectItem>
              <SelectItem value="pan">PAN Card</SelectItem>
              <SelectItem value="passport">Passport</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[180px]" data-testid="select-status">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="suspicious">Suspicious</SelectItem>
              <SelectItem value="invalid">Invalid</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {filteredDocuments.length === 0 ? (
        <Card className="p-16 text-center bg-gradient-to-br from-muted/30 to-muted/10 border-dashed border-2">
          <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-6 shadow-xl shadow-primary/20">
            <FileText className="h-10 w-10 text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-3">No documents found</h3>
          <p className="text-muted-foreground text-lg">
            {searchQuery || filterType !== 'all' || filterStatus !== 'all'
              ? 'Try adjusting your filters'
              : 'Upload your first document to get started'}
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredDocuments.map((doc) => {
            const Icon = DOCUMENT_ICONS[doc.type] || FileText;
            return (
              <Card key={doc.id} className="p-5 hover-elevate transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 border-l-4 border-l-transparent hover:border-l-primary" data-testid={`card-document-${doc.id}`}>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-4 flex-1 min-w-[200px]">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 shadow-md">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-base" data-testid={`text-filename-${doc.id}`}>
                        {doc.fileName}
                      </p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-muted-foreground/50"></span>
                        {new Date(doc.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    {getStatusBadge(doc.status)}
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground mb-1">Score</p>
                      <span className="font-mono text-lg font-bold text-primary" data-testid={`text-confidence-${doc.id}`}>
                        {doc.confidence}%
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" data-testid={`button-view-${doc.id}`}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" data-testid={`button-download-${doc.id}`}>
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" data-testid={`button-delete-${doc.id}`}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
