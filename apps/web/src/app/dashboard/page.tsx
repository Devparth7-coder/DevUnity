import { SiteHeader } from "../../components/site-header";
import { MemberDashboard } from "../../components/dashboard/member-dashboard";

export const metadata = {
  title: "Member Dashboard",
};

export default function DashboardPage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <MemberDashboard />
    </main>
  );
}
