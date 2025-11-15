import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Download, FileSpreadsheet, Upload } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const mockLeads = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  company: ["Acme Corp", "TechStart Inc", "Global Solutions", "Innovation Labs", "Digital Dynamics"][i % 5],
  name: ["John Smith", "Sarah Johnson", "Michael Chen", "Emma Davis", "Robert Wilson"][i % 5],
  role: ["CEO", "VP Marketing", "Sales Director", "CTO", "Head of Operations"][i % 5],
  email: `contact${i + 1}@example.com`,
  phone: `+1-555-${String(i).padStart(4, '0')}`,
  city: ["New York", "San Francisco", "London", "Singapore", "Dubai"][i % 5],
  industry: ["Technology", "Finance", "Healthcare", "Manufacturing", "Retail"][i % 5],
}));

const connectedCRMs = [
  { id: "salesforce", name: "Salesforce", logo: "☁️" },
];

export default function LeadResultsTable() {
  const { toast } = useToast();
  const [selectedLeads, setSelectedLeads] = useState<number[]>([]);
  const [selectedCRM, setSelectedCRM] = useState("");
  const [pushDialogOpen, setPushDialogOpen] = useState(false);

  const toggleLead = (id: number) => {
    setSelectedLeads((prev) =>
      prev.includes(id) ? prev.filter((leadId) => leadId !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedLeads.length === mockLeads.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(mockLeads.map((lead) => lead.id));
    }
  };

  const handlePushToCRM = () => {
    if (!selectedCRM || selectedLeads.length === 0) return;

    const crm = connectedCRMs.find(c => c.id === selectedCRM);
    // TODO: Integrate with actual CRM API
    console.log("Pushing leads to CRM:", selectedCRM, "Leads:", selectedLeads);

    toast({
      title: "Leads Pushed to CRM",
      description: `Successfully pushed ${selectedLeads.length} leads to ${crm?.name}.`,
    });

    setPushDialogOpen(false);
    setSelectedLeads([]);
    setSelectedCRM("");
  };

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4 space-y-0">
        <div>
          <CardTitle>Search Results</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            100 verified leads found • Showing 1-10
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Dialog open={pushDialogOpen} onOpenChange={setPushDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                disabled={selectedLeads.length === 0}
                data-testid="button-push-to-crm"
              >
                <Upload className="mr-2 h-4 w-4" />
                Push to CRM ({selectedLeads.length})
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Push Leads to CRM</DialogTitle>
                <DialogDescription>
                  Select a CRM to push {selectedLeads.length} selected leads
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                {connectedCRMs.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-2">No CRM Connected</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Connect a CRM to push leads
                    </p>
                    <Button variant="outline">Go to Integrations</Button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="crm-select">Select CRM</Label>
                      <Select value={selectedCRM} onValueChange={setSelectedCRM}>
                        <SelectTrigger id="crm-select" data-testid="select-push-crm">
                          <SelectValue placeholder="Choose a CRM" />
                        </SelectTrigger>
                        <SelectContent>
                          {connectedCRMs.map((crm) => (
                            <SelectItem key={crm.id} value={crm.id}>
                              {crm.logo} {crm.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="bg-muted rounded-md p-4">
                      <p className="text-sm text-muted-foreground">
                        {selectedLeads.length} leads will be created/updated in your CRM with all available information including contact details, company info, and industry data.
                      </p>
                    </div>

                    <Button
                      className="w-full"
                      onClick={handlePushToCRM}
                      disabled={!selectedCRM}
                      data-testid="button-confirm-push"
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Push {selectedLeads.length} Leads
                    </Button>
                  </>
                )}
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="outline" data-testid="button-export-csv">
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <Button variant="outline" data-testid="button-export-excel">
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Export Excel
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedLeads.length === mockLeads.length}
                    onCheckedChange={toggleAll}
                    data-testid="checkbox-select-all"
                  />
                </TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Industry</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockLeads.map((lead) => (
                <TableRow key={lead.id} data-testid={`row-lead-${lead.id}`}>
                  <TableCell>
                    <Checkbox
                      checked={selectedLeads.includes(lead.id)}
                      onCheckedChange={() => toggleLead(lead.id)}
                      data-testid={`checkbox-lead-${lead.id}`}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{lead.company}</TableCell>
                  <TableCell>{lead.name}</TableCell>
                  <TableCell className="text-muted-foreground">{lead.role}</TableCell>
                  <TableCell className="text-sm">{lead.email}</TableCell>
                  <TableCell className="text-sm">{lead.phone}</TableCell>
                  <TableCell className="text-muted-foreground">{lead.city}</TableCell>
                  <TableCell className="text-muted-foreground">{lead.industry}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="mt-4 text-center">
          <p className="text-sm text-muted-foreground">
            {selectedLeads.length} leads selected
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
