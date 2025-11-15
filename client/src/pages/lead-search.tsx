import { useState } from "react";
import LeadSearchForm from "@/components/LeadSearchForm";
import LeadResultsTable from "@/components/LeadResultsTable";
import SearchLeadDemo from "@/components/SearchLeadDemo";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function LeadSearch() {
  const [showResults, setShowResults] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Search Leads</h1>
        <p className="text-muted-foreground mt-1">
          Find verified B2B leads and export or push them directly to your CRM
        </p>
      </div>

      <Tabs defaultValue="search" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="search" data-testid="tab-search">
            Search Leads
          </TabsTrigger>
          <TabsTrigger value="demo" data-testid="tab-demo">
            How to Use
          </TabsTrigger>
        </TabsList>
        <TabsContent value="search" className="mt-8 space-y-8">
          <LeadSearchForm onSearch={() => setShowResults(true)} />

          {showResults && (
            <div className="mt-8">
              <LeadResultsTable />
            </div>
          )}
        </TabsContent>
        <TabsContent value="demo" className="mt-8">
          <SearchLeadDemo />
        </TabsContent>
      </Tabs>
    </div>
  );
}
