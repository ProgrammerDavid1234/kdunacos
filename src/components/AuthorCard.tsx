import type { Author } from "@/data/mock";

export function AuthorCard({ author }: { author: Author }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
      <img src={author.avatar} alt={author.name} className="h-14 w-14 rounded-full border border-border" />
      <div>
        <div className="font-display text-lg font-semibold text-foreground">{author.name}</div>
        <div className="font-mono text-xs uppercase tracking-wider text-primary">{author.role}</div>
        <p className="mt-2 text-sm text-muted-foreground">{author.bio}</p>
      </div>
    </div>
  );
}
