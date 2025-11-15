import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { DollarSign, Search, Bot, TrendingUp } from "lucide-react";

export default function DashboardStats() {
  const stats = [
    {
      label: "Credits Balance",
      value: "$125.00",
      icon: DollarSign,
      color: "text-chart-2",
    },
    {
      label: "Total Searches",
      value: "12",
      icon: Search,
      color: "text-chart-1",
    },
    {
      label: "Active Bots",
      value: "2",
      icon: Bot,
      color: "text-chart-3",
    },
    {
      label: "This Month",
      value: "$1,005",
      icon: TrendingUp,
      color: "text-chart-4",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} data-testid={`card-stat-${index}`}>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
