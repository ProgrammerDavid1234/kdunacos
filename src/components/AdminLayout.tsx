import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { LayoutDashboard, FileText, Users, Settings } from "lucide-react";
import { Navbar } from "./Navbar";

const items = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/admin", label: "Posts", icon: FileText, exact: false },
] as const;

export function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-[220px_1fr]">
        <aside className="hidden h-fit rounded-2xl border border-border bg-card p-4 md:block">
          <div className="mb-3 px-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Admin
          </div>
          <nav className="space-y-1">
            {items.map((i) => {
              const active = pathname === i.to;
              return (
                <Link
                  key={i.label}
                  to={i.to}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  <i.icon className="h-4 w-4" />
                  {i.label}
                </Link>
              );
            })}
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" /> Members
            </div>
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground">
              <Settings className="h-4 w-4" /> Settings
            </div>
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
