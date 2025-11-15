import UserManagementTable from "@/components/UserManagementTable";
import { Card, CardContent } from "@/components/ui/card";
import { Users, DollarSign, TrendingUp, Bot } from "lucide-react";

const adminStats = [
  { label: "Total Users", value: "1,234", icon: Users },
  { label: "Total Revenue", value: "$45,678", icon: DollarSign },
  { label: "Active Campaigns", value: "89", icon: Bot },
  { label: "Growth Rate", value: "+24%", icon: TrendingUp },
];

export default function Admin() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
        <p className="text-muted-foreground mt-1">
          Manage users, monitor usage, and view analytics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                </div>
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <UserManagementTable />
    </div>
  );
}
