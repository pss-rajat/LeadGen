import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Phone, FileText } from "lucide-react";
import CallDetailsDialog from "./CallDetailsDialog";

const callData = [
  { 
    name: "Sarah Patel", 
    phone: "+91 9876543210", 
    script: "Script #1", 
    status: "Completed", 
    lead: "Interested", 
    notes: "Wants callback next week",
    transcript: `Agent: Hello, is this Sarah Patel?\nSarah: Yes, speaking.\nAgent: Hi Sarah, this is Alex from LeadGen Pro. I'm calling to introduce our B2B lead generation service. Do you have a moment?\nSarah: Sure, what's this about?\nAgent: We help businesses like yours find verified B2B leads for just $5 per 100 contacts. We also offer AI voice bots to automate your outreach. Would this be something you'd be interested in?\nSarah: That sounds interesting. Can you tell me more about the AI bots?\nAgent: Absolutely! Our AI voice bots can handle product introductions and follow-up calls automatically. They capture lead status and interest levels in real-time.\nSarah: I'd like to learn more. Can someone call me back next week?\nAgent: Of course! I'll schedule a callback for next week. Thank you for your time, Sarah.\nSarah: Thank you!`,
    audioUrl: "#",
    sentiment: "positive" as const,
    duration: "2:45"
  },
  { 
    name: "Michael Wong", 
    phone: "+60 123456789", 
    script: "Script #2", 
    status: "No Answer", 
    lead: "-", 
    notes: "-",
    transcript: `Agent: Hello, is this Michael Wong?\n[No answer - voicemail]\nAgent: Hi Michael, this is calling from LeadGen Pro regarding our lead generation services. I'll try calling back later. Thank you!`,
    audioUrl: "#",
    sentiment: "neutral" as const,
    duration: "0:32"
  },
  { 
    name: "Emma Johnson", 
    phone: "+1 555-0123", 
    script: "Script #1", 
    status: "Completed", 
    lead: "Not Interested", 
    notes: "Already has solution",
    transcript: `Agent: Hello, is this Emma Johnson?\nEmma: Yes, who is this?\nAgent: Hi Emma, this is calling from LeadGen Pro. We specialize in B2B lead generation. Do you have a moment?\nEmma: I appreciate the call, but we already have a lead generation system in place that we're happy with.\nAgent: I understand. Thank you for your time.\nEmma: No problem, goodbye.`,
    audioUrl: "#",
    sentiment: "negative" as const,
    duration: "1:15"
  },
  { 
    name: "David Lee", 
    phone: "+65 8765 4321", 
    script: "Script #1", 
    status: "Completed", 
    lead: "Interested", 
    notes: "Requested demo",
    transcript: `Agent: Hello, is this David Lee?\nDavid: Yes, speaking.\nAgent: Hi David, I'm calling from LeadGen Pro about our B2B lead generation platform. We offer verified leads for $5 per 100 contacts.\nDavid: That's quite competitive. What makes your leads different?\nAgent: Our leads are verified in real-time and include direct contact information. We also offer AI voice bots to automate your sales calls.\nDavid: The AI bots sound interesting. Can I see a demo?\nAgent: Absolutely! I'll arrange a demo for you this week.\nDavid: Perfect, looking forward to it.`,
    audioUrl: "#",
    sentiment: "positive" as const,
    duration: "3:12"
  },
  { 
    name: "Anna Rodriguez", 
    phone: "+34 612 345 678", 
    script: "Script #2", 
    status: "In Progress", 
    lead: "-", 
    notes: "Currently calling",
    transcript: `Agent: Hello, is this Anna Rodriguez?\nAnna: Yes, who's calling?\nAgent: Hi Anna, this is from LeadGen Pro. I wanted to follow up on our previous conversation about...\n[Call in progress]`,
    audioUrl: "#",
    sentiment: "neutral" as const,
    duration: "1:30"
  },
];

const metrics = [
  { label: "Calls Made", value: "120", icon: Phone },
  { label: "Leads Generated", value: "18", icon: Phone },
  { label: "Conversion Rate", value: "15%", icon: Phone },
];

export default function CallDashboard() {
  const [selectedCall, setSelectedCall] = useState<typeof callData[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge variant="default">Completed</Badge>;
      case "No Answer":
        return <Badge variant="secondary">No Answer</Badge>;
      case "In Progress":
        return <Badge variant="outline">In Progress</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getLeadBadge = (lead: string) => {
    switch (lead) {
      case "Interested":
        return <Badge className="bg-chart-2 hover:bg-chart-2">Interested</Badge>;
      case "Not Interested":
        return <Badge variant="destructive">Not Interested</Badge>;
      default:
        return <span className="text-muted-foreground">-</span>;
    }
  };

  const handleViewDetails = (call: typeof callData[0]) => {
    setSelectedCall(call);
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{metric.value}</p>
                </div>
                <metric.icon className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Call Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Contact Name</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Script</TableHead>
                  <TableHead>Call Status</TableHead>
                  <TableHead>Lead Status</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {callData.map((call, index) => (
                  <TableRow key={index} data-testid={`row-call-${index}`}>
                    <TableCell className="font-medium">{call.name}</TableCell>
                    <TableCell className="text-sm">{call.phone}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{call.script}</TableCell>
                    <TableCell>{getStatusBadge(call.status)}</TableCell>
                    <TableCell>{getLeadBadge(call.lead)}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{call.notes}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetails(call)}
                        data-testid={`button-view-call-${index}`}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {selectedCall && (
        <CallDetailsDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          callData={selectedCall}
        />
      )}
    </div>
  );
}
