import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — KDU NACOS" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  return (
    <SiteLayout>
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-6 py-16">
        <div className="font-mono text-xs uppercase tracking-widest text-primary">// login</div>
        <h1 className="mt-2 font-display text-4xl font-bold">Welcome back</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Tip: <code className="text-primary">admin@nacos.kdu</code> + any password = admin access.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (login(email, pw)) {
              navigate({ to: email.toLowerCase() === "admin@nacos.kdu" ? "/admin" : "/" });
            } else setErr("Please fill in both fields.");
          }}
          className="mt-8 space-y-4 rounded-3xl border border-border bg-card p-7"
        >
          {err && <div className="rounded-lg bg-destructive/15 px-3 py-2 text-sm text-destructive">{err}</div>}
          <label className="block">
            <span className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-muted-foreground">Password</span>
            <input value={pw} onChange={(e) => setPw(e.target.value)} required type="password" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </label>
          <button type="submit" className="w-full rounded-full bg-primary py-3 font-medium text-primary-foreground transition-all hover:shadow-[0_0_30px_-5px_var(--glow)]">
            Sign in
          </button>
          <p className="text-center text-xs text-muted-foreground">
            No account? <Link to="/submit" className="text-primary">Join NACOS →</Link>
          </p>
        </form>
      </div>
    </SiteLayout>
  );
}
