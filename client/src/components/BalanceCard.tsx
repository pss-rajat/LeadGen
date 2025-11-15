import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, Plus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { useState } from "react";

const topUpAmounts = [25, 50, 100, 250, 500];

export default function BalanceCard() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  return (
    <Card className="md:col-span-2">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4 space-y-0">
        <CardTitle>Account Balance</CardTitle>
        <Dialog>
          <DialogTrigger asChild>
            <Button data-testid="button-top-up-credits">
              <Plus className="mr-2 h-4 w-4" />
              Top Up Credits
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Top Up Credits</DialogTitle>
              <DialogDescription>
                Select an amount to add to your account balance
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 pt-4">
              <div className="grid grid-cols-3 gap-3">
                {topUpAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`p-4 rounded-md border-2 transition-all hover-elevate ${
                      selectedAmount === amount
                        ? "border-primary bg-primary/10"
                        : "border-border"
                    }`}
                    data-testid={`button-amount-${amount}`}
                  >
                    <div className="text-2xl font-bold text-foreground">${amount}</div>
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Custom Amount</label>
                <div className="flex gap-2">
                  <span className="flex items-center justify-center w-10 text-muted-foreground">$</span>
                  <input
                    type="number"
                    placeholder="Enter amount"
                    className="flex-1 px-3 py-2 bg-background border border-input rounded-md"
                    onChange={(e) => setSelectedAmount(Number(e.target.value))}
                    data-testid="input-custom-amount"
                  />
                </div>
              </div>
              <Button className="w-full" disabled={!selectedAmount} data-testid="button-confirm-topup">
                Add ${selectedAmount || 0} to Balance
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-md bg-primary/10 flex items-center justify-center">
            <DollarSign className="h-8 w-8 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Available Credits</p>
            <p className="text-4xl font-bold text-foreground">$125.00</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
