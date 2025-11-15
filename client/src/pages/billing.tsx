import BalanceCard from "@/components/BalanceCard";
import TransactionHistory from "@/components/TransactionHistory";
import PaymentMethods from "@/components/PaymentMethods";
import SubscriptionManagement from "@/components/SubscriptionManagement";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Billing() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Billing</h1>
        <p className="text-muted-foreground mt-1">
          Manage your credits, payment methods, and subscriptions
        </p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full max-w-2xl grid-cols-4">
          <TabsTrigger value="overview" data-testid="tab-overview">
            Overview
          </TabsTrigger>
          <TabsTrigger value="payment-methods" data-testid="tab-payment-methods">
            Payment Methods
          </TabsTrigger>
          <TabsTrigger value="subscriptions" data-testid="tab-subscriptions">
            Subscriptions
          </TabsTrigger>
          <TabsTrigger value="history" data-testid="tab-history">
            History
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BalanceCard />
          </div>
          <TransactionHistory />
        </TabsContent>
        
        <TabsContent value="payment-methods" className="mt-8">
          <PaymentMethods />
        </TabsContent>
        
        <TabsContent value="subscriptions" className="mt-8">
          <SubscriptionManagement />
        </TabsContent>
        
        <TabsContent value="history" className="mt-8">
          <TransactionHistory />
        </TabsContent>
      </Tabs>
    </div>
  );
}
