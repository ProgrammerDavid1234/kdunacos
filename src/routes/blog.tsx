import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { PostCard } from "@/components/PostCard";
import { posts, categories, type Category } from "@/data/mock";

type Search = { q?: string; cat?: Category | "All" };

export const Route = createFileRoute("/blog")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s.q === "string" ? s.q : "",
    cat: (typeof s.cat === "string" ? (s.cat as Search["cat"]) : "All"),
  }),
  head: () => ({
    meta: [
      { title: "Blog — KDU NACOS" },
      { name: "description", content: "Articles, tutorials, and stories from KDU's computing students." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const initial = Route.useSearch();
  const [q, setQ] = useState(initial.q || "");
  const [cat, setCat] = useState<Category | "All">(initial.cat || "All");

  const visible = useMemo(() => {
    return posts
      .filter((p) => p.status !== "pending")
      .filter((p) => (cat === "All" ? true : p.category === cat))
      .filter((p) =>
        !q
          ? true
          : (p.title + p.excerpt + p.tags.join(" ")).toLowerCase().includes(q.toLowerCase()),
      );
  }, [q, cat]);

  return (
    <SiteLayout>
      <section className="border-b border-border">
        <div className="bg-grid absolute inset-x-0 h-64 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="font-mono text-xs uppercase tracking-widest text-primary">// blog</div>
          <h1 className="mt-3 font-display text-5xl font-bold md:text-6xl">The Feed</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Everything our members are reading, writing, and shipping.
          </p>

          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search posts, tags…"
                className="w-full rounded-full border border-border bg-card pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(["All", ...categories] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c as Category | "All")}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                    cat === c
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-primary"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card/40 p-16 text-center">
            <div className="font-display text-2xl">Nothing here yet</div>
            <p className="mt-2 text-sm text-muted-foreground">Try a different category or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
