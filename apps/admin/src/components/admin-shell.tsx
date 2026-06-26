import {
  Activity,
  BarChart3,
  Bell,
  FileCheck2,
  Gauge,
  Megaphone,
  Settings,
  Shield,
  Trophy,
  Users,
} from "lucide-react";
import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, Progress } from "@devunity/ui";

const modules = [
  { title: "User Management", icon: Users, description: "Members, mentors, visitors, account state, and onboarding." },
  { title: "Role Management", icon: Shield, description: "RBAC, permissions, leadership capabilities, and audits." },
  { title: "Project Approval", icon: FileCheck2, description: "Review submissions, approve showcases, and request changes." },
  { title: "Event Management", icon: Activity, description: "Schedules, volunteers, QR attendance, certificates, and feedback." },
  { title: "Leaderboard Control", icon: Trophy, description: "Contribution weights, snapshots, rank movement, and badges." },
  { title: "Announcements", icon: Megaphone, description: "Broadcast updates to members, teams, and event registrants." },
  { title: "Analytics", icon: BarChart3, description: "Growth, contribution, project, event, and GitHub trend reporting." },
  { title: "Settings", icon: Settings, description: "Platform configuration, integrations, security, and delivery." },
];

export function AdminShell() {
  return (
    <main className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-slate-950/90 p-5 lg:block">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
            <Gauge className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="font-display text-base font-semibold">DevUnity Admin</div>
            <div className="text-xs text-slate-500">Control plane</div>
          </div>
        </div>
        <nav className="mt-8 space-y-1" aria-label="Admin navigation">
          {modules.slice(0, 8).map((module) => (
            <a
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
              href={`#${module.title.toLowerCase().replaceAll(" ", "-")}`}
              key={module.title}
            >
              <module.icon className="h-4 w-4" aria-hidden="true" />
              {module.title}
            </a>
          ))}
        </nav>
      </aside>

      <section className="lg:pl-72">
        <div className="border-b border-white/10 bg-slate-950/80 px-4 py-5 backdrop-blur sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <Badge variant="violet">Admin Panel</Badge>
              <h1 className="mt-3 font-display text-3xl font-semibold">Operations dashboard</h1>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
              <Bell className="h-4 w-4 text-cyan-200" aria-hidden="true" />
              <span className="text-sm text-slate-300">No critical alerts</span>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { label: "Platform Health", value: "100%", progress: 100 },
              { label: "Moderation Queue", value: "0", progress: 0 },
              { label: "Approval SLA", value: "Ready", progress: 76 },
            ].map((item) => (
              <Card key={item.label}>
                <CardHeader>
                  <CardDescription>{item.label}</CardDescription>
                  <CardTitle className="font-mono text-2xl">{item.value}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress value={item.progress} />
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {modules.map((module) => (
              <Card id={module.title.toLowerCase().replaceAll(" ", "-")} key={module.title}>
                <CardHeader>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                    <module.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle>{module.title}</CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Audit Logs</CardTitle>
              <CardDescription>Privileged actions and sensitive workflow changes stream here.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-white/10">
                {["Actor", "Action", "Target", "Severity", "Time"].map((heading) => (
                  <span
                    className="inline-flex w-1/5 border-b border-white/10 px-4 py-3 text-xs font-medium uppercase text-slate-500"
                    key={heading}
                  >
                    {heading}
                  </span>
                ))}
                <div className="px-4 py-8 text-center text-sm text-slate-400">
                  No audit entries have been recorded yet.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
