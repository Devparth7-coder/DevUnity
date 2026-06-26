import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@devunity/ui";
import type { LeaderboardEntry } from "@devunity/types";
import { SiteHeader } from "../../components/site-header";
import { fetchJson } from "../../lib/api";

export const metadata = {
  title: "Leaderboard",
};

export default async function LeaderboardPage() {
  const leaderboard = await fetchJson<{
    entries: LeaderboardEntry[];
  }>("/api/v1/leaderboard").catch(() => null);
  const entries = leaderboard?.data?.entries ?? [];

  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Badge variant="warning">Real-time Rankings</Badge>
        <h1 className="mt-4 font-display text-4xl font-semibold text-white">Contribution leaderboard</h1>
        <p className="mt-3 max-w-2xl text-slate-400">
          Weekly, monthly, semester, and overall scoring across projects, events, GitHub,
          mentoring, blogs, attendance, and innovation.
        </p>
        <Card className="mt-8 overflow-hidden">
          <CardHeader>
            <CardTitle>Overall Rank</CardTitle>
            <CardDescription>Live rank changes appear after leaderboard snapshots are generated.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-white/10">
              {entries.map((entry) => (
                <div className="grid grid-cols-[64px_1fr_auto] items-center gap-4 py-4" key={entry.userId}>
                  <div className="font-mono text-xl font-semibold text-cyan-100">#{entry.rank}</div>
                  <div>
                    <div className="font-medium text-white">{entry.name}</div>
                    <div className="text-sm text-slate-500">@{entry.username}</div>
                  </div>
                  <div className="font-mono text-sm text-white">{entry.score}</div>
                </div>
              ))}
              {entries.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400">
                  No contribution logs have been recorded yet.
                </div>
              ) : null}
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
