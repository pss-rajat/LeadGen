import { useState } from "react";
import BotSubscriptionCards from "@/components/BotSubscriptionCards";
import CallDashboard from "@/components/CallDashboard";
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
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="subscriptions" data-testid="tab-subscriptions">
            Subscriptions
          </TabsTrigger>
          <TabsTrigger value="dashboard" data-testid="tab-dashboard">
            Call Dashboard
          </TabsTrigger>
        </TabsList>
        <TabsContent value="subscriptions" className="mt-8">
          <BotSubscriptionCards />
        </TabsContent>
        <TabsContent value="dashboard" className="mt-8">
          <CallDashboard />
        </TabsContent>
      </Tabs>
    </div>
  );
}
