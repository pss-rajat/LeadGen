import CRMIntegrations from "@/components/CRMIntegrations";

export default function Integrations() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Integrations</h1>
        <p className="text-muted-foreground mt-1">
          Connect your CRM and other tools to streamline your workflow
        </p>
      </div>

      <CRMIntegrations />
    </div>
  );
}
