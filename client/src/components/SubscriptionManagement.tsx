import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, Calendar, CreditCard, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const activeSubscriptions = [
  {
    id: 1,
    name: "AI Voice Bot - Script #1",
    description: "Product introduction script for outbound calls",
    price: "$500.00",
    billingPeriod: "monthly",
    nextBilling: "2025-12-13",
    status: "active",
    paymentMethod: "Visa ****4242",
  },
  {
    id: 2,
    name: "AI Voice Bot - Script #2",
    description: "Follow-up and qualification script",
    price: "$500.00",
    billingPeriod: "monthly",
    nextBilling: "2025-12-09",
    status: "active",
    paymentMethod: "Visa ****4242",
  },
];

export default function SubscriptionManagement() {
  const { toast } = useToast();

  const handleCancelSubscription = (id: number, name: string) => {
    console.log("Canceling subscription:", id);
    toast({
      title: "Subscription Cancelled",
      description: `${name} will remain active until the end of the current billing period.`,
    });
  };

  const handleUpdatePayment = (id: number) => {
    console.log("Updating payment method for:", id);
    toast({
      title: "Update Payment Method",
      description: "Please select a new payment method from your saved cards.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground">Active Subscriptions</h3>
        <p className="text-sm text-muted-foreground">Manage your recurring AI bot subscriptions</p>
      </div>

      {activeSubscriptions.length > 0 ? (
        <div className="grid gap-6">
          {activeSubscriptions.map((subscription) => (
            <Card key={subscription.id} data-testid={`card-subscription-${subscription.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                      <Bot className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{subscription.name}</CardTitle>
                        <Badge variant="default">Active</Badge>
                      </div>
                      <CardDescription className="mt-1">
                        {subscription.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">{subscription.price}</p>
                    <p className="text-sm text-muted-foreground">per {subscription.billingPeriod}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Next billing:</span>
                    <span className="font-medium text-foreground">{subscription.nextBilling}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Payment:</span>
                    <span className="font-medium text-foreground">{subscription.paymentMethod}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleUpdatePayment(subscription.id)}
                    data-testid={`button-update-payment-${subscription.id}`}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Update Payment Method
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCancelSubscription(subscription.id, subscription.name)}
                    data-testid={`button-cancel-subscription-${subscription.id}`}
                  >
                    Cancel Subscription
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Total Monthly Cost */}
          <Card className="bg-muted/30">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Monthly Subscription Cost</p>
                  <p className="text-3xl font-bold text-foreground mt-1">$1,000.00</p>
                </div>
                <AlertCircle className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Bot className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No active subscriptions</p>
              <p className="text-sm text-muted-foreground mt-1">
                Subscribe to AI voice bots to automate your outreach
              </p>
              <Button className="mt-4">Browse AI Bots</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
