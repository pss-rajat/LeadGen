import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, CheckCircle2, ArrowRight } from "lucide-react";

const demoSteps = [
  {
    title: "Step 1: Subscribe to AI Bot Script",
    description: "Choose Script #1 or Script #2 for $500/month",
    image: "🤖",
    details: "Select the script that matches your campaign needs. Script #1 is great for product introductions, while Script #2 works for follow-ups."
  },
  {
    title: "Step 2: Upload Contact List",
    description: "Import your CSV file with contact information",
    image: "📋",
    details: "Upload a CSV file containing contact names and phone numbers. The AI bot will automatically process your list."
  },
  {
    title: "Step 3: Configure Campaign Settings",
    description: "Set call timings, redial attempts, and intervals",
    image: "⚙️",
    details: "Define when calls should be made, how many redial attempts, and the interval between attempts. Configure timezone and skip weekends if needed."
  },
  {
    title: "Step 4: Launch Campaign",
    description: "AI bot starts making calls automatically",
    image: "🚀",
    details: "Once launched, the AI bot calls contacts according to your schedule. It handles conversations naturally and captures lead status."
  },
  {
    title: "Step 5: Monitor & Analyze",
    description: "Track calls, view transcripts, and analyze sentiment",
    image: "📊",
    details: "Review call dashboard to see completion rates, listen to recordings, read transcripts, and analyze sentiment. Export qualified leads."
  }
];

export default function AIBotDemo() {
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
    }, 3500);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">How to Use AI Voice Bots</CardTitle>
          <CardDescription>
            Learn how to automate your sales calls with AI-powered voice automation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Video Placeholder */}
          <div className="relative aspect-video bg-muted rounded-lg flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-chart-3/20 to-chart-3/5" />
            <div className="relative z-10 text-center">
              <div className="text-6xl mb-4">🎬</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">AI Bot Walkthrough</h3>
              <p className="text-sm text-muted-foreground mb-4">
                See AI voice automation in action
              </p>
              <Button
                size="lg"
                onClick={handlePlayDemo}
                disabled={isPlaying}
                data-testid="button-play-bot-demo"
              >
                <Play className="mr-2 h-5 w-5" />
                {isPlaying ? "Playing..." : "Play Demo"}
              </Button>
            </div>
          </div>

          {/* Step-by-Step Guide */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Complete Setup Process:</h4>
            <div className="space-y-3">
              {demoSteps.map((step, index) => (
                <Card
                  key={index}
                  className={`transition-all ${
                    index === currentStep && isPlaying
                      ? "border-primary bg-primary/5"
                      : ""
                  }`}
                  data-testid={`bot-demo-step-${index}`}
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

          {/* Sample Call Transcript Preview */}
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="text-lg">Sample AI Conversation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-semibold text-primary">AI Bot:</span>
                  <span className="text-foreground ml-2">
                    "Hello, is this Sarah Patel?"
                  </span>
                </div>
                <div className="pl-4">
                  <span className="font-semibold text-foreground">Contact:</span>
                  <span className="text-muted-foreground ml-2">
                    "Yes, speaking."
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-primary">AI Bot:</span>
                  <span className="text-foreground ml-2">
                    "Hi Sarah, this is Alex from LeadGen Pro. I'm calling to introduce our B2B lead generation service..."
                  </span>
                </div>
                <p className="text-xs text-muted-foreground pt-2">
                  The AI naturally handles objections, answers questions, and qualifies leads automatically.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="flex justify-center pt-4">
            <Button size="lg" data-testid="button-start-bot">
              Start Using AI Bots
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
