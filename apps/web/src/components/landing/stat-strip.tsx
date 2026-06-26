import { Card } from "@devunity/ui";

export function StatStrip({
  stats,
}: {
  stats: Array<{
    label: string;
    value: string | number;
  }>;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card className="p-5" key={stat.label}>
          <div className="font-mono text-2xl font-semibold text-white">{stat.value}</div>
          <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
        </Card>
      ))}
    </div>
  );
}
