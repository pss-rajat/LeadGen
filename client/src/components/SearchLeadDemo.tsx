import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, CheckCircle2, ArrowRight } from "lucide-react";

const demoSteps = [
  {
    title: "Step 1: Select Your Criteria",
    description: "Choose your target industry, country, and job roles",
    image: "🎯",
    details: "Use the search form to specify exactly who you want to reach. Select from industries like Technology, Finance, Healthcare, and more."
  },
  {
    title: "Step 2: Review Your Balance",
    description: "Ensure you have $5 credits for 100 leads",
    image: "💳",
    details: "Each search costs $5 and returns 100 verified leads. Your current balance is displayed before searching."
  },
  {
    title: "Step 3: Execute Search",
    description: "Click 'Search 100 Leads' to generate results",
    image: "🔍",
    details: "Our system instantly searches millions of B2B contacts and returns 100 verified leads matching your criteria."
  },
  {
    title: "Step 4: Review & Export",
    description: "View results and export to CSV or Excel",
    image: "📊",
    details: "Browse your leads in a clean table format with company names, contact details, and job titles. Export for use in your CRM."
  }
];

export default function SearchLeadDemo() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayDemo = () => {
    setIsPlaying(true);
    setCurrentStep(0);
    
    // Auto-advance through steps
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= demoSteps.length - 1) {
          clearInterval(interval);
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">How to Search for Leads</CardTitle>
          <CardDescription>
            Watch this quick demo to learn how to find verified B2B leads in seconds
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Video Placeholder */}
          <div className="relative aspect-video bg-muted rounded-lg flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
            <div className="relative z-10 text-center">
              <div className="text-6xl mb-4">🎥</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Interactive Demo</h3>
              <p className="text-sm text-muted-foreground mb-4">
                See how easy it is to find quality leads
              </p>
              <Button
                size="lg"
                onClick={handlePlayDemo}
                disabled={isPlaying}
                data-testid="button-play-demo"
              >
                <Play className="mr-2 h-5 w-5" />
                {isPlaying ? "Playing..." : "Play Demo"}
              </Button>
            </div>
          </div>

          {/* Step-by-Step Guide */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Step-by-Step Guide:</h4>
            <div className="space-y-3">
              {demoSteps.map((step, index) => (
                <Card
                  key={index}
                  className={`transition-all ${
                    index === currentStep && isPlaying
                      ? "border-primary bg-primary/5"
                      : ""
                  }`}
                  data-testid={`demo-step-${index}`}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{step.image}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h5 className="font-semibold text-foreground">{step.title}</h5>
                          {index < currentStep && isPlaying && (
                            <CheckCircle2 className="h-5 w-5 text-chart-2" />
                          )}
                          {index === currentStep && isPlaying && (
                            <Badge>Current</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                        <p className="text-sm text-foreground">{step.details}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="flex justify-center pt-4">
            <Button size="lg" data-testid="button-try-search">
              Try Search Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
