import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";

const transactions = [
  { date: "2025-11-14", description: "Lead Search (100 leads)", amount: "-$5.00", type: "Debit" },
  { date: "2025-11-13", description: "AI Bot Script #1 Subscription", amount: "-$500.00", type: "Debit" },
  { date: "2025-11-12", description: "Top-up via Visa ****2411", amount: "+$100.00", type: "Credit" },
  { date: "2025-11-10", description: "Lead Search (100 leads)", amount: "-$5.00", type: "Debit" },
  { date: "2025-11-09", description: "AI Bot Script #2 Subscription", amount: "-$500.00", type: "Debit" },
  { date: "2025-11-08", description: "Top-up via Mastercard ****7893", amount: "+$250.00", type: "Credit" },
  { date: "2025-11-05", description: "Lead Search (100 leads)", amount: "-$5.00", type: "Debit" },
  { date: "2025-11-03", description: "Lead Search (100 leads)", amount: "-$5.00", type: "Debit" },
];

export default function TransactionHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction History</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Type</TableHead>
              <TableHead className="text-right">Invoice</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction, index) => (
              <TableRow key={index} data-testid={`row-transaction-${index}`}>
                <TableCell className="text-sm text-muted-foreground">{transaction.date}</TableCell>
                <TableCell className="text-sm">{transaction.description}</TableCell>
                <TableCell className={`text-right text-sm font-medium ${transaction.type === 'Credit' ? 'text-chart-2' : 'text-foreground'}`}>
                  {transaction.amount}
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant={transaction.type === 'Credit' ? 'default' : 'secondary'}>
                    {transaction.type}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" data-testid={`button-invoice-${index}`}>
                    <Download className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
