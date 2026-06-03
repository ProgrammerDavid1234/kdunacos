import type { Category } from "@/data/mock";

const colorMap: Record<Category, string> = {
  Tech: "bg-primary/15 text-primary border-primary/30",
  Events: "bg-fuchsia-400/15 text-fuchsia-300 border-fuchsia-400/30",
  Projects: "bg-cyan-400/15 text-cyan-300 border-cyan-400/30",
  Careers: "bg-amber-400/15 text-amber-300 border-amber-400/30",
  "Campus Life": "bg-rose-400/15 text-rose-300 border-rose-400/30",
};

export function CategoryBadge({ category, className = "" }: { category: Category; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-mono uppercase tracking-wider ${colorMap[category]} ${className}`}
    >
      {category}
    </span>
  );
}
