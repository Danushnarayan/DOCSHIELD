import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, AlertTriangle, Download, RotateCcw, Eye } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ResultsView({ result, onNewScan }) {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'verified':
        return {
          label: 'Verified',
          icon: CheckCircle2,
          color: 'text-chart-2',
          bgColor: 'bg-chart-2/10',
        };
      case 'suspicious':
        return {
          label: 'Suspicious',
          icon: AlertTriangle,
          color: 'text-chart-3',
          bgColor: 'bg-chart-3/10',
        };
      case 'invalid':
        return {
          label: 'Invalid',
          icon: XCircle,
          color: 'text-destructive',
          bgColor: 'bg-destructive/10',
        };
      default:
        return {
          label: 'Unknown',
          icon: AlertTriangle,
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
        };
    }
  };

  const statusConfig = getStatusConfig(result.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <Card className="p-8 shadow-2xl border-2 border-primary/20 bg-gradient-to-br from-card to-card/50">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className={`p-5 rounded-2xl shadow-2xl ${statusConfig.bgColor} ${
              result.status === 'verified' ? 'shadow-chart-2/50' : 
              result.status === 'suspicious' ? 'shadow-chart-3/50' : 
              'shadow-destructive/50'
            }`}>
              <StatusIcon className={`h-10 w-10 ${statusConfig.color}`} />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-1" data-testid="text-status">
                {statusConfig.label}
              </h2>
              <p className="text-base text-muted-foreground flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-primary"></span>
                Document Type: {result.documentType}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" data-testid="button-download">
              <Download className="h-4 w-4 mr-2" />
              Download Report
            </Button>
            <Button onClick={onNewScan} size="sm" data-testid="button-new-scan">
              <RotateCcw className="h-4 w-4 mr-2" />
              New Scan
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                Confidence Score
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-muted-foreground font-medium">Authenticity Level</span>
                  <span className="font-mono font-bold text-3xl text-primary" data-testid="text-confidence">
                    {result.confidence}%
                  </span>
                </div>
                <div className="relative">
                  <Progress value={result.confidence} className="h-4 shadow-inner" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-6 bg-primary rounded-full"></div>
                  Extracted Information
                </div>
                {/* THIS IS THE NEW PART */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" /> View Full Text
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[625px]">
                    <DialogHeader>
                      <DialogTitle>Full Extracted Text</DialogTitle>
                    </DialogHeader>
                    <div className="mt-4 max-h-[60vh] overflow-y-auto rounded-md bg-muted p-4 whitespace-pre-wrap">
                      <p className="text-sm text-muted-foreground">
                        {result.fullOcrText || "No text extracted."}
                      </p>
                    </div>
                  </DialogContent>
                </Dialog>
              </h3>
              <Card className="p-5 bg-gradient-to-br from-muted/50 to-muted/30 border border-border/50">
                <dl className="space-y-2 text-sm">
                  {Object.entries(result.extractedData || {}).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <dt className="text-muted-foreground capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}:
                      </dt>
                      <dd className="font-mono font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-3">Validation Details</h3>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="rules">
                <AccordionTrigger>Rule-Based Checks</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2">
                    {result.validationRules?.map((rule, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-2 rounded-md bg-muted/50"
                      >
                        <span className="text-sm">{rule.name}</span>
                        {rule.passed ? (
                          <CheckCircle2 className="h-4 w-4 text-chart-2" />
                        ) : (
                          <XCircle className="h-4 w-4 text-destructive" />
                        )}
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="ml">
                <AccordionTrigger>ML Analysis</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between p-2 bg-muted/50 rounded-md">
                      <span>Forgery Probability</span>
                      <span className="font-mono font-medium">
                        {result.forgeryProbability}%
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-muted-foreground">Key Findings:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        {result.mlFindings?.map((finding, index) => (
                          <li key={index}>{finding}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </Card>
    </div>
  );
}