import BalanceCard from "@/components/BalanceCard";
import TransactionHistory from "@/components/TransactionHistory";

export default function Billing() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Billing</h1>
        <p className="text-muted-foreground mt-1">
          Manage your credits and view transaction history
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BalanceCard />
      </div>

      <TransactionHistory />
    </div>
  );
}
