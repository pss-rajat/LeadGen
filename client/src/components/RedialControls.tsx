import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { RotateCcw, Phone, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const pendingRedials = [
  { name: "Michael Wong", phone: "+60 123456789", attempts: 1, maxAttempts: 3, nextAttempt: "in 45 min", status: "Scheduled" },
  { name: "Lisa Chen", phone: "+86 138 0013 8000", attempts: 2, maxAttempts: 3, nextAttempt: "in 2 hours", status: "Scheduled" },
  { name: "James Wilson", phone: "+44 20 7946 0958", attempts: 3, maxAttempts: 3, nextAttempt: "-", status: "Max Reached" },
];

export default function RedialControls() {
  const { toast } = useToast();

  const handleRedialNow = (name: string) => {
    console.log(`Redialing ${name} now`);
    toast({
      title: "Redial Initiated",
      description: `Calling ${name} now...`,
    });
  };

  const handleCancelRedial = (name: string) => {
    console.log(`Cancelled redial for ${name}`);
    toast({
      title: "Redial Cancelled",
      description: `Automatic redial cancelled for ${name}`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <RotateCcw className="h-5 w-5 text-primary" />
            <CardTitle>Pending Redials</CardTitle>
          </div>
          <Badge variant="secondary">{pendingRedials.length} contacts</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Contact</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Attempts</TableHead>
              <TableHead>Next Attempt</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingRedials.map((redial, index) => (
              <TableRow key={index} data-testid={`row-redial-${index}`}>
                <TableCell className="font-medium">{redial.name}</TableCell>
                <TableCell className="text-sm">{redial.phone}</TableCell>
                <TableCell>
                  <span className="text-sm">
                    {redial.attempts} / {redial.maxAttempts}
                  </span>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {redial.nextAttempt}
                </TableCell>
                <TableCell>
                  {redial.status === "Max Reached" ? (
                    <Badge variant="destructive" className="flex items-center gap-1 w-fit">
                      <AlertCircle className="h-3 w-3" />
                      Max Reached
                    </Badge>
                  ) : (
                    <Badge variant="outline">Scheduled</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    {redial.status !== "Max Reached" && (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRedialNow(redial.name)}
                          data-testid={`button-redial-now-${index}`}
                        >
                          <Phone className="h-4 w-4 mr-1" />
                          Call Now
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCancelRedial(redial.name)}
                          data-testid={`button-cancel-redial-${index}`}
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
