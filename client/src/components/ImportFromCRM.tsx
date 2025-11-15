import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Download, Users, RefreshCw, CheckCircle2 } from "lucide-react";

const connectedCRMs = [
  {
    id: "salesforce",
    name: "Salesforce",
    logo: "☁️",
    lists: [
      { id: "1", name: "Active Leads", count: 1247 },
      { id: "2", name: "Qualified Prospects", count: 892 },
      { id: "3", name: "Follow-up Required", count: 345 },
    ],
  },
];

export default function ImportFromCRM() {
  const { toast } = useToast();
  const [selectedCRM, setSelectedCRM] = useState("");
  const [selectedList, setSelectedList] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  const [importDialogOpen, setImportDialogOpen] = useState(false);

  const currentCRM = connectedCRMs.find(crm => crm.id === selectedCRM);
  const currentList = currentCRM?.lists.find(list => list.id === selectedList);

  const handleImport = () => {
    if (!currentCRM || !currentList) return;

    setIsImporting(true);

    // Simulate import process
    setTimeout(() => {
      setIsImporting(false);
      setImportDialogOpen(false);
      
      toast({
        title: "Contacts Imported Successfully",
        description: `Added ${currentList.count} contacts from ${currentCRM.name} to your call list.`,
      });

      // Reset selections
      setSelectedCRM("");
      setSelectedList("");
    }, 2000);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <CardTitle>Import Contacts from CRM</CardTitle>
            </div>
            <CardDescription className="mt-1">
              Pull contact lists from your connected CRM systems
            </CardDescription>
          </div>
          <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-import-contacts">
                <Download className="mr-2 h-4 w-4" />
                Import from CRM
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Import Contacts from CRM</DialogTitle>
                <DialogDescription>
                  Select a CRM and contact list to import into your call queue
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 pt-4">
                {connectedCRMs.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-2">No CRM Connected</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Connect a CRM to import your contact lists
                    </p>
                    <Button variant="outline">Go to Integrations</Button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="select-crm">Select CRM</Label>
                      <Select value={selectedCRM} onValueChange={setSelectedCRM}>
                        <SelectTrigger id="select-crm" data-testid="select-crm">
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

                    {selectedCRM && currentCRM && (
                      <div className="space-y-2">
                        <Label htmlFor="select-list">Select Contact List</Label>
                        <Select value={selectedList} onValueChange={setSelectedList}>
                          <SelectTrigger id="select-list" data-testid="select-list">
                            <SelectValue placeholder="Choose a contact list" />
                          </SelectTrigger>
                          <SelectContent>
                            {currentCRM.lists.map((list) => (
                              <SelectItem key={list.id} value={list.id}>
                                {list.name} ({list.count} contacts)
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {selectedList && currentList && (
                      <div className="bg-muted rounded-md p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-medium text-foreground">Import Summary</h4>
                          <Badge variant="default">{currentList.count} contacts</Badge>
                        </div>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-chart-2" />
                            List: {currentList.name}
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-chart-2" />
                            Source: {currentCRM?.name}
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-chart-2" />
                            Contacts will be added to call queue
                          </li>
                        </ul>
                      </div>
                    )}

                    <Button
                      className="w-full"
                      onClick={handleImport}
                      disabled={!selectedList || isImporting}
                      data-testid="button-confirm-import"
                    >
                      {isImporting ? (
                        <>
                          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                          Importing...
                        </>
                      ) : (
                        <>
                          <Download className="mr-2 h-4 w-4" />
                          Import {currentList?.count || 0} Contacts
                        </>
                      )}
                    </Button>
                  </>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {connectedCRMs.map((crm) => (
            <div key={crm.id} className="p-4 border border-border rounded-md" data-testid={`crm-connection-${crm.id}`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">{crm.logo}</span>
                <div>
                  <p className="font-medium text-sm text-foreground">{crm.name}</p>
                  <Badge variant="default" className="mt-1">Connected</Badge>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Available Lists:</p>
                {crm.lists.map((list) => (
                  <div key={list.id} className="flex items-center justify-between text-xs">
                    <span className="text-foreground">{list.name}</span>
                    <span className="text-muted-foreground">{list.count}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {connectedCRMs.length === 0 && (
            <div className="col-span-3 text-center py-8">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-2">No CRM Connected</p>
              <p className="text-sm text-muted-foreground">
                Connect a CRM in the Integrations tab to import contact lists
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
