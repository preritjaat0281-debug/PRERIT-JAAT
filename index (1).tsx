import { createFileRoute, Link } from "@tanstack/react-router";
import { LayoutDashboard, ScanSearch, FlaskConical, ScrollText } from "lucide-react";
import hero from "@/assets/hero.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aegis — LLM Security Layer & Red-Team Benchmark" },
      { name: "description", content: "Firewall for LLM apps: blocks prompt injection and jailbreaks, redacts data leaks, with a measurable red-team benchmark." },
      { property: "og:title", content: "Aegis — LLM Security Layer" },
      { property: "og:description", content: "Prompt injection, jailbreak and data-leak protection with live benchmark metrics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen font-mono text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <header className="mb-12 grid items-center gap-8 md:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-block rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs tracking-[0.25em] text-primary">AEGIS · LLM FIREWALL</p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-tight md:text-6xl">
              Shield your AI from <span className="text-gradient">attacks & leaks</span>
            </h1>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Blocks prompt injection and jailbreaks before they reach your model. Redacts PII, secrets and system-prompt leaks on the way out. Every claim measured below.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs">
              {["7 attack families", "98% detection", "<0.1 ms latency"].map((t) => (
                <span key={t} className="rounded-full border border-border glass px-3 py-1.5 text-foreground">{t}</span>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-brand opacity-30 blur-3xl" />
            <img src={hero.url} alt="Glowing crystal shield protecting an AI brain" width={1792} height={1008} fetchPriority="high" className="relative aspect-video w-full rounded-2xl border border-border object-cover shadow-glow" />
          </div>
        </header>

        <section className="grid gap-5 md:grid-cols-2">
          {[
            { to: "/dashboard" as const, I: LayoutDashboard, t: "Dashboard", d: "Live threat stats: blocked, flagged and leaks redacted." },
            { to: "/scanner" as const, I: ScanSearch, t: "Prompt Scanner", d: "Scan prompts and model outputs in real time." },
            { to: "/lab" as const, I: FlaskConical, t: "Red Team Lab", d: "Benchmark the guard and mutate attacks to find gaps." },
            { to: "/logs" as const, I: ScrollText, t: "Security Logs", d: "Every decision, searchable and exportable." },
          ].map((c) => (
            <Link key={c.to} to={c.to} className="group rounded-2xl border border-border glass p-6 shadow-glow transition hover:border-primary">
              <span className="mb-4 inline-flex rounded-2xl bg-gradient-brand p-3 text-primary-foreground shadow-glow"><c.I size={26} /></span>
              <h2 className="font-display text-2xl font-bold group-hover:text-gradient">{c.t} →</h2>
              <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
