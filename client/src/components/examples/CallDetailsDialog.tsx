import { useState } from "react";
import CallDetailsDialog from "../CallDetailsDialog";
import { Button } from "@/components/ui/button";

export default function CallDetailsDialogExample() {
  const [open, setOpen] = useState(false);

  const mockCallData = {
    name: "Sarah Patel",
    phone: "+91 9876543210",
    script: "Script #1",
    status: "Completed",
    lead: "Interested",
    notes: "Wants callback next week",
    transcript: `Agent: Hello, is this Sarah Patel?\nSarah: Yes, speaking.\nAgent: Hi Sarah, this is Alex from LeadGen Pro. I'm calling to introduce our B2B lead generation service. Do you have a moment?\nSarah: Sure, what's this about?\nAgent: We help businesses like yours find verified B2B leads for just $5 per 100 contacts. We also offer AI voice bots to automate your outreach. Would this be something you'd be interested in?\nSarah: That sounds interesting. Can you tell me more about the AI bots?\nAgent: Absolutely! Our AI voice bots can handle product introductions and follow-up calls automatically. They capture lead status and interest levels in real-time.\nSarah: I'd like to learn more. Can someone call me back next week?\nAgent: Of course! I'll schedule a callback for next week. Thank you for your time, Sarah.\nSarah: Thank you!`,
    audioUrl: "#",
    sentiment: "positive" as const,
    duration: "2:45",
  };

  return (
    <div>
      <Button onClick={() => setOpen(true)}>View Call Details</Button>
      <CallDetailsDialog
        open={open}
        onOpenChange={setOpen}
        callData={mockCallData}
      />
    </div>
  );
}
