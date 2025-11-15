import BotSubscriptionCards from "@/components/BotSubscriptionCards";
import CallDashboard from "@/components/CallDashboard";
import BotConfiguration from "@/components/BotConfiguration";
import RedialControls from "@/components/RedialControls";
import AIBotDemo from "@/components/AIBotDemo";
import ContactForm from "@/components/ContactForm";
import ImportFromCRM from "@/components/ImportFromCRM";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AIBots() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">AI Voice Bots</h1>
        <p className="text-muted-foreground mt-1">
          Automate your outreach with AI-powered voice calling
        </p>
      </div>

      <Tabs defaultValue="subscriptions" className="w-full">
        <TabsList className="grid w-full max-w-5xl grid-cols-7">
          <TabsTrigger value="subscriptions" data-testid="tab-subscriptions">
            Subscriptions
          </TabsTrigger>
          <TabsTrigger value="dashboard" data-testid="tab-dashboard">
            Call Dashboard
          </TabsTrigger>
          <TabsTrigger value="redial" data-testid="tab-redial">
            Redial Queue
          </TabsTrigger>
          <TabsTrigger value="import" data-testid="tab-import">
            Import Contacts
          </TabsTrigger>
          <TabsTrigger value="configuration" data-testid="tab-configuration">
            Configuration
          </TabsTrigger>
          <TabsTrigger value="demo" data-testid="tab-bot-demo">
            How to Use
          </TabsTrigger>
          <TabsTrigger value="contact" data-testid="tab-contact">
            Custom Bot
          </TabsTrigger>
        </TabsList>
        <TabsContent value="subscriptions" className="mt-8">
          <BotSubscriptionCards />
        </TabsContent>
        <TabsContent value="dashboard" className="mt-8">
          <CallDashboard />
        </TabsContent>
        <TabsContent value="redial" className="mt-8">
          <RedialControls />
        </TabsContent>
        <TabsContent value="import" className="mt-8">
          <ImportFromCRM />
        </TabsContent>
        <TabsContent value="configuration" className="mt-8">
          <BotConfiguration />
        </TabsContent>
        <TabsContent value="demo" className="mt-8">
          <AIBotDemo />
        </TabsContent>
        <TabsContent value="contact" className="mt-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Request Custom AI Bot Development
              </h2>
              <p className="text-muted-foreground">
                Need something beyond our standard scripts? Our team specializes in creating fully customized inbound and outbound AI voice bots tailored to your exact business needs, industry, and workflow.
              </p>
            </div>
            <ContactForm />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
