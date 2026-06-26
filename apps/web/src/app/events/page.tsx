import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@devunity/ui";
import type { EventSummary } from "@devunity/types";
import { SiteHeader } from "../../components/site-header";
import { getPaginated } from "../../lib/api";

export const metadata = {
  title: "Events",
};

export default async function EventsPage() {
  const events = await getPaginated<EventSummary>("/api/v1/events");

  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Badge variant="success">Events</Badge>
        <h1 className="mt-4 font-display text-4xl font-semibold text-white">Workshops, hackathons, and sessions</h1>
        <p className="mt-3 max-w-2xl text-slate-400">
          Registration, QR attendance, schedules, certificates, galleries, feedback, organizers,
          volunteers, and countdowns are handled by the event engine.
        </p>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {(events?.items ?? []).map((event) => (
            <Card key={event.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle>{event.title}</CardTitle>
                  <Badge variant="neutral">{event.mode}</Badge>
                </div>
                <CardDescription>
                  {new Date(event.startsAt).toLocaleString()} {event.venue ? `at ${event.venue}` : ""}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-slate-400">
                {event.registeredCount} registered
              </CardContent>
            </Card>
          ))}
        </div>
        {events?.items.length === 0 || !events ? (
          <Card className="mt-8">
            <CardContent className="py-10 text-center text-sm text-slate-400">
              No published events are scheduled yet.
            </CardContent>
          </Card>
        ) : null}
      </section>
    </main>
  );
}
