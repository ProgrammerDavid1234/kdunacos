import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Animated background */}
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl animate-pulse-glow" />
        <div className="absolute right-1/4 top-2/3 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl animate-pulse-glow [animation-delay:1s]" />
      </div>
      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="absolute block h-1 w-1 rounded-full bg-primary animate-float"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 5) * 0.7}s`,
              opacity: 0.4 + (i % 3) * 0.2,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center md:py-36">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-primary animate-fade-up">
          <Sparkles className="h-3.5 w-3.5" />
          KDU · National Association of Computing Students
        </span>

        <h1 className="max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-7xl animate-fade-up [animation-delay:80ms]">
          Where <span className="text-primary text-glow">Code</span> Meets{" "}
          <span className="relative inline-block">
            Community
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
              <path d="M2 5 Q 100 -2 198 5" stroke="currentColor" className="text-primary" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-muted-foreground animate-fade-up [animation-delay:160ms]">
          Stories, projects, and events from the students building the future of computing at KDU.
          Written by us. For us.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-up [animation-delay:240ms]">
          <Link
            to="/blog"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:shadow-[0_0_40px_-5px_var(--glow)]"
          >
            Read the blog
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/submit"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 font-medium text-foreground backdrop-blur transition-colors hover:border-primary/50 hover:text-primary"
          >
            Submit a post
          </Link>
        </div>

        <div className="mt-16 grid w-full max-w-3xl grid-cols-3 gap-6 border-t border-border pt-10 animate-fade-up [animation-delay:320ms]">
          {[
            { k: "120+", v: "Members" },
            { k: "40+", v: "Articles" },
            { k: "12", v: "Events / year" },
          ].map((s) => (
            <div key={s.v} className="text-center">
              <div className="font-display text-3xl font-bold text-primary md:text-4xl">{s.k}</div>
              <div className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
