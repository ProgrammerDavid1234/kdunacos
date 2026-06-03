import { Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { CategoryBadge } from "./CategoryBadge";
import { findAuthor, type Post } from "@/data/mock";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const author = findAuthor(post.authorId);
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className={`group card-hover hover:card-hover-on relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card ${
        featured ? "md:col-span-2 md:row-span-2" : ""
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <img
          src={post.cover}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
        <div className="absolute left-4 top-4">
          <CategoryBadge category={post.category} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3
          className={`font-display font-semibold leading-tight text-foreground transition-colors group-hover:text-primary ${
            featured ? "text-2xl md:text-3xl" : "text-lg"
          }`}
        >
          {post.title}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <img src={author.avatar} alt={author.name} className="h-7 w-7 rounded-full border border-border" />
            <span className="font-medium text-foreground">{author.name}</span>
          </div>
          <div className="flex items-center gap-3 font-mono">
            <span>{new Date(post.date).toLocaleDateString("en", { month: "short", day: "numeric" })}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {post.readTime}m
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
