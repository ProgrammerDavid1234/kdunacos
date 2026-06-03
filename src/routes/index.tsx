import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { HeroSection } from "@/components/HeroSection";
import { PostCard } from "@/components/PostCard";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { posts, categories } from "@/data/mock";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KDU NACOS — Where Code Meets Community" },
      { name: "description", content: "The home of KDU's computing students. Read, build, and ship with us." },
    ],
  }),
  component: Index,
});

function Index() {
  const approved = posts.filter((p) => p.status !== "pending");
  const [featured, ...rest] = approved;

  return (
    <SiteLayout>
      <HeroSection />

      {/* Categories strip */}
      <section className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto px-6 py-5">
          <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Topics /
          </span>
          {categories.map((c) => (
            <Link
              key={c}
              to="/blog"
              search={{ q: "", cat: c }}
              className="shrink-0 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm font-medium text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured + latest grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <div className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">
              // latest_posts
            </div>
            <h2 className="font-display text-4xl font-bold md:text-5xl">From the community</h2>
          </div>
          <Link to="/blog" className="hidden items-center gap-2 text-sm text-primary hover:gap-3 transition-all md:inline-flex">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-3">
          <PostCard post={featured} featured />
          {rest.slice(0, 4).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <NewsletterSignup />
      </section>
    </SiteLayout>
  );
}
