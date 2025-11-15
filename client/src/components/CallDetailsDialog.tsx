import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Volume2, ThumbsUp, ThumbsDown, Meh } from "lucide-react";

interface CallDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  callData: {
    name: string;
    phone: string;
    script: string;
    status: string;
    lead: string;
    notes: string;
    transcript: string;
    audioUrl: string;
    sentiment: "positive" | "negative" | "neutral";
    duration: string;
  };
}

export default function CallDetailsDialog({ open, onOpenChange, callData }: CallDetailsDialogProps) {
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return <ThumbsUp className="h-5 w-5 text-chart-2" />;
      case "negative":
        return <ThumbsDown className="h-5 w-5 text-destructive" />;
      default:
        return <Meh className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return <Badge className="bg-chart-2 hover:bg-chart-2">Positive</Badge>;
      case "negative":
        return <Badge variant="destructive">Negative</Badge>;
      default:
        return <Badge variant="secondary">Neutral</Badge>;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Call Details - {callData.name}</DialogTitle>
          <DialogDescription>
            {callData.phone} • {callData.script} • Duration: {callData.duration}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Call Sentiment */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getSentimentIcon(callData.sentiment)}
                  <div>
                    <p className="text-sm text-muted-foreground">Call Sentiment</p>
                    <p className="text-lg font-semibold text-foreground capitalize">
                      {callData.sentiment}
                    </p>
                  </div>
                </div>
                {getSentimentBadge(callData.sentiment)}
              </div>
            </CardContent>
          </Card>

          {/* Audio Player */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <Volume2 className="h-5 w-5 text-primary" />
                <p className="font-semibold text-foreground">Call Recording</p>
              </div>
              <audio
                controls
                className="w-full"
                data-testid="audio-call-recording"
              >
                <source src={callData.audioUrl} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
              <p className="text-xs text-muted-foreground mt-2">
                MP3 Audio • {callData.duration}
              </p>
            </CardContent>
          </Card>

          {/* Call Transcript */}
          <Card>
            <CardContent className="pt-6">
              <p className="font-semibold text-foreground mb-3">Call Transcript</p>
              <ScrollArea className="h-[300px] w-full rounded-md border border-border p-4">
                <div className="space-y-4">
                  {callData.transcript.split('\n').map((line, index) => {
                    const isAgent = line.startsWith('Agent:');
                    return (
                      <div key={index} className={isAgent ? '' : 'pl-4'}>
                        <p className={`text-sm ${isAgent ? 'font-semibold text-primary' : 'text-foreground'}`}>
                          {line}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Lead Status */}
          {callData.lead !== "-" && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Lead Status</p>
                    <p className="text-lg font-semibold text-foreground mt-1">
                      {callData.lead}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Notes</p>
                    <p className="text-sm text-foreground mt-1">{callData.notes}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
