import { useState, useEffect } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CheckCircle2, CircleDashed, Cpu, Database, Network } from "lucide-react";
import { useNavigate } from "react-router-dom";

const steps = [
  { id: 1, text: "Extracting resume text from 42 files...", icon: Database },
  { id: 2, text: "Performing deep NLP processing and tokenization...", icon: Network },
  { id: 3, text: "Matching skills with job description: 'Senior Frontend Engineer'", icon: Cpu },
  { id: 4, text: "Calculating semantic similarity scores and ranking...", icon: CheckCircle2 }
];

export default function Analysis() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setCurrentStep(1);
  };

  useEffect(() => {
    if (isAnalyzing && currentStep < steps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 2000);
      return () => clearTimeout(timer);
    } else if (isAnalyzing && currentStep === steps.length) {
      const timer = setTimeout(() => {
        navigate("/candidates");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isAnalyzing, currentStep, navigate]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto mt-8">
      <div className="text-center space-y-2 mb-12">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
          <Cpu size={40} className="text-primary animate-pulse" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
          AI Candidate Analysis
        </h1>
        <p className="text-muted-foreground mx-auto max-w-lg">
          Run our NLP engine to automatically evaluate and rank candidates based on your job description semantic match.
        </p>
      </div>

      <Card className="border border-primary/20 bg-black/40 backdrop-blur-3xl overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 pointer-events-none" />
        <CardContent className="p-8 md:p-12 text-center relative z-10">
          {!isAnalyzing ? (
            <div className="space-y-8 animate-in zoom-in-95 duration-500">
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm">
                <div className="flex flex-col items-center">
                  <span className="text-4xl font-light text-primary mb-2">1</span>
                  <span className="text-muted-foreground">Target Job</span>
                  <span className="font-medium">Senior Frontend Engineer</span>
                </div>
                <div className="hidden md:block w-px h-16 bg-white/10" />
                <div className="flex flex-col items-center">
                  <span className="text-4xl font-light text-purple-400 mb-2">42</span>
                  <span className="text-muted-foreground">Resumes Pending</span>
                  <span className="font-medium">Ready to process</span>
                </div>
              </div>
              
              <Button 
                onClick={handleRunAnalysis}
                size="lg" 
                className="h-14 px-8 text-lg bg-gradient-to-r from-primary to-purple-600 shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] transition-all hover:scale-105"
              >
                Start AI Analysis
              </Button>
            </div>
          ) : (
            <div className="space-y-8 max-w-md mx-auto text-left py-4">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                const isActive = currentStep === idx + 1;
                const isCompleted = currentStep > idx + 1;
                const isPending = currentStep <= idx;

                return (
                  <div 
                    key={step.id} 
                    className={`flex items-start gap-4 transition-all duration-500 ${
                      isActive ? "text-primary scale-105" : 
                      isCompleted ? "text-emerald-500" : "text-muted-foreground opacity-50"
                    }`}
                  >
                    <div className="mt-1 flex-shrink-0">
                      {isCompleted ? (
                        <CheckCircle2 size={24} className="text-emerald-500" />
                      ) : isActive ? (
                        <CircleDashed size={24} className="animate-spin text-primary" />
                      ) : (
                        <CircleDashed size={24} />
                      )}
                    </div>
                    <div>
                      <h4 className={`font-medium ${isActive ? "text-foreground" : ""}`}>
                        {step.text}
                      </h4>
                      {isActive && (
                        <div className="w-full bg-white/10 h-1 mt-3 rounded-full overflow-hidden">
                          <div className="bg-primary h-full w-2/3 animate-[pulse_1s_ease-in-out_infinite]" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
