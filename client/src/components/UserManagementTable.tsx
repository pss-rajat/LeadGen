import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreVertical } from "lucide-react";

const users = [
  { email: "john@techventure.com", balance: "$45.00", totalSpent: "$1,250", lastActive: "2 hours ago", status: "Active" },
  { email: "sarah@growthsol.com", balance: "$125.00", totalSpent: "$2,500", lastActive: "1 day ago", status: "Active" },
  { email: "michael@startsmart.com", balance: "$0.00", totalSpent: "$500", lastActive: "3 days ago", status: "Inactive" },
  { email: "emma@innovation.io", balance: "$200.00", totalSpent: "$3,750", lastActive: "5 hours ago", status: "Active" },
  { email: "david@digital.co", balance: "$15.00", totalSpent: "$850", lastActive: "12 hours ago", status: "Active" },
];

export default function UserManagementTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Management</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead className="text-right">Balance</TableHead>
              <TableHead className="text-right">Total Spent</TableHead>
              <TableHead>Last Active</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user, index) => (
              <TableRow key={index} data-testid={`row-user-${index}`}>
                <TableCell className="font-medium">{user.email}</TableCell>
                <TableCell className="text-right font-mono">{user.balance}</TableCell>
                <TableCell className="text-right font-mono">{user.totalSpent}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{user.lastActive}</TableCell>
                <TableCell>
                  <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}>
                    {user.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" data-testid={`button-user-actions-${index}`}>
                    <MoreVertical className="h-4 w-4" />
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
