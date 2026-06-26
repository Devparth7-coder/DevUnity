import Link from "next/link";
import { ArrowRight, CalendarDays, CircuitBoard, Sparkles, Trophy, Users } from "lucide-react";
import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, buttonVariants } from "@devunity/ui";
import { SiteHeader } from "../components/site-header";
import { HeroScene } from "../components/landing/hero-scene";
import { LandingMotion } from "../components/landing/landing-motion";
import { StatStrip } from "../components/landing/stat-strip";
import { getPlatformOverview } from "../lib/api";

const achievements = [
  "Project approval workflows for technical showcases",
  "Contribution scoring across events, GitHub, blogs, and mentoring",
  "QR attendance and certificate verification pipeline",
  "Realtime chat channels for teams and project squads",
];

const sponsors = ["GitHub", "Vercel", "MongoDB", "Cloudinary", "Redis"];

const testimonials = [
  {
    quote:
      "DevUnity gives every member a clear path from learning to shipping. The product thinking feels serious and motivating.",
    name: "Club Mentor",
  },
  {
    quote:
      "The leaderboard makes contribution visible without turning collaboration into noise. That balance matters.",
    name: "Project Contributor",
  },
];

export default async function HomePage() {
  const overview = await getPlatformOverview();
  const stats = [
    { label: "Members", value: overview?.stats.members ?? "Live" },
    { label: "Active Projects", value: overview?.stats.activeProjects ?? "API" },
    { label: "Events Hosted", value: overview?.stats.eventsHosted ?? "Ready" },
    { label: "Certificates Issued", value: overview?.stats.certificatesIssued ?? "Secure" },
  ];

  return (
    <main className="min-h-screen overflow-hidden">
      <SiteHeader />
      <LandingMotion>
        <section className="relative flex min-h-screen items-center pt-16">
          <div className="mesh-grid absolute inset-0" aria-hidden="true" />
          <HeroScene />
          <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <div className="max-w-3xl">
              <Badge data-landing-reveal variant="violet">
                DevUnity Tech Club Platform
              </Badge>
              <h1
                data-landing-reveal
                className="mt-6 font-display text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl"
              >
                Build, learn, lead, and ship together.
              </h1>
              <p data-landing-reveal className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                A professional club operating system for members, projects, events, leaderboards,
                blogs, AI assistance, chat, certificates, and analytics.
              </p>
              <div data-landing-reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link className={buttonVariants({ variant: "default", size: "lg" })} href="/dashboard">
                  Open Dashboard
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link className={buttonVariants({ variant: "outline", size: "lg" })} href="/projects">
                  Explore Projects
                </Link>
              </div>
            </div>
            <Card data-landing-reveal className="self-end">
              <CardHeader>
                <CardTitle>Leadership Console</CardTitle>
                <CardDescription>Operational clarity for the DevUnity team.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {(overview?.leadership ?? [
                  { role: "President", name: "Dev Parth" },
                  { role: "Vice President", name: "Hariom Yadav" },
                  { role: "Tech Head", name: "Devansh Kumar Yadav" },
                  { role: "Design Lead", name: "Avanish Kumar" },
                ]).map((leader) => (
                  <div
                    className="flex items-center justify-between rounded-md border border-white/10 bg-slate-950/45 px-3 py-3"
                    key={leader.role}
                  >
                    <span className="text-sm text-slate-400">{leader.role}</span>
                    <span className="text-sm font-semibold text-white">{leader.name}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="relative z-10 mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <StatStrip stats={stats} />
        </section>

        <section className="border-y border-white/10 bg-slate-950/60 py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
            {[
              { icon: CircuitBoard, title: "Project Showcase", body: "Architecture, roadmaps, contributors, deployments, docs, comments, likes, and bookmarks." },
              { icon: CalendarDays, title: "Event Engine", body: "Registration, QR attendance, schedules, certificates, galleries, feedback, and organizers." },
              { icon: Trophy, title: "Live Leaderboard", body: "Weekly, monthly, semester, and overall rankings with contribution source breakdowns." },
            ].map((item) => (
              <Card className="p-1" key={item.title}>
                <CardHeader>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.body}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-24 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <Badge>Achievements</Badge>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white">A club platform with real operating depth.</h2>
            <p className="mt-4 leading-7 text-slate-400">
              DevUnity combines the polished feel of modern developer tools with the governance and
              analytics a fast-growing technical club needs.
            </p>
          </div>
          <div className="grid gap-3">
            {achievements.map((achievement) => (
              <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4" key={achievement}>
                <Sparkles className="mt-0.5 h-5 w-5 flex-none text-cyan-200" aria-hidden="true" />
                <span className="text-sm leading-6 text-slate-200">{achievement}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name}>
                <CardContent className="pt-5">
                  <p className="text-lg leading-8 text-slate-200">"{testimonial.quote}"</p>
                  <div className="mt-5 text-sm font-semibold text-cyan-100">{testimonial.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Users className="h-5 w-5 text-slate-400" aria-hidden="true" />
            {sponsors.map((sponsor) => (
              <Badge key={sponsor} variant="neutral">
                {sponsor}
              </Badge>
            ))}
          </div>
        </section>
      </LandingMotion>
      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-500">
        DevUnity Tech Club Platform. Built for builders who keep showing up.
      </footer>
    </main>
  );
}
