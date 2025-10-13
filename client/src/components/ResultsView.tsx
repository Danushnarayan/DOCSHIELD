import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, AlertTriangle, Download, RotateCcw } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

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
    <div className="max-w-6xl mx-auto space-y-6">
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-full ${statusConfig.bgColor}`}>
              <StatusIcon className={`h-6 w-6 ${statusConfig.color}`} />
            </div>
            <div>
              <h2 className="text-2xl font-semibold" data-testid="text-status">
                {statusConfig.label}
              </h2>
              <p className="text-sm text-muted-foreground">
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

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-3">Confidence Score</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Authenticity</span>
                  <span className="font-mono font-semibold" data-testid="text-confidence">
                    {result.confidence}%
                  </span>
                </div>
                <Progress value={result.confidence} className="h-3" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-3">Extracted Information</h3>
              <Card className="p-4 bg-muted/50">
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
