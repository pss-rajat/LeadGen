import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Bot } from "lucide-react";

const subscriptions = [
  {
    title: "AI Voice Bot - Script #1",
    description: "Product Introduction & Lead Qualification",
    price: "$500",
    period: "per month",
    features: [
      "Unlimited AI voice calls",
      "Product intro script",
      "Lead qualification",
      "Upload custom contact lists",
      "Real-time call tracking",
      "Lead status capturing",
    ],
    isActive: true,
  },
  {
    title: "AI Voice Bot - Script #2",
    description: "Follow-up Call or Custom Campaign",
    price: "$500",
    period: "per month",
    features: [
      "Unlimited AI voice calls",
      "Custom script configuration",
      "Follow-up automation",
      "Advanced call scheduling",
      "Detailed analytics dashboard",
      "CRM integration ready",
    ],
    isActive: false,
  },
];

export default function BotSubscriptionCards() {
  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      {subscriptions.map((sub, index) => (
        <Card key={index} className="relative" data-testid={`card-bot-${index}`}>
          {sub.isActive && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge variant="default">Active</Badge>
            </div>
          )}
          <CardHeader>
            <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
              <Bot className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>{sub.title}</CardTitle>
            <CardDescription>{sub.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <span className="text-4xl font-bold text-foreground">{sub.price}</span>
              <span className="text-sm text-muted-foreground ml-2">{sub.period}</span>
            </div>
            <ul className="space-y-3">
              {sub.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            {sub.isActive ? (
              <Button variant="outline" className="w-full" data-testid={`button-manage-${index}`}>
                Manage Subscription
              </Button>
            ) : (
              <Button className="w-full" data-testid={`button-subscribe-${index}`}>
                Subscribe Now
              </Button>
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
