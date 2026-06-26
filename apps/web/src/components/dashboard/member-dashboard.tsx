import { Activity, Award, Bell, Code2, GitBranch, ShieldCheck, Trophy } from "lucide-react";
import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, Progress } from "@devunity/ui";

const dashboardSections = [
  { title: "Projects", value: "0", icon: GitBranch },
  { title: "Certificates", value: "0", icon: Award },
  { title: "Attendance", value: "0%", icon: ShieldCheck },
  { title: "Tasks", value: "0", icon: Code2 },
];

export function MemberDashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <Badge variant="violet">Member Dashboard</Badge>
          <h1 className="mt-4 font-display text-4xl font-semibold text-white">Your DevUnity workspace</h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Profile, contribution score, rank, projects, certificates, attendance, tasks,
            notifications, activity, GitHub stats, badges, and achievements share one dashboard.
          </p>
        </div>
        <Card className="min-w-64 p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Contribution Score</span>
            <Trophy className="h-4 w-4 text-cyan-200" aria-hidden="true" />
          </div>
          <div className="mt-3 font-mono text-3xl font-semibold text-white">0</div>
          <Progress className="mt-4" value={0} />
        </Card>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dashboardSections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardDescription>{section.title}</CardDescription>
                <section.icon className="h-4 w-4 text-cyan-200" aria-hidden="true" />
              </div>
              <CardTitle className="font-mono text-2xl">{section.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Contribution Graph</CardTitle>
            <CardDescription>Daily contribution intensity appears here after activity is recorded.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-12 gap-2">
              {Array.from({ length: 84 }, (_, index) => (
                <div
                  className="aspect-square rounded-sm border border-white/5 bg-white/[0.035]"
                  key={index}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activity Feed</CardTitle>
            <CardDescription>Notifications, project updates, event actions, and rank changes.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex min-h-48 flex-col items-center justify-center rounded-lg border border-dashed border-white/10 bg-slate-950/35 text-center">
              <Activity className="h-8 w-8 text-slate-500" aria-hidden="true" />
              <p className="mt-3 text-sm text-slate-400">No member activity has been recorded yet.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {["GitHub Activity", "Coding Statistics", "Badges and Achievements"].map((title) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>Connect your account and start contributing to populate this panel.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-28 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                <Bell className="h-6 w-6 text-slate-500" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
