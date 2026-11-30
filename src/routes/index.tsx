import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type React from "react";
import { ArrowUp, X, MessageCircleQuestion, Send, Square } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const NEWEGG =
  "https://www.newegg.com/hzg-gaming-desktop-pcs-amd-radeon-rx-7600-amd-ryzen-5-5600-16gb-ddr4-1tb-nvme-ssd-m500/p/3D5-006P-00033";
const KB =
  "https://www.walmart.com/ip/SteelSeries-Apex-3-TKL-RGB-Gaming-Keyboard-Tenkeyless-Water-Dust-Resistant-PC-and-USB-A/996783321";
const MOUSE = "https://www.amazon.com/Logitech-LIGHTSPEED-Wireless-Gaming-Mouse/dp/B07CMS5Q6P";
const MON = "https://www.amazon.com/dp/B0CWCWL81G";
const MON_CHEAP = "https://www.amazon.com/dp/B0F9TK1RFC";
const WMT_DISCORD_25 =
  "https://www.walmart.com/ip/Discord-25-Gift-Card-Digital/20844423221?classType=REGULAR";
const TGT_DISCORD_50 = "https://www.target.com/p/50-discord-gift-card-email-delivery/-/A-1013327745";
const ROBLOX = "https://www.roblox.com/giftcards";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Help Me With My YouTube Setup" },
      { name: "description", content: "Gift cards and help with the PC loan are both appreciated." },
      { property: "og:title", content: "Help Me With My YouTube Setup" },
      { property: "og:description", content: "Gift cards and help with the PC loan are both appreciated." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type Part = { id: string; name: string; desc: string; price: string; href: string; store: string; anchor: string; acquired?: boolean };

const PARTS: Part[] = [
  { 
    id: "pc", 
    name: "CyberPowerPC Gamer Xtreme", 
    desc: "Core Ultra 5 225F + RTX 5060 8GB + 32GB DDR5 — excellent for high FPS gaming and streaming.", 
    price: "Bought on a loan", 
    href: NEWEGG, 
    store: "Costco", 
    anchor: "#pc", 
    acquired: true 
  },
  { 
    id: "monitor", 
    name: "Monitor", 
    desc: "A clearer, more comfortable screen for long editing sessions.", 
    price: "$100 – $200", 
    href: MON, 
    store: "Amazon", 
    anchor: "#gift-monitor", 
    acquired: true 
  },
  { 
    id: "keyboard", 
    name: "SteelSeries Apex 3 TKL", 
    desc: "Tenkeyless RGB gaming keyboard — water and dust resistant.", 
    price: "$70 – $140", 
    href: KB, 
    store: "Walmart", 
    anchor: "#gift-keyboard", 
    acquired: true 
  },
  { 
    id: "mouse", 
    name: "Logitech LIGHTSPEED Mouse", 
    desc: "Low-latency wireless gaming mouse with long battery life.", 
    price: "$30", 
    href: MOUSE, 
    store: "Amazon", 
    anchor: "#gift-mouse", 
    acquired: true 
  },
];

type Amount = { label: string; href: string; store: string };
const GIFTCARDS: { id: string; name: string; store: string; href: string; amounts: Amount[] }[] = [
  {
    id: "gift-discord",
    name: "Discord Nitro Gift Cards",
    store: "Walmart",
    href: WMT_DISCORD_25,
    amounts: [
      { label: "$25", href: WMT_DISCORD_25, store: "Walmart" },
      { label: "$50", href: TGT_DISCORD_50, store: "Target" },
    ],
  },
  {
    id: "gift-roblox",
    name: "Roblox Gift Cards",
    store: "Roblox",
    href: ROBLOX,
    amounts: [
      { label: "$30", href: ROBLOX, store: "Roblox" },
      { label: "$50", href: ROBLOX, store: "Roblox" },
      { label: "$100", href: ROBLOX, store: "Roblox" },
    ],
  },
];

function Index() {
  const giftsEnd = useRef<HTMLDivElement>(null);
  const [showReminder, setShowReminder] = useState(false);
  const [reminderDismissed, setReminderDismissed] = useState(false);

  useEffect(() => {
    const marker = giftsEnd.current;
    if (!marker) return;
    let frame = 0;
    const update = () => {
      setShowReminder(marker.getBoundingClientRect().top < 64);
      frame = 0;
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 text-sm">
          <span className="font-display font-bold tracking-tight">PC Fund</span>
          <div className="flex items-center gap-4 text-muted-foreground">
            <a href="#pc" className="hidden hover:text-foreground sm:inline">PC Loan</a>
            <a href="#ask" className="hidden hover:text-foreground sm:inline">Ask</a>
            <a href="#gifts" className="btn-primary px-3 py-1.5 text-xs">Gift Cards</a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 pt-10 pb-32 sm:pt-16 sm:pb-36">
        
        {/* Hero */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-12">
          <section className="lg:sticky lg:top-24">
            <p className="fade-up text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">YouTube Setup</p>
            <h1 className="fade-up mt-3 text-4xl font-bold tracking-tight sm:text-6xl">Let’s get to the point.</h1>
            <p className="fade-up-1 mt-5 text-lg leading-relaxed text-muted-foreground">
              The PC is already purchased on a loan. Right now the most helpful things are 
              <strong className="text-foreground"> gift cards</strong> and any help toward the loan.
            </p>
          </section>

          {/* Gift Cards - Main focus */}
          <section id="gifts" className="card-soft fade-up-2 scroll-mt-24 p-6 sm:p-10" style={{ boxShadow: "var(--glow)" }}>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">#1 Most Wanted</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Gift Cards</h2>
            <p className="mt-3 text-muted-foreground">
              These are currently the most useful things you can send.
            </p>

            <div className="mt-8 space-y-6">
              {GIFTCARDS.map((c) => (
                <div key={c.id} className="rounded-2xl border border-border bg-secondary/40 p-5">
                  <h3 className="text-lg font-semibold">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Digital · instant delivery</p>
                  <div className="mt-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${c.amounts.length}, minmax(0, 1fr))` }}>
                    {c.amounts.map((a) => (
                      <a 
                        key={a.label + a.store} 
                        href={a.href} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn-primary flex flex-col items-center gap-1 py-3 text-sm"
                      >
                        <span className="text-base font-bold">{a.label}</span>
                        <span className="text-xs font-normal opacity-80">{a.store}</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div ref={giftsEnd} className="h-px" aria-hidden="true" />

        {/* Ways to help */}
        <section aria-label="Ways to help" className="fade-up mt-16 grid gap-3 sm:grid-cols-2">
          {[
            { n: "1", t: "Gift Cards", d: "Most wanted right now", href: "#gifts", primary: true },
            { n: "2", t: "Help with the PC loan", d: "Any amount is appreciated", href: "#pc" },
          ].map((o) => (
            <a key={o.n} href={o.href} className={`card-soft group flex items-center gap-4 p-5 transition-transform hover:-translate-y-0.5 ${o.primary ? "border-primary/40" : ""}`} style={o.primary ? { boxShadow: "var(--glow)" } : undefined}>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${o.primary ? "bg-primary text-primary-foreground" : "border border-border"}`}>{o.n}</span>
              <span className="min-w-0">
                <span className="block font-semibold">{o.t}</span>
                <span className="block text-xs text-muted-foreground">{o.d}</span>
              </span>
              <span aria-hidden="true" className="ml-auto text-muted-foreground transition-colors group-hover:text-foreground">→</span>
            </a>
          ))}
        </section>

        {/* PC Loan section - secondary */}
        <section id="pc" className="fade-up mt-24 scroll-mt-24">
          <div className="card-soft p-6 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Also appreciated</p>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-2xl font-bold sm:text-3xl">CyberPowerPC Gamer Xtreme</h2>
              <span className="text-xl font-bold text-muted-foreground">On Loan</span>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {["Core Ultra 5 225F", "RTX 5060 8GB", "32GB DDR5", "1TB SSD", "Windows 11", "Wi‑Fi 6"].map((s) => (
                <li key={s} className="rounded-xl border border-border bg-secondary/40 backdrop-blur px-4 py-3 text-sm font-medium">{s}</li>
              ))}
            </ul>

            <div className="mt-8 rounded-lg border border-border px-6 py-4 text-center text-lg font-semibold text-muted-foreground">
              Purchased on a loan ✓
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              This is the PC I ended up getting. Any help toward the loan is still appreciated.
            </p>
          </div>
        </section>

        {/* Setup diagram */}
        <div id="setup" className="scroll-mt-20 mt-24">
          <Diagram />
        </div>

        <AskPc />

        <footer className="mt-24 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          Thank you for reading — every bit of help counts.
        </footer>
      </main>

      {/* Floating reminder - now about Gift Cards */}
      {showReminder && !reminderDismissed && (
        <aside
          aria-label="Gift cards reminder"
          className="pc-reminder fixed inset-x-4 bottom-4 z-30 mx-auto max-w-md rounded-2xl border border-border bg-card/50 p-5 backdrop-blur-2xl backdrop-saturate-150 sm:inset-x-6 sm:bottom-6"
          style={{ boxShadow: "var(--glow), 0 24px 60px -20px rgb(0 0 0 / 60%)" }}
        >
          <button
            type="button"
            onClick={() => setReminderDismissed(true)}
            aria-label="Dismiss reminder"
            className="absolute top-3 right-3 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Most Wanted</p>
          <p className="mt-2 text-lg font-bold">Gift Cards</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Discord Nitro and Roblox gift cards are currently the most helpful things you can send.
          </p>
          <Button asChild className="mt-4 w-full">
            <a href="#gifts">View Gift Cards <ArrowUp aria-hidden="true" /></a>
          </Button>
        </aside>
      )}
    </>
  );
}

function Diagram() {
  const [active, setActive] = useState<string>("pc");
  const part = PARTS.find((p) => p.id === active);
  if (!part) return null;
  const bind = (id: string, acquired = false) => ({
    "data-active": active === id,
    "data-acquired": acquired || undefined,
    onMouseEnter: () => setActive(id),
    onClick: () => setActive(id),
    className: "part",
  });
  return (
    <section className="fade-up">
      <h2 className="text-2xl font-bold sm:text-3xl">The full setup</h2>
      <p className="mt-2 text-muted-foreground">Hover or tap any item to see details.</p>
      <div className="mt-8 grid items-center gap-6 md:grid-cols-[1fr_320px]">
        <svg viewBox="0 0 520 340" className="mx-auto w-full max-w-xl">
          <line x1="10" y1="300" x2="510" y2="300" className="stroke-border" strokeWidth="2" />
          <g {...bind("monitor", true)}>
            <rect x="110" y="30" width="250" height="150" rx="10" />
            <rect x="222" y="180" width="26" height="50" rx="3" />
            <rect x="180" y="228" width="110" height="10" rx="4" />
          </g>
          <g {...bind("pc", true)}>
            <rect x="400" y="100" width="100" height="200" rx="10" />
            <circle cx="450" cy="150" r="22" className="fill-none" />
            <circle cx="450" cy="210" r="22" className="fill-none" />
          </g>
          <g {...bind("keyboard", true)}>
            <rect x="100" y="255" width="230" height="38" rx="6" />
            <text x="215" y="279" textAnchor="middle" className="fill-muted-foreground text-[11px] font-semibold">Already acquired</text>
          </g>
          <g {...bind("mouse", true)}>
            <rect x="345" y="255" width="30" height="42" rx="15" />
          </g>
        </svg>
        <div key={part.id} className="card-soft fade-up p-6" style={{ boxShadow: "var(--glow)" }}>
          <h3 className="text-lg font-semibold text-primary">{part.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{part.desc}</p>
          <div className="mt-5 rounded-lg border border-border px-4 py-2.5 text-center text-sm font-semibold text-muted-foreground">
            {part.id === "pc" ? "Purchased on a loan ✓" : "Already acquired ✓"}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {sub && <p className="mt-3 leading-relaxed text-muted-foreground">{sub}</p>}
    </div>
  );
}

const SUGGESTED = ["Is the RTX 5060 good for streaming?", "Why does 32GB RAM matter for editing?", "Can this PC stream and record at once?"];

function AskPc() {
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const ctrl = useRef<AbortController | null>(null);

  async function ask(question: string) {
    if (!question.trim() || busy) return;
    setBusy(true); setAnswer(""); setError("");
    const ac = new AbortController(); ctrl.current = ac;
    try {
      const res = await fetch("/api/ask-pc", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }), signal: ac.signal });
      if (!res.ok || !res.body) {
        const j = (await res.json().catch(() => ({}))) as { error?: string };
        setError(j.error ?? "Something went wrong."); return;
      }
      const reader = res.body.getReader(); const dec = new TextDecoder(); let text = "";
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        text += dec.decode(value, { stream: true });
        const i = text.indexOf("\u0000");
        if (i >= 0) { setAnswer(text.slice(0, i)); setError(text.slice(i + 1)); } else setAnswer(text);
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setError("Couldn’t reach the helper. Try again.");
    } finally { setBusy(false); ctrl.current = null; }
  }

  return (
    <section id="ask" className="fade-up mt-24 scroll-mt-24">
      <SectionHead eyebrow="Ask about the build" title="Curious what the parts actually do?" sub="Ask anything about the PC and setup — the AI helper explains how each part helps make better videos." />
      <div className="card-soft mt-8 p-5 sm:p-8">
        <div className="flex flex-wrap gap-2">
          {SUGGESTED.map((s) => (
            <button key={s} type="button" disabled={busy} onClick={() => { setQ(s); ask(s); }} className="btn-ghost px-3 py-1.5 text-xs">{s}</button>
          ))}
        </div>
        <form className="mt-4 flex items-end gap-2" onSubmit={(e) => { e.preventDefault(); ask(q); }}>
          <Textarea value={q} onChange={(e) => setQ(e.target.value)} maxLength={500} rows={2} placeholder="e.g. Will this handle 1440p streaming?" aria-label="Your question about the PC"
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(q); } }} className="min-h-12 resize-none" />
          {busy ? (
            <Button type="button" size="icon" variant="secondary" aria-label="Stop" onClick={() => ctrl.current?.abort()}><Square /></Button>
          ) : (
            <Button type="submit" size="icon" aria-label="Ask" disabled={!q.trim()}><Send /></Button>
          )}
        </form>
        {(answer || busy || error) && (
          <div className="mt-6 flex gap-3 border-t border-border pt-6" aria-live="polite">
            <MessageCircleQuestion className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <div className="min-w-0 text-sm leading-relaxed">
              {answer && <p className="whitespace-pre-wrap">{answer}</p>}
              {busy && !answer && <p className="animate-pulse text-muted-foreground">Thinking about your question…</p>}
              {error && <p className="mt-2 text-destructive">{error}</p>}
            </div>
          </div>
        )}
        <p className="mt-5 text-xs text-muted-foreground">AI answers can be wrong — check the store page for exact specs.</p>
      </div>
    </section>
  );
}
