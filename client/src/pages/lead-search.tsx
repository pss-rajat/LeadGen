import { useState } from "react";
import LeadSearchForm from "@/components/LeadSearchForm";
import LeadResultsTable from "@/components/LeadResultsTable";

export default function LeadSearch() {
  const [showResults, setShowResults] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Search Leads</h1>
        <p className="text-muted-foreground mt-1">
          Find verified B2B leads with advanced filtering options
        </p>
      </div>

      <LeadSearchForm onSearch={() => setShowResults(true)} />

      {showResults && (
        <div className="mt-8">
          <LeadResultsTable />
        </div>
      )}
    </div>
  );
}
