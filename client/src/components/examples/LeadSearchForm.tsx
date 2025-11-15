import LeadSearchForm from "../LeadSearchForm";

export default function LeadSearchFormExample() {
  return <LeadSearchForm onSearch={() => console.log("Search executed")} />;
}
