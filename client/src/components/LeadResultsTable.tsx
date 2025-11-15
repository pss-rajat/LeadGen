import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Download, FileSpreadsheet } from "lucide-react";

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

export default function LeadResultsTable() {
  const [selectedLeads, setSelectedLeads] = useState<number[]>([]);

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

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4 space-y-0">
        <div>
          <CardTitle>Search Results</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            100 verified leads found • Showing 1-10
          </p>
        </div>
        <div className="flex gap-2">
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
