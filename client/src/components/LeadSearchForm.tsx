import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Search } from "lucide-react";

export default function LeadSearchForm({ onSearch }: { onSearch?: () => void }) {
  const [industry, setIndustry] = useState("");
  const [country, setCountry] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [keywords, setKeywords] = useState("");

  const handleSearch = () => {
    console.log("Search triggered", { industry, country, jobTitle, keywords });
    onSearch?.();
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Search for Leads</CardTitle>
        <CardDescription>
          Define your search criteria to find 100 verified B2B leads
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="industry">Industry</Label>
          <Select value={industry} onValueChange={setIndustry}>
            <SelectTrigger id="industry" data-testid="select-industry">
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="finance">Finance</SelectItem>
              <SelectItem value="healthcare">Healthcare</SelectItem>
              <SelectItem value="manufacturing">Manufacturing</SelectItem>
              <SelectItem value="retail">Retail</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country / Region</Label>
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger id="country" data-testid="select-country">
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="uk">United Kingdom</SelectItem>
              <SelectItem value="uae">United Arab Emirates</SelectItem>
              <SelectItem value="sg">Singapore</SelectItem>
              <SelectItem value="au">Australia</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="job-title">Job Title / Role</Label>
          <Input
            id="job-title"
            placeholder="e.g., CEO, Marketing Manager, VP Sales"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            data-testid="input-job-title"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="keywords">Keywords (optional)</Label>
          <Textarea
            id="keywords"
            placeholder="Additional search terms or company characteristics"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            data-testid="input-keywords"
          />
        </div>

        <div className="p-4 bg-muted rounded-md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Current balance:</span>
            <span className="text-lg font-semibold text-foreground">$125.00</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full py-6 text-lg"
          onClick={handleSearch}
          data-testid="button-search-leads"
        >
          <Search className="mr-2 h-5 w-5" />
          Search 100 Leads — $5
        </Button>
      </CardFooter>
    </Card>
  );
}
