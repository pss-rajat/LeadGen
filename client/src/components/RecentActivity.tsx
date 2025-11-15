import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const recentTransactions = [
  { date: "2025-11-14", description: "Lead Search (100 leads)", amount: "-$5.00", type: "debit" },
  { date: "2025-11-13", description: "AI Bot Script #1 Subscription", amount: "-$500.00", type: "debit" },
  { date: "2025-11-12", description: "Top-up via Visa ****2411", amount: "+$100.00", type: "credit" },
  { date: "2025-11-10", description: "Lead Search (100 leads)", amount: "-$5.00", type: "debit" },
  { date: "2025-11-09", description: "AI Bot Script #2 Subscription", amount: "-$500.00", type: "debit" },
];

export default function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Type</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentTransactions.map((transaction, index) => (
              <TableRow key={index} data-testid={`row-transaction-${index}`}>
                <TableCell className="text-sm text-muted-foreground">{transaction.date}</TableCell>
                <TableCell className="text-sm">{transaction.description}</TableCell>
                <TableCell className={`text-right text-sm font-medium ${transaction.type === 'credit' ? 'text-chart-2' : 'text-foreground'}`}>
                  {transaction.amount}
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant={transaction.type === 'credit' ? 'default' : 'secondary'}>
                    {transaction.type}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
