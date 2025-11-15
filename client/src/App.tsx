import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import LandingPage from "@/pages/landing-page";
import Dashboard from "@/pages/dashboard";
import LeadSearch from "@/pages/lead-search";
import AIBots from "@/pages/ai-bots";
import Billing from "@/pages/billing";
import Integrations from "@/pages/integrations";
import Admin from "@/pages/admin";
import NotFound from "@/pages/not-found";

function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const style = {
    "--sidebar-width": "16rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b border-border bg-background">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/dashboard">
        <AuthenticatedLayout>
          <Dashboard />
        </AuthenticatedLayout>
      </Route>
      <Route path="/leads">
        <AuthenticatedLayout>
          <LeadSearch />
        </AuthenticatedLayout>
      </Route>
      <Route path="/bots">
        <AuthenticatedLayout>
          <AIBots />
        </AuthenticatedLayout>
      </Route>
      <Route path="/billing">
        <AuthenticatedLayout>
          <Billing />
        </AuthenticatedLayout>
      </Route>
      <Route path="/integrations">
        <AuthenticatedLayout>
          <Integrations />
        </AuthenticatedLayout>
      </Route>
      <Route path="/admin">
        <AuthenticatedLayout>
          <Admin />
        </AuthenticatedLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
