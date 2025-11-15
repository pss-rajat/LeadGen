import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Phone, PhoneOff, Clock } from "lucide-react";

const callData = [
  { name: "Sarah Patel", phone: "+91 9876543210", script: "Script #1", status: "Completed", lead: "Interested", notes: "Wants callback next week" },
  { name: "Michael Wong", phone: "+60 123456789", script: "Script #2", status: "No Answer", lead: "-", notes: "-" },
  { name: "Emma Johnson", phone: "+1 555-0123", script: "Script #1", status: "Completed", lead: "Not Interested", notes: "Already has solution" },
  { name: "David Lee", phone: "+65 8765 4321", script: "Script #1", status: "Completed", lead: "Interested", notes: "Requested demo" },
  { name: "Anna Rodriguez", phone: "+34 612 345 678", script: "Script #2", status: "In Progress", lead: "-", notes: "Currently calling" },
];

const metrics = [
  { label: "Calls Made", value: "120", icon: Phone },
  { label: "Leads Generated", value: "18", icon: Phone },
  { label: "Conversion Rate", value: "15%", icon: Phone },
];

export default function CallDashboard() {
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
