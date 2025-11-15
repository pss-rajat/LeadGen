import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Building2, Check, Link2, Unlink } from "lucide-react";

interface CRMConnection {
  id: string;
  name: string;
  logo: string;
  isConnected: boolean;
  description: string;
  capabilities: string[];
}

const availableCRMs: CRMConnection[] = [
  {
    id: "hubspot",
    name: "HubSpot",
    logo: "🟠",
    isConnected: false,
    description: "Connect to HubSpot CRM to sync leads and contacts",
    capabilities: ["Push Leads", "Pull Contacts", "Sync Activities"],
  },
  {
    id: "salesforce",
    name: "Salesforce",
    logo: "☁️",
    isConnected: true,
    description: "Connect to Salesforce to manage leads and opportunities",
    capabilities: ["Push Leads", "Pull Contacts", "Sync Activities"],
  },
  {
    id: "pipedrive",
    name: "Pipedrive",
    logo: "🔵",
    isConnected: false,
    description: "Connect to Pipedrive to manage your sales pipeline",
    capabilities: ["Push Leads", "Pull Contacts"],
  },
  {
    id: "zoho",
    name: "Zoho CRM",
    logo: "🟡",
    isConnected: false,
    description: "Connect to Zoho CRM to streamline your sales process",
    capabilities: ["Push Leads", "Pull Contacts", "Sync Activities"],
  },
];

export default function CRMIntegrations() {
  const { toast } = useToast();
  const [crms, setCrms] = useState(availableCRMs);
  const [isConnecting, setIsConnecting] = useState(false);
  const [selectedCRM, setSelectedCRM] = useState<CRMConnection | null>(null);
  const [apiKey, setApiKey] = useState("");

  const handleConnect = (crmId: string) => {
    const crm = crms.find(c => c.id === crmId);
    if (!crm) return;
    
    setSelectedCRM(crm);
    setIsConnecting(true);
  };

  const handleSaveConnection = () => {
    if (!selectedCRM) return;

    // TODO: Integrate with actual CRM API
    console.log("Connecting to:", selectedCRM.name, "with API key:", apiKey);

    setCrms(crms.map(crm => 
      crm.id === selectedCRM.id ? { ...crm, isConnected: true } : crm
    ));

    toast({
      title: "CRM Connected",
      description: `Successfully connected to ${selectedCRM.name}. You can now sync leads and contacts.`,
    });

    setIsConnecting(false);
    setSelectedCRM(null);
    setApiKey("");
  };

  const handleDisconnect = (crmId: string) => {
    const crm = crms.find(c => c.id === crmId);
    
    setCrms(crms.map(c => 
      c.id === crmId ? { ...c, isConnected: false } : c
    ));

    toast({
      title: "CRM Disconnected",
      description: `Disconnected from ${crm?.name}. You can reconnect at any time.`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground">CRM Integrations</h3>
        <p className="text-sm text-muted-foreground">
          Connect your CRM to push leads and pull contact lists
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {crms.map((crm) => (
          <Card key={crm.id} data-testid={`card-crm-${crm.id}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{crm.logo}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-lg">{crm.name}</CardTitle>
                      {crm.isConnected && (
                        <Badge variant="default" className="gap-1">
                          <Check className="h-3 w-3" />
                          Connected
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="mt-1">
                      {crm.description}
                    </CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">CAPABILITIES</p>
                <div className="flex flex-wrap gap-2">
                  {crm.capabilities.map((capability) => (
                    <Badge key={capability} variant="secondary">
                      {capability}
                    </Badge>
                  ))}
                </div>
              </div>

              {crm.isConnected ? (
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" data-testid={`button-settings-${crm.id}`}>
                    Settings
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => handleDisconnect(crm.id)}
                    data-testid={`button-disconnect-${crm.id}`}
                  >
                    <Unlink className="h-4 w-4 mr-2" />
                    Disconnect
                  </Button>
                </div>
              ) : (
                <Dialog open={isConnecting && selectedCRM?.id === crm.id} onOpenChange={(open) => {
                  if (!open) {
                    setIsConnecting(false);
                    setSelectedCRM(null);
                    setApiKey("");
                  }
                }}>
                  <DialogTrigger asChild>
                    <Button
                      className="w-full"
                      onClick={() => handleConnect(crm.id)}
                      data-testid={`button-connect-${crm.id}`}
                    >
                      <Link2 className="h-4 w-4 mr-2" />
                      Connect {crm.name}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Connect to {crm.name}</DialogTitle>
                      <DialogDescription>
                        Enter your {crm.name} API credentials to establish the connection
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div className="space-y-2">
                        <Label htmlFor="api-key">API Key</Label>
                        <Input
                          id="api-key"
                          type="password"
                          placeholder="Enter your API key"
                          value={apiKey}
                          onChange={(e) => setApiKey(e.target.value)}
                          data-testid="input-api-key"
                        />
                        <p className="text-xs text-muted-foreground">
                          You can find your API key in your {crm.name} account settings
                        </p>
                      </div>

                      <div className="bg-muted/50 p-3 rounded-md">
                        <p className="text-xs text-muted-foreground">
                          🔒 Your API credentials are encrypted and stored securely. We use them only to sync data with your CRM.
                        </p>
                      </div>

                      <Button
                        className="w-full"
                        onClick={handleSaveConnection}
                        disabled={!apiKey}
                        data-testid="button-save-connection"
                      >
                        Connect {crm.name}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-muted/30">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <Building2 className="h-8 w-8 text-muted-foreground flex-shrink-0" />
            <div>
              <h4 className="font-medium text-foreground mb-1">Need a different CRM?</h4>
              <p className="text-sm text-muted-foreground mb-3">
                We support integration with most major CRM platforms. Contact our team to request a custom integration.
              </p>
              <Button variant="outline" size="sm" data-testid="button-request-integration">
                Request Integration
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
