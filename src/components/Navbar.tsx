import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Moon, Sun, LogOut, LayoutDashboard } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useAuth } from "@/lib/auth";

const nav = [
  { to: "/", label: "Home" },
  { to: "/blog", label: "Blog" },
  { to: "/events", label: "Events" },
  { to: "/about", label: "About" },
  { to: "/submit", label: "Submit" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          <span className="text-foreground">KDU</span>
          <span className="text-primary">/</span>
          <span className="text-foreground">NACOS</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => {
            const active = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {n.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={toggle}
            className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm hover:border-primary/50 hover:text-primary"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" /> Dashboard
                </Link>
              )}
              <button
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground"
              >
                <LogOut className="h-3.5 w-3.5" /> Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_0_24px_-4px_var(--glow)]"
            >
              Login
            </Link>
          )}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-full border border-border p-2 md:hidden"
          aria-label="Menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="space-y-1 px-4 py-4">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-accent"
              >
                {n.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <button onClick={toggle} className="flex-1 rounded-lg border border-border py-2 text-sm">
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </button>
              {user ? (
                <button onClick={logout} className="flex-1 rounded-lg bg-primary py-2 text-sm font-medium text-primary-foreground">
                  Logout
                </button>
              ) : (
                <Link to="/login" onClick={() => setOpen(false)} className="flex-1 rounded-lg bg-primary py-2 text-center text-sm font-medium text-primary-foreground">
                  Login
                </Link>
              )}
            </div>
            {user?.role === "admin" && (
              <Link to="/admin" onClick={() => setOpen(false)} className="block rounded-lg border border-border px-3 py-2 text-sm">
                Dashboard
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
