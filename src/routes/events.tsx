import { createFileRoute } from "@tanstack/react-router";
import { Calendar, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { events } from "@/data/mock";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — KDU NACOS" },
      { name: "description", content: "Upcoming hackathons, workshops, and meetups from KDU NACOS." },
    ],
  }),
  component: Events,
});

function EventCard({ e }: { e: (typeof events)[number] }) {
  const d = new Date(e.date);
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card card-hover hover:card-hover-on">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={e.cover} alt={e.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
        <div className="absolute left-4 top-4 flex flex-col items-center rounded-xl border border-primary/40 bg-background/90 px-3 py-2 text-center backdrop-blur">
          <div className="font-mono text-[10px] uppercase tracking-widest text-primary">
            {d.toLocaleDateString("en", { month: "short" })}
          </div>
          <div className="font-display text-2xl font-bold leading-none">{d.getDate()}</div>
          <div className="font-mono text-[10px] text-muted-foreground">{d.getFullYear()}</div>
        </div>
        {e.upcoming && (
          <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary-foreground">
            Upcoming
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-bold transition-colors group-hover:text-primary">{e.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{e.description}</p>
        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <Calendar className="h-3.5 w-3.5" />
            {d.toLocaleDateString("en", { weekday: "short", month: "short", day: "numeric" })}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono">
            <MapPin className="h-3.5 w-3.5" /> {e.location}
          </span>
        </div>
      </div>
    </div>
  );
}

function Events() {
  const upcoming = events.filter((e) => e.upcoming);
  const past = events.filter((e) => !e.upcoming);
  return (
    <SiteLayout>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="font-mono text-xs uppercase tracking-widest text-primary">// events</div>
          <h1 className="mt-3 font-display text-5xl font-bold md:text-6xl">What's happening</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Hackathons, workshops, and meetups — open to all KDU students.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-8 font-display text-2xl font-bold">Upcoming</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((e) => <EventCard key={e.id} e={e} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <h2 className="mb-8 font-display text-2xl font-bold">Past events</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {past.map((e) => <EventCard key={e.id} e={e} />)}
        </div>
      </section>
    </SiteLayout>
  );
}
