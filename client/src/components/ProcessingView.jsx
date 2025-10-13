import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, Loader2, Upload, ScanText, Shield, Brain } from 'lucide-react';

const PROCESSING_STEPS = [
  { id: 'upload', label: 'Uploading Document', icon: Upload },
  { id: 'ocr', label: 'Extracting Text (OCR)', icon: ScanText },
  { id: 'validation', label: 'Rule-Based Validation', icon: Shield },
  { id: 'ml', label: 'ML Forgery Detection', icon: Brain },
];

export default function ProcessingView({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          if (onComplete) {
            setTimeout(() => onComplete(), 500);
          }
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const step = Math.floor(progress / 25);
    setCurrentStep(Math.min(step, PROCESSING_STEPS.length - 1));
  }, [progress]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="p-8 shadow-xl border-primary/20 bg-gradient-to-br from-card to-card/50">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-primary/60 shadow-lg shadow-primary/30">
            <Brain className="h-8 w-8 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Processing Document</h2>
            <p className="text-muted-foreground">Analyzing your document for authenticity</p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground font-medium">Overall Progress</span>
              <span className="font-mono font-bold text-primary" data-testid="text-progress">{progress}%</span>
            </div>
            <div className="relative">
              <Progress value={progress} className="h-3 shadow-inner" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </div>
          </div>

          <div className="space-y-4">
            {PROCESSING_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isComplete = index < currentStep;
              const isCurrent = index === currentStep;

              return (
                <div
                  key={step.id}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-500 ${
                    isCurrent 
                      ? 'bg-gradient-to-r from-primary/10 to-primary/5 shadow-lg shadow-primary/20 scale-[1.02]' 
                      : isComplete 
                      ? 'bg-chart-2/5'
                      : 'bg-muted/30'
                  }`}
                  data-testid={`step-${step.id}`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-500 shadow-lg ${
                      isComplete
                        ? 'bg-gradient-to-br from-chart-2 to-chart-2/80 text-white shadow-chart-2/50'
                        : isCurrent
                        ? 'bg-gradient-to-br from-primary to-primary/60 text-primary-foreground shadow-primary/50 animate-pulse'
                        : 'bg-muted text-muted-foreground shadow-none'
                    }`}
                  >
                    {isComplete ? (
                      <CheckCircle2 className="h-6 w-6" />
                    ) : isCurrent ? (
                      <Loader2 className="h-6 w-6 animate-spin" />
                    ) : (
                      <Icon className="h-6 w-6" />
                    )}
                  </div>
                  <div className="flex-1">
                    <span
                      className={`font-semibold text-base ${
                        isComplete || isCurrent ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {step.label}
                    </span>
                    {isCurrent && (
                      <p className="text-xs text-muted-foreground mt-1">In progress...</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}
