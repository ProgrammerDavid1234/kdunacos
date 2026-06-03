import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border bg-card/40">
      <div className="bg-grid absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="font-display text-2xl font-bold">
              <span className="text-foreground">KDU</span>
              <span className="text-primary">/</span>
              <span className="text-foreground">NACOS</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              National Association of Computing Students, KDU chapter. Building, writing, shipping.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { Icon: Twitter, href: "#" },
                { Icon: Linkedin, href: "#" },
                { Icon: Github, href: "#" },
                { Icon: Instagram, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="rounded-full border border-border bg-background p-2.5 text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
                  aria-label="social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">Explore</div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
              <li><Link to="/events" className="hover:text-primary">Events</Link></li>
              <li><Link to="/about" className="hover:text-primary">About</Link></li>
              <li><Link to="/submit" className="hover:text-primary">Submit a post</Link></li>
            </ul>
          </div>
          <div>
            <div className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">Community</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>code-of-conduct.md</li>
              <li>contributing.md</li>
              <li>discord.invite</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <div>© {new Date().getFullYear()} KDU NACOS. All rights reserved.</div>
          <div className="font-mono">
            Powered by <span className="text-primary">KDU NACOS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
