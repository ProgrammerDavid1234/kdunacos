import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { excoMembers } from "@/data/mock";
import { Target, Eye, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — KDU NACOS" },
      { name: "description", content: "Our story, mission, and the exco running KDU NACOS." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden border-b border-border">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 md:py-32">
          <div className="font-mono text-xs uppercase tracking-widest text-primary">// about_nacos</div>
          <h1 className="mt-3 font-display text-5xl font-bold md:text-7xl">
            We are the <span className="text-primary text-glow">builders</span> of KDU.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Since 2014, the KDU chapter of NACOS has grown from 11 founding members in a single
            lecture hall into a 120-strong community of student engineers, designers, and
            researchers shipping real things.
          </p>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { Icon: Target, title: "Mission", body: "Empower every computing student at KDU with the skills, community, and confidence to build software that matters." },
            { Icon: Eye, title: "Vision", body: "A campus where shipping your first project is as normal as turning in an assignment." },
            { Icon: Sparkles, title: "Values", body: "Curiosity over credentials. Collaboration over competition. Shipping over speculation." },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-border bg-card p-7">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <c.Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* History timeline */}
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <h2 className="mb-10 font-display text-3xl font-bold">A short history</h2>
        <ol className="relative border-l border-border pl-6">
          {[
            { year: "2014", text: "11 students start a CS reading group. They call it NACOS-KDU." },
            { year: "2017", text: "First annual hackathon (CodeKDU). 6 teams. The trophy is a 3D-printed potato." },
            { year: "2021", text: "Launch the NACOS blog. First post: a 3000-word rant about Java generics." },
            { year: "2024", text: "Cross 100 members. Ship NACOS-Kit, our first open-source library." },
            { year: "2026", text: "You're here. Read, build, and ship with us." },
          ].map((e) => (
            <li key={e.year} className="mb-8 last:mb-0">
              <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-primary" />
              <div className="font-mono text-xs uppercase tracking-widest text-primary">{e.year}</div>
              <div className="mt-1 text-foreground/90">{e.text}</div>
            </li>
          ))}
        </ol>
      </section>

      {/* Exco grid */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-10">
          <div className="font-mono text-xs uppercase tracking-widest text-primary">// exco_2026</div>
          <h2 className="mt-2 font-display text-4xl font-bold">Meet the team</h2>
        </div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {excoMembers.map((m) => (
            <div key={m.name} className="group rounded-2xl border border-border bg-card p-5 card-hover hover:card-hover-on">
              <div className="aspect-square overflow-hidden rounded-xl border border-border bg-background">
                <img src={m.avatar} alt={m.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="mt-4">
                <div className="font-display font-semibold">{m.name}</div>
                <div className="mt-0.5 font-mono text-xs uppercase tracking-wider text-primary">{m.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
