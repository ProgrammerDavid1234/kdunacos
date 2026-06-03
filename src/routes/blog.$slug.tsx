import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Calendar, Clock, ArrowLeft, Twitter, Linkedin, Link2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { CategoryBadge } from "@/components/CategoryBadge";
import { AuthorCard } from "@/components/AuthorCard";
import { PostCard } from "@/components/PostCard";
import { findPost, findAuthor, posts, type Post } from "@/data/mock";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = findPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — KDU NACOS` },
          { name: "description", content: loaderData.post.excerpt },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:description", content: loaderData.post.excerpt },
          { property: "og:image", content: loaderData.post.cover },
          { name: "twitter:image", content: loaderData.post.cover },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-display text-4xl font-bold">Post not found</h1>
        <Link to="/blog" className="mt-6 inline-block text-primary">← Back to blog</Link>
      </div>
    </SiteLayout>
  ),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData() as { post: Post };
  const author = findAuthor(post.authorId);
  const related = posts.filter((p) => p.slug !== post.slug && p.category === post.category && p.status !== "pending").slice(0, 3);

  // Mock TOC from body paragraphs
  const toc = post.body.split("\n\n").slice(0, 4).map((p, i) => ({
    id: `s-${i}`,
    label: p.split(".")[0].slice(0, 50) + (p.length > 50 ? "…" : ""),
  }));

  return (
    <SiteLayout>
      {/* Cover */}
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden border-b border-border">
        <img src={post.cover} alt={post.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-4xl px-6 pb-10">
            <Link to="/blog" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
              <ArrowLeft className="h-4 w-4" /> Back to blog
            </Link>
            <CategoryBadge category={post.category} />
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-6xl">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <img src={author.avatar} alt={author.name} className="h-8 w-8 rounded-full border border-border" />
                <span className="font-medium text-foreground">{author.name}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(post.date).toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric" })}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Clock className="h-3.5 w-3.5" /> {post.readTime} min read
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1fr_220px]">
          <article className="prose-invert max-w-none">
            <p className="text-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>
            {post.body.split("\n\n").map((para, i) => (
              <p key={i} id={`s-${i}`} className="mt-6 text-base leading-relaxed text-foreground/90">
                {para}
              </p>
            ))}
            <div className="mt-10 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
                  #{t}
                </span>
              ))}
            </div>

            {/* Share */}
            <div className="mt-10 flex items-center gap-3 border-t border-border pt-6">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Share</span>
              {[Twitter, Linkedin, Link2].map((Icon, i) => (
                <button key={i} className="rounded-full border border-border p-2 text-muted-foreground hover:border-primary/50 hover:text-primary">
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>

            {/* Author */}
            <div className="mt-12">
              <AuthorCard author={author} />
            </div>

            {/* Comments (UI only) */}
            <div className="mt-12">
              <h3 className="font-display text-2xl font-bold">Comments</h3>
              <div className="mt-5 rounded-2xl border border-border bg-card p-5">
                <textarea
                  rows={3}
                  placeholder="Write a comment…"
                  className="w-full resize-none rounded-lg border border-border bg-background p-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <div className="mt-3 flex justify-end">
                  <button className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground">
                    Post
                  </button>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="rounded-2xl border border-border bg-card/60 p-5">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary/20" />
                      <div>
                        <div className="text-sm font-medium">Student {i}</div>
                        <div className="font-mono text-xs text-muted-foreground">2 days ago</div>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-foreground/90">
                      Great post! Bookmarked for our next NACOS meetup.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* TOC */}
          <aside className="hidden md:block">
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-5">
              <div className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
                // contents
              </div>
              <ul className="space-y-2 text-sm">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="block text-muted-foreground hover:text-primary">
                      {t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <h3 className="mb-8 font-display text-3xl font-bold">More from {post.category}</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
