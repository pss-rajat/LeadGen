import DashboardStats from "@/components/DashboardStats";
import QuickActions from "@/components/QuickActions";
import RecentActivity from "@/components/RecentActivity";

// 👇 Add these imports
import OnboardingTour from "@/components/OnboardingTour";
import { useOnboarding } from "@/hooks/useOnboarding";

export default function Dashboard() {
  const { visible, markSeen, reset } = useOnboarding();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's an overview of your account.
          </p>
        </div>

        {/* Optional: Manual "Help / Demo" button */}
        <button
          onClick={reset}
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          Help / Demo
        </button>
      </div>

      <DashboardStats />
      <QuickActions />
      <RecentActivity />

      {/* 👇 Add the OnboardingTour modal */}
      <OnboardingTour open={visible} onClose={markSeen} />
    </div>
  );
}
