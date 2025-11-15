import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Bot, CreditCard } from "lucide-react";

export default function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-4">
          <Button className="flex-1 min-w-[200px]" data-testid="button-search-leads">
            <Search className="mr-2 h-4 w-4" />
            Search Leads
          </Button>
          <Button variant="outline" className="flex-1 min-w-[200px]" data-testid="button-manage-bots">
            <Bot className="mr-2 h-4 w-4" />
            Manage AI Bots
          </Button>
          <Button variant="outline" className="flex-1 min-w-[200px]" data-testid="button-top-up">
            <CreditCard className="mr-2 h-4 w-4" />
            Top Up Credits
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
