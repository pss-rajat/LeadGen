import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Search, Bot } from "lucide-react";

const pricingPlans = [
  {
    icon: Search,
    title: "Lead Search",
    price: "$5",
    unit: "per 100 leads",
    description: "Perfect for on-demand lead generation",
    features: [
      "100 verified B2B leads",
      "Industry & role filtering",
      "Export to CSV/Excel",
      "Email & phone included",
      "No monthly commitment",
    ],
  },
  {
    icon: Bot,
    title: "AI Voice Bot - Script #1",
    price: "$500",
    unit: "per month",
    description: "Automate your product introduction calls",
    features: [
      "Unlimited AI voice calls",
      "Product intro & qualification",
      "Upload custom contact lists",
      "Real-time call tracking",
      "Lead status capturing",
    ],
  },
  {
    icon: Bot,
    title: "AI Voice Bot - Script #2",
    price: "$500",
    unit: "per month",
    description: "Follow-up calls or custom campaigns",
    features: [
      "Unlimited AI voice calls",
      "Custom script configuration",
      "Advanced call scheduling",
      "Detailed analytics dashboard",
      "CRM integration ready",
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pay only for what you use. No hidden fees, no contracts.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className="relative hover-elevate transition-all"
              data-testid={`card-pricing-${index}`}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <plan.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">{plan.title}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground ml-2">{plan.unit}</span>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" data-testid={`button-subscribe-${index}`}>
                  {index === 0 ? "Search Leads" : "Subscribe Now"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
