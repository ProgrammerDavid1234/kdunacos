import { createFileRoute, Navigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, X, Trash2, FileText, Clock, Users, TrendingUp } from "lucide-react";
import { AdminLayout } from "@/components/AdminLayout";
import { CategoryBadge } from "@/components/CategoryBadge";
import { useAuth } from "@/lib/auth";
import { posts as initialPosts, findAuthor, type Post } from "@/data/mock";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Dashboard — KDU NACOS" }] }),
  component: AdminPage,
});

function AdminPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  if (!user) {
    return <Navigate to="/login" />;
  }
  if (user.role !== "admin") {
    return (
      <AdminLayout>
        <div className="rounded-2xl border border-border bg-card p-10 text-center">
          <h2 className="font-display text-2xl font-bold">Access denied</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            You need admin privileges to view this page.
          </p>
          <Link to="/" className="mt-5 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
            Back home
          </Link>
        </div>
      </AdminLayout>
    );
  }

  const setStatus = (slug: string, status: Post["status"]) =>
    setPosts((ps) => ps.map((p) => (p.slug === slug ? { ...p, status } : p)));
  const remove = (slug: string) => setPosts((ps) => ps.filter((p) => p.slug !== slug));

  const stats = [
    { label: "Total posts", value: posts.length, Icon: FileText, accent: "text-primary" },
    { label: "Pending review", value: posts.filter((p) => p.status === "pending").length, Icon: Clock, accent: "text-amber-300" },
    { label: "Members", value: 124, Icon: Users, accent: "text-cyan-300" },
    { label: "Views this month", value: "12.4k", Icon: TrendingUp, accent: "text-fuchsia-300" },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <div className="font-mono text-xs uppercase tracking-widest text-primary">// admin</div>
        <h1 className="mt-2 font-display text-4xl font-bold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Welcome back, {user.name}.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {s.label}
              </span>
              <s.Icon className={`h-4 w-4 ${s.accent}`} />
            </div>
            <div className="mt-3 font-display text-3xl font-bold">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-lg font-semibold">All posts</h2>
          <span className="font-mono text-xs text-muted-foreground">{posts.length} entries</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-background/50 text-left font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">Author</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => {
                const author = findAuthor(p.authorId);
                return (
                  <tr key={p.slug} className="border-t border-border hover:bg-accent/30">
                    <td className="max-w-xs truncate px-5 py-3 font-medium">{p.title}</td>
                    <td className="px-5 py-3 text-muted-foreground">{author.name}</td>
                    <td className="px-5 py-3"><CategoryBadge category={p.category} /></td>
                    <td className="px-5 py-3">
                      <StatusPill status={p.status ?? "approved"} />
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <IconBtn title="Approve" onClick={() => setStatus(p.slug, "approved")}>
                          <Check className="h-3.5 w-3.5" />
                        </IconBtn>
                        <IconBtn title="Reject" onClick={() => setStatus(p.slug, "rejected")}>
                          <X className="h-3.5 w-3.5" />
                        </IconBtn>
                        <IconBtn title="Delete" onClick={() => remove(p.slug)} danger>
                          <Trash2 className="h-3.5 w-3.5" />
                        </IconBtn>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

function StatusPill({ status }: { status: NonNullable<Post["status"]> }) {
  const map = {
    approved: "bg-primary/15 text-primary border-primary/30",
    pending: "bg-amber-400/15 text-amber-300 border-amber-400/30",
    rejected: "bg-rose-400/15 text-rose-300 border-rose-400/30",
  } as const;
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest ${map[status]}`}>
      {status}
    </span>
  );
}

function IconBtn({ children, onClick, title, danger }: { children: React.ReactNode; onClick: () => void; title: string; danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`rounded-lg border border-border bg-background p-2 transition-colors ${
        danger ? "hover:border-destructive/50 hover:text-destructive" : "hover:border-primary/50 hover:text-primary"
      }`}
    >
      {children}
    </button>
  );
}
