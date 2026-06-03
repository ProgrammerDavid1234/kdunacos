import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Upload, Check } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { categories } from "@/data/mock";

export const Route = createFileRoute("/submit")({
  head: () => ({
    meta: [
      { title: "Submit a post — KDU NACOS" },
      { name: "description", content: "Share your story with the NACOS community." },
    ],
  }),
  component: Submit,
});

function Submit() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-2xl px-6 py-32 text-center">
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Check className="h-7 w-7" />
          </div>
          <h1 className="font-display text-4xl font-bold">Draft submitted!</h1>
          <p className="mt-3 text-muted-foreground">
            Our editors will review your post and get back to you within 48 hours.
          </p>
          <button onClick={() => setDone(false)} className="mt-6 rounded-full border border-border px-5 py-2.5 text-sm hover:border-primary/50">
            Submit another
          </button>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="border-b border-border">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <div className="font-mono text-xs uppercase tracking-widest text-primary">// submit_post</div>
          <h1 className="mt-3 font-display text-5xl font-bold">Got something to share?</h1>
          <p className="mt-4 text-muted-foreground">
            Tutorials, project recaps, hot takes — we publish member work weekly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-14">
        <form
          onSubmit={(e) => { e.preventDefault(); setDone(true); }}
          className="space-y-6 rounded-3xl border border-border bg-card p-8"
        >
          <Field label="Post title">
            <input required className={inputCls} placeholder="A bold, specific headline" />
          </Field>

          <div className="grid gap-6 md:grid-cols-2">
            <Field label="Author name">
              <input required className={inputCls} placeholder="Your full name" />
            </Field>
            <Field label="Category">
              <select required className={inputCls} defaultValue="">
                <option value="" disabled>Select a category</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Cover image">
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background p-10 text-center text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary">
              <Upload className="h-6 w-6" />
              <span>Click to upload — JPG / PNG up to 5MB</span>
              <input type="file" accept="image/*" className="hidden" />
            </label>
          </Field>

          <Field label="Body">
            <textarea required rows={10} className={inputCls + " resize-y"} placeholder="Markdown welcome. Write the story you wish existed when you were starting out." />
          </Field>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="font-mono text-xs text-muted-foreground">
              By submitting, you agree to our editorial guidelines.
            </p>
            <button type="submit" className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:shadow-[0_0_30px_-5px_var(--glow)]">
              Submit draft
            </button>
          </div>
        </form>
      </section>
    </SiteLayout>
  );
}

const inputCls = "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
