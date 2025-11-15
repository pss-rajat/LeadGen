import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Bot, CreditCard } from "lucide-react";
import { Link } from "wouter";

export default function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-4">
          <Link href="/lead-search" className="flex-1 min-w-[200px]">
            <Button className="w-full" data-testid="button-search-leads">
              <Search className="mr-2 h-4 w-4" />
              Search Leads
            </Button>
          </Link>
          <Link href="/ai-bots" className="flex-1 min-w-[200px]">
            <Button variant="outline" className="w-full" data-testid="button-manage-bots">
              <Bot className="mr-2 h-4 w-4" />
              Manage AI Bots
            </Button>
          </Link>
          <Link href="/billing" className="flex-1 min-w-[200px]">
            <Button variant="outline" className="w-full" data-testid="button-top-up">
              <CreditCard className="mr-2 h-4 w-4" />
              Top Up Credits
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
